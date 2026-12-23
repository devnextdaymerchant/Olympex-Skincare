import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const ENV_KEYS = ["PAY_SHOP_NAME", "PAY_SHOP_URL", "PAY_SHOP_ALT_URLS", "PAY_SHOP_SECRET", "PAY_SHOP_SUPPORT_EMAIL", "PAY_SHOP_WEBHOOK_URL"];
const SECRET_A = "a".repeat(32);

function authHeader(secret: string) {
  return new Headers({ authorization: `Bearer ${secret}` });
}

async function freshMerchants() {
  vi.resetModules();
  return import("@/lib/payments/merchants");
}

async function freshRequest(secret: string) {
  return new Request("https://olympexskincare.store/api/payments/create", { headers: authHeader(secret) });
}

beforeEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
});
afterEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
});

describe("single-shop env vars", () => {
  it("registers nothing when PAY_SHOP_URL is unset", async () => {
    const { getMerchant, authenticateMerchant } = await freshMerchants();
    expect(getMerchant()).toBeNull();
    expect(authenticateMerchant(await freshRequest(SECRET_A))).toBeNull();
  });

  it("registers one shop from PAY_SHOP_* variables", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    const { getMerchant, authenticateMerchant } = await freshMerchants();

    const merchant = getMerchant();
    expect(merchant).toMatchObject({ name: "Example Shop", origin: "https://shop.example.com" });
    expect(authenticateMerchant(await freshRequest(SECRET_A))?.name).toBe("Example Shop");
  });

  it("rejects a secret under 32 characters, even if it otherwise matches", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_SECRET = "too-short";
    const { getMerchant } = await freshMerchants();
    expect(getMerchant()).toBeNull();
  });

  it("rejects malformed alt origins", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com/some/path?x=1";
    process.env.PAY_SHOP_ALT_URLS = "https://www.shop.example.com/other, not-a-url, ";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    const { getMerchant } = await freshMerchants();
    expect(getMerchant()).toBeNull();
  });
});

describe("authenticateMerchant", () => {
  async function registry() {
    process.env.PAY_SHOP_NAME = "Shop A";
    process.env.PAY_SHOP_URL = "https://a.example";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    return freshMerchants();
  }

  it("matches the shop by its secret", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(await freshRequest(SECRET_A)))?.toMatchObject({ name: "Shop A" });
  });

  it("rejects a missing Authorization header", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(new Request("https://x.test"))).toBeNull();
  });

  it("rejects an empty Authorization header", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(new Request("https://x.test", { headers: { authorization: "" } }))).toBeNull();
  });

  it("rejects a well-formed but wrong secret", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(await freshRequest("c".repeat(32)))).toBeNull();
  });

  it("rejects a secret that is a prefix/suffix of a real one (length mismatch path)", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(await freshRequest(SECRET_A.slice(0, 31)))).toBeNull();
    expect(authenticateMerchant(await freshRequest(SECRET_A + "x"))).toBeNull();
  });

  it("rejects the scheme 'Basic' even with a valid-looking token", async () => {
    const { authenticateMerchant } = await registry();
    expect(authenticateMerchant(new Request("https://x.test", { headers: { authorization: `Basic ${SECRET_A}` } }))).toBeNull();
  });
});

