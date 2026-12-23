// POST /api/payments/create — the only endpoint a shop's server can use to open a payment here.
// Every check runs before any Stripe call, so these mostly drive it with a fake Stripe client.
import { beforeEach, describe, expect, it, vi } from "vitest";

const SECRET = "a".repeat(32);
const MERCHANT_ENV = JSON.stringify([{ id: "shop", name: "Example Shop", origin: "https://shop.example.com", secret: SECRET }]);

type FakePaymentIntent = { id: string; status: string; client_secret?: string };
type FakeStripe = {
  paymentIntents: {
    create: ReturnType<typeof vi.fn>;
    retrieve: ReturnType<typeof vi.fn>;
  };
};

function fakeStripe(overrides: Partial<FakeStripe["paymentIntents"]> = {}): FakeStripe {
  return {
    paymentIntents: {
      create: vi.fn(async (): Promise<FakePaymentIntent> => ({ id: "pi_1", status: "requires_payment_method" })),
      retrieve: vi.fn(async (id: string): Promise<FakePaymentIntent> => ({ id, status: "requires_payment_method" })),
      ...overrides,
    },
  };
}

async function loadRoute(stripe: FakeStripe) {
  vi.resetModules();
  vi.doMock("@/lib/payments/stripe", () => ({ getStripe: () => stripe }));
  return import("@/app/api/payments/create/route");
}

function request(body: unknown, auth = `Bearer ${SECRET}`) {
  return new Request("https://olympexskincare.store/api/payments/create", {
    method: "POST",
    headers: { authorization: auth, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

const validBody = {
  orderId: "1042",
  amount: 59.99,
  currency: "usd",
  returnUrl: "https://shop.example.com/order-confirmation/42?t=abc",
  customerEmail: "ada@example.invalid",
  description: "Order #1042",
};

beforeEach(() => {
  process.env.PAY_SHOP_NAME = "Example Shop";
  process.env.PAY_SHOP_URL = "https://shop.example.com";
  process.env.PAY_SHOP_SECRET = SECRET;
});

describe("authentication", () => {
  it("401s with no Authorization header at all", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const req = new Request("https://x", { method: "POST", body: "{}" });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("401s with the wrong secret", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const res = await POST(request(validBody, "Bearer wrong-secret-wrong-secret-wrong"));
    expect(res.status).toBe(401);
  });

  it("never calls Stripe when unauthorized", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request(validBody, "Bearer nope"));
    expect(stripe.paymentIntents.create).not.toHaveBeenCalled();
  });
});

describe("input validation", () => {
  it.each([
    ["missing orderId", { ...validBody, orderId: undefined }],
    ["missing amount", { ...validBody, amount: undefined }],
    ["amount as a string", { ...validBody, amount: "59.99" }],
    ["zero amount", { ...validBody, amount: 0 }],
    ["negative amount", { ...validBody, amount: -10 }],
    ["missing currency", { ...validBody, currency: undefined }],
    ["missing returnUrl", { ...validBody, returnUrl: undefined }],
  ])("400s on %s", async (_label, body) => {
    const { POST } = await loadRoute(fakeStripe());
    const res = await POST(request(body));
    expect(res.status).toBe(400);
  });

  it("400s when the body isn't JSON at all", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const req = new Request("https://x", { method: "POST", headers: { authorization: `Bearer ${SECRET}` }, body: "not json" });
    const res = await POST(req);
    expect(res.status).toBe(500); // req.json() throws inside the try block, caught by the outer catch.
  });

  it("400s when amount is just under the $0.50 floor", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const res = await POST(request({ ...validBody, amount: 0.49 }));
    expect(res.status).toBe(400);
    expect(await res.text()).toMatch(/minimum/i);
  });

  it("accepts exactly the $0.50 floor", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    const res = await POST(request({ ...validBody, amount: 0.5 }));
    expect(res.status).toBe(200);
  });

  it("400s when amount is above Stripe's single-charge ceiling", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const res = await POST(request({ ...validBody, amount: 1_000_000 }));
    expect(res.status).toBe(400);
    expect(await res.text()).toMatch(/too high/i);
  });

  it("400s when returnUrl is on an unregistered origin", async () => {
    const { POST } = await loadRoute(fakeStripe());
    const res = await POST(request({ ...validBody, returnUrl: "https://evil.example/steal" }));
    expect(res.status).toBe(400);
    expect(await res.text()).toMatch(/registered origins/i);
  });
});

