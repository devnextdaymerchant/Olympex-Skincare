// GET /pay/return — where Stripe sends the shopper back after paying. This must never become an
// open redirect: the destination always comes from the PaymentIntent's own metadata, never from
// the request's query string.
import { beforeEach, describe, expect, it, vi } from "vitest";

const SECRET = "a".repeat(32);

type FakePaymentIntent = { metadata?: Record<string, string> };
type FakeStripe = { paymentIntents: { retrieve: ReturnType<typeof vi.fn> } };

function fakeStripe(retrieve: ReturnType<typeof vi.fn>): FakeStripe {
  return { paymentIntents: { retrieve } };
}

async function loadRoute(stripe: FakeStripe) {
  vi.resetModules();
  vi.doMock("@/lib/payments/stripe", () => ({ getStripe: () => stripe }));
  return import("@/app/(pay)/pay/return/route");
}

beforeEach(() => {
  process.env.PAY_SHOP_NAME = "Example Shop";
  process.env.PAY_SHOP_URL = "https://shop.example.com";
  process.env.PAY_SHOP_ALT_URLS = "https://www.shop.example.com";
  process.env.PAY_SHOP_SECRET = SECRET;
});

const paid = (metadata: Record<string, string>): FakePaymentIntent => ({ metadata });

describe("missing or unresolvable payment", () => {
  it("redirects to /pay when there is no pi at all", async () => {
    const { GET } = await loadRoute(fakeStripe(vi.fn()));
    const res = await GET(new Request("https://olympexskincare.store/pay/return"));
    expect(res.status).toBe(302);
    expect(new URL(res.headers.get("location")!).pathname).toBe("/pay");
  });

  it("falls back to /pay?pi=<id> when Stripe can't find the PaymentIntent", async () => {
    const retrieve = vi.fn(async () => { throw new Error("No such payment_intent: pi_ghost"); });
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_ghost"));
    const loc = new URL(res.headers.get("location")!);
    expect(loc.pathname).toBe("/pay");
    expect(loc.searchParams.get("pi")).toBe("pi_ghost");
  });

  it("falls back to /pay?pi=<id> when the shop is not configured", async () => {
    delete process.env.PAY_SHOP_URL;
    const retrieve = vi.fn(async () => paid({ returnOrigin: "0", returnPath: "/order-confirmation/42" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    expect(new URL(res.headers.get("location")!).pathname).toBe("/pay");
  });

  it("falls back to /pay?pi=<id> when the return address can't be decoded", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop" })); // no returnOrigin/returnPath
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    expect(new URL(res.headers.get("location")!).pathname).toBe("/pay");
  });
});

describe("successful redirect back to the shop", () => {
  it("rebuilds the real return address from split metadata", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "0", returnPath: "/order-confirmation/42?t=abc" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("https://shop.example.com/order-confirmation/42?t=abc");
  });

  it("forwards Stripe's own query params (payment_intent, client secret, redirect_status) but drops pi", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "0", returnPath: "/order-confirmation/42" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(
      new Request(
        "https://olympexskincare.store/pay/return?pi=pi_1&payment_intent=pi_1&payment_intent_client_secret=secret_abc&redirect_status=succeeded",
      ),
    );
    const location = new URL(res.headers.get("location")!);
    expect(location.searchParams.get("pi")).toBeNull();
    expect(location.searchParams.get("payment_intent")).toBe("pi_1");
    expect(location.searchParams.get("payment_intent_client_secret")).toBe("secret_abc");
    expect(location.searchParams.get("redirect_status")).toBe("succeeded");
  });

  it("sets Cache-Control: no-store on every redirect (the URL carries a client secret)", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "0", returnPath: "/order-confirmation/42" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    expect(res.headers.get("cache-control")).toBe("no-store");
  });

  it("resolves an alt-origin index back to the alt origin, not the primary", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "1", returnPath: "/order-confirmation/9" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    expect(res.headers.get("location")).toBe("https://www.shop.example.com/order-confirmation/9");
  });
});

describe("cannot become an open redirect", () => {
  it("ignores an attacker-supplied destination in the query string entirely", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "0", returnPath: "/order-confirmation/42" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1&next=https://evil.example"));
    // "next" is not a parameter this route reads for the destination at all; it just gets
    // forwarded onto the legitimate destination like any other Stripe-appended param would.
    const location = new URL(res.headers.get("location")!);
    expect(location.origin).toBe("https://shop.example.com");
  });

  it("a protocol-relative returnPath in metadata can never escape the registered origin", async () => {
    const retrieve = vi.fn(async () => paid({ merchantId: "shop", returnOrigin: "0", returnPath: "//evil.example/steal" }));
    const { GET } = await loadRoute(fakeStripe(retrieve));
    const res = await GET(new Request("https://olympexskincare.store/pay/return?pi=pi_1"));
    // decodeReturnUrl refuses this, so it falls back to the pay page rather than redirecting off-site.
    expect(new URL(res.headers.get("location")!).pathname).toBe("/pay");
  });
});
