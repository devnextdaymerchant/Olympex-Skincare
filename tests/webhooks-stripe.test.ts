// POST /api/webhooks/stripe — Stripe tells this site a payment settled, and this site relays it
// to the right shop. The shop is only ever told about ITS OWN payments, authenticated the same
// way every other call here is (the shared secret), with no round trip needed on either side.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const SECRET = "a".repeat(32);
const WEBHOOK_SECRET = "whsec_test";

type FakeStripe = {
  webhooks: { constructEvent: ReturnType<typeof vi.fn> };
};

function fakeStripe(constructEvent: ReturnType<typeof vi.fn>): FakeStripe {
  return { webhooks: { constructEvent } };
}

async function loadRoute(stripe: FakeStripe) {
  vi.resetModules();
  vi.doMock("@/lib/payments/stripe", () => ({ getStripe: () => stripe }));
  return import("@/app/api/webhooks/stripe/route");
}

function succeededEvent(overrides: Partial<{ orderNumber: string; amount: number; id: string }> = {}) {
  return {
    type: "payment_intent.succeeded",
    data: {
      object: {
        id: overrides.id ?? "pi_123",
        amount: overrides.amount ?? 5999,
        metadata: { orderNumber: overrides.orderNumber ?? "1042" },
      },
    },
  };
}

function request(body = "{}", signature = "sig") {
  return new Request("https://olympexskincare.store/api/webhooks/stripe", {
    method: "POST",
    headers: { "stripe-signature": signature },
    body,
  });
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  process.env.STRIPE_WEBHOOK_SECRET = WEBHOOK_SECRET;
  process.env.PAY_SHOP_NAME = "Example Shop";
  process.env.PAY_SHOP_URL = "https://shop.example.com";
  process.env.PAY_SHOP_SECRET = SECRET;
  process.env.PAY_SHOP_WEBHOOK_URL = "https://shop.example.com/api/webhooks/payments/card";
  fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.STRIPE_WEBHOOK_SECRET;
  delete process.env.PAY_SHOP_NAME;
  delete process.env.PAY_SHOP_URL;
  delete process.env.PAY_SHOP_SECRET;
  delete process.env.PAY_SHOP_WEBHOOK_URL;
});

describe("configuration and signature", () => {
  it("500s clearly when STRIPE_WEBHOOK_SECRET isn't set, rather than calling Stripe", async () => {
    delete process.env.STRIPE_WEBHOOK_SECRET;
    const constructEvent = vi.fn();
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(500);
    expect(constructEvent).not.toHaveBeenCalled();
  });

  it("400s on a bad signature and never touches the shop", async () => {
    const constructEvent = vi.fn(() => {
      throw new Error("No signatures found matching the expected signature for payload");
    });
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request("{}", "bad-sig"));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("passes the raw body and the stripe-signature header straight to constructEvent", async () => {
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    await POST(request('{"raw":"body"}', "t=1,v1=abc"));
    expect(constructEvent).toHaveBeenCalledWith('{"raw":"body"}', "t=1,v1=abc", WEBHOOK_SECRET);
  });
});

describe("payment_intent.succeeded", () => {
  it("pings the right shop's webhook with paid, orderNumber, amountCents and reference", async () => {
    const constructEvent = vi.fn(() => succeededEvent({ orderNumber: "1042", amount: 5999, id: "pi_abc" }));
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://shop.example.com/api/webhooks/payments/card");
    expect(init.headers.Authorization).toBe(`Bearer ${SECRET}`);
    expect(JSON.parse(init.body)).toEqual({ paid: true, orderNumber: "1042", amountCents: 5999, reference: "pi_abc" });
  });

  it("does nothing (but still 200s) when the shop is not configured", async () => {
    delete process.env.PAY_SHOP_URL;
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("does nothing when metadata has no orderNumber", async () => {
    const constructEvent = vi.fn(() => ({
      type: "payment_intent.succeeded",
      data: { object: { id: "pi_1", amount: 100, metadata: {} } },
    }));
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("ignores events of other types entirely (e.g. payment_intent.payment_failed)", async () => {
    const constructEvent = vi.fn(() => ({ type: "payment_intent.payment_failed", data: { object: { id: "pi_1", metadata: {} } } }));
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("502/retry path: asks Stripe to retry (503) when the shop's webhook 5xxs", async () => {
    fetchMock.mockResolvedValueOnce(new Response("db down", { status: 500 }));
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(503);
  });

  it("does not ask Stripe to retry when the shop 4xxs (its problem, not transient)", async () => {
    fetchMock.mockResolvedValueOnce(new Response("bad request", { status: 400 }));
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(200);
  });

  it("asks Stripe to retry when the shop is unreachable (network error)", async () => {
    fetchMock.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(503);
  });

  it("a synchronous throw from fetch() itself is still caught, asking Stripe to retry rather than crashing", async () => {
    vi.stubGlobal("fetch", vi.fn(() => { throw new TypeError("Invalid URL"); }));
    const constructEvent = vi.fn(() => succeededEvent());
    const { POST } = await loadRoute(fakeStripe(constructEvent));
    const res = await POST(request());
    expect(res.status).toBe(503);
  });
});