describe("return-URL encode/decode round trip", () => {
  async function merchant() {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_ALT_URLS = "https://www.shop.example.com";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    const { getMerchant } = await freshMerchants();
    return getMerchant()!;
  }

  it("round-trips a path on the primary origin", async () => {
    const m = await merchant();
    const { encodeReturnUrl, decodeReturnUrl } = await import("@/lib/payments/merchants");
    const encoded = encodeReturnUrl("https://shop.example.com/order-confirmation/42?t=abc", m);
    expect(encoded).toEqual({ returnOrigin: "0", returnPath: "/order-confirmation/42?t=abc" });
    expect(decodeReturnUrl(encoded, m)).toBe("https://shop.example.com/order-confirmation/42?t=abc");
  });

  it("round-trips a path on an alt origin, remembering which one", async () => {
    const m = await merchant();
    const { encodeReturnUrl, decodeReturnUrl } = await import("@/lib/payments/merchants");
    const encoded = encodeReturnUrl("https://www.shop.example.com/order-confirmation/42", m);
    expect(encoded?.returnOrigin).toBe("1");
    expect(decodeReturnUrl(encoded, m)).toBe("https://www.shop.example.com/order-confirmation/42");
  });

  it("refuses a returnUrl on an unregistered origin", async () => {
    const m = await merchant();
    const { encodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(encodeReturnUrl("https://evil.example/steal", m)).toBeNull();
  });

  it("refuses a non-string / missing returnUrl", async () => {
    const m = await merchant();
    const { encodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(encodeReturnUrl(undefined, m)).toBeNull();
    expect(encodeReturnUrl(null, m)).toBeNull();
    expect(encodeReturnUrl(12345, m)).toBeNull();
  });

  it("decode refuses metadata with no returnOrigin at all", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(decodeReturnUrl(null, m)).toBeNull();
    expect(decodeReturnUrl({}, m)).toBeNull();
    expect(decodeReturnUrl({ returnPath: "/x" }, m)).toBeNull();
  });

  it("decode refuses an out-of-range returnOrigin index", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(decodeReturnUrl({ returnOrigin: "9", returnPath: "/x" }, m)).toBeNull();
    expect(decodeReturnUrl({ returnOrigin: "not-a-number", returnPath: "/x" }, m)).toBeNull();
  });

  it("decode refuses a protocol-relative escape (//evil.example)", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(decodeReturnUrl({ returnOrigin: "0", returnPath: "//evil.example/steal" }, m)).toBeNull();
  });

  it("decode refuses a backslash escape (browsers treat \\ as / in a URL)", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(decodeReturnUrl({ returnOrigin: "0", returnPath: "/\\evil.example" }, m)).toBeNull();
  });

  it("decode refuses a path tampered to carry a userinfo/host (e.g. /@evil.example)", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    const decoded = decodeReturnUrl({ returnOrigin: "0", returnPath: "/@evil.example" }, m);
    expect(decoded?.startsWith("https://shop.example.com")).toBe(true);
  });

  it("decode refuses a path that doesn't start with /", async () => {
    const m = await merchant();
    const { decodeReturnUrl } = await import("@/lib/payments/merchants");
    expect(decodeReturnUrl({ returnOrigin: "0", returnPath: "evil.example" }, m)).toBeNull();
  });
});

describe("merchantWebhookUrl", () => {
  it("defaults to /api/webhooks/payments/card on the shop's origin", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    const { getMerchant, merchantWebhookUrl } = await freshMerchants();
    expect(merchantWebhookUrl(getMerchant()!)).toBe("https://shop.example.com/api/webhooks/payments/card");
  });

  it("honors an explicit override", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    process.env.PAY_SHOP_WEBHOOK_URL = "https://shop.example.com/hooks/custom";
    const { getMerchant, merchantWebhookUrl } = await freshMerchants();
    expect(merchantWebhookUrl(getMerchant()!)).toBe("https://shop.example.com/hooks/custom");
  });
});

describe("publicMerchant", () => {
  it("never leaks the secret", async () => {
    process.env.PAY_SHOP_NAME = "Example Shop";
    process.env.PAY_SHOP_URL = "https://shop.example.com";
    process.env.PAY_SHOP_SECRET = SECRET_A;
    process.env.PAY_SHOP_SUPPORT_EMAIL = "support@shop.example.com";
    const { getMerchant, publicMerchant } = await freshMerchants();
    const pub = publicMerchant(getMerchant()!) as Record<string, unknown>;
    expect(pub.secret).toBeUndefined();
    expect(JSON.stringify(pub)).not.toContain(SECRET_A);
    expect(pub).toMatchObject({ name: "Example Shop", supportEmail: "support@shop.example.com" });
  });
});