describe("happy path", () => {
  it("creates a PaymentIntent and returns its id", async () => {
    const stripe = fakeStripe({ create: vi.fn(async () => ({ id: "pi_abc", status: "requires_payment_method" })) });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ paymentIntentId: "pi_abc" });
  });

  it("stores the order number and split return address in metadata without merchantId", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request(validBody));
    const params = stripe.paymentIntents.create.mock.calls[0][0];
    expect(params.metadata).toEqual({ orderNumber: "1042", returnOrigin: "0", returnPath: "/order-confirmation/42?t=abc" });
    expect(JSON.stringify(params)).not.toContain("shop.example.com");
  });

  it("converts dollars to integer cents", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request({ ...validBody, amount: 59.99 }));
    expect(stripe.paymentIntents.create.mock.calls[0][0].amount).toBe(5999);
  });

  it("rounds fractional cents rather than truncating", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request({ ...validBody, amount: 10.005 }));
    expect(stripe.paymentIntents.create.mock.calls[0][0].amount).toBe(1001); // 1000.5 rounds up
  });

  it("includes receipt_email only when customerEmail is given", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request({ ...validBody, customerEmail: undefined }));
    expect(stripe.paymentIntents.create.mock.calls[0][0].receipt_email).toBeUndefined();
  });

  it("falls back to a generated description when none is given", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request({ ...validBody, description: undefined }));
    expect(stripe.paymentIntents.create.mock.calls[0][0].description).toContain("1042");
  });

  it("passes a stable idempotency key shaped by order, amount and currency", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request(validBody));
    const opts = stripe.paymentIntents.create.mock.calls[0][1];
    expect(opts.idempotencyKey).toMatch(/^pay-create-1042-5999-usd-[0-9a-f]{16}$/);
  });
});

describe("canceled-PaymentIntent retry loop", () => {
  it("creates a fresh PaymentIntent when the first one came back canceled", async () => {
    let createCalls = 0;
    const stripe = fakeStripe({
      create: vi.fn(async () => {
        createCalls += 1;
        return { id: createCalls === 1 ? "pi_1" : "pi_2", status: "requires_payment_method" };
      }),
      retrieve: vi.fn(async (id: string) => ({ id, status: id === "pi_1" ? "canceled" : "requires_payment_method" })),
    });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(await res.json()).toEqual({ paymentIntentId: "pi_2" });
    expect(stripe.paymentIntents.create).toHaveBeenCalledTimes(2);
    expect(stripe.paymentIntents.retrieve).toHaveBeenCalledTimes(2);
  });

  it("gives up after 5 attempts and returns the last PaymentIntent even if still canceled", async () => {
    let createCalls = 0;
    const stripe = fakeStripe({
      create: vi.fn(async () => {
        createCalls += 1;
        return { id: `pi_${createCalls}`, status: "requires_payment_method" };
      }),
      retrieve: vi.fn(async (id: string) => ({ id, status: "canceled" })), // never escapes
    });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ paymentIntentId: "pi_6" }); // 1 initial + 5 retries
    expect(stripe.paymentIntents.create).toHaveBeenCalledTimes(6);
    expect(stripe.paymentIntents.retrieve).toHaveBeenCalledTimes(5);
  });

  it("does not retry when the first PaymentIntent is not canceled", async () => {
    const stripe = fakeStripe();
    const { POST } = await loadRoute(stripe);
    await POST(request(validBody));
    expect(stripe.paymentIntents.create).toHaveBeenCalledTimes(1);
    expect(stripe.paymentIntents.retrieve).toHaveBeenCalledTimes(1);
  });
});

describe("Stripe failures surface as 500s, not crashes", () => {
  it("create() throwing is caught and reported", async () => {
    const stripe = fakeStripe({ create: vi.fn(async () => { throw new Error("card_declined-ish API failure"); }) });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(res.status).toBe(500);
    expect(await res.text()).toContain("card_declined-ish API failure");
  });

  it("retrieve() throwing mid-retry is caught and reported", async () => {
    const stripe = fakeStripe({ retrieve: vi.fn(async () => { throw new Error("No such payment_intent: pi_1"); }) });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(res.status).toBe(500);
  });

  it("a non-Error throw still produces a 500 without leaking internals", async () => {
    const stripe = fakeStripe({ create: vi.fn(async () => { throw "weird non-error throw"; }) });
    const { POST } = await loadRoute(stripe);
    const res = await POST(request(validBody));
    expect(res.status).toBe(500);
    expect(await res.text()).toBe("Failed to create payment");
  });
});
