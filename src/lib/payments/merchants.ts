import { timingSafeEqual } from "node:crypto";

export interface Merchant {
  name: string;
  origin: string;
  altOrigins?: string[];
  secret: string;
  statementDescriptor?: string;
  supportEmail?: string;
  webhookUrl?: string;
}

let cache: Merchant | null | undefined = undefined;

export function getMerchant(): Merchant | null {
  if (cache !== undefined) return cache;

  const url = process.env.PAY_SHOP_URL?.trim();
  if (!url) {
    cache = null;
    return null;
  }

  const text = (name: string) => process.env[name]?.trim() || undefined;
  const name = text("PAY_SHOP_NAME");
  const secret = text("PAY_SHOP_SECRET");
  const altOrigins = (process.env.PAY_SHOP_ALT_URLS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const valid =
    typeof name === "string" &&
    name.length > 0 &&
    /^https?:\/\//.test(url) &&
    typeof secret === "string" &&
    secret.length >= 32 &&
    altOrigins.every((o) => /^https?:\/\//.test(o));

  if (!valid) {
    console.error("Skipping shop config: needs a name, an address (http:// or https://) and a 32+ character secret");
    cache = null;
    return null;
  }

  cache = {
    name,
    origin: new URL(url).origin,
    altOrigins: altOrigins.map((o) => new URL(o).origin),
    secret,
    supportEmail: text("PAY_SHOP_SUPPORT_EMAIL"),
    webhookUrl: text("PAY_SHOP_WEBHOOK_URL"),
  };
  return cache;
}

export function authenticateMerchant(req: Request): Merchant | null {
  const merchant = getMerchant();
  if (!merchant) return null;
  const supplied = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${merchant.secret}`);
  if (supplied.length === expected.length && timingSafeEqual(supplied, expected)) {
    return merchant;
  }
  return null;
}

export function isReturnUrlAllowed(url: string, merchant: Merchant): boolean {
  try {
    const origin = new URL(url).origin;
    return origin === merchant.origin || (merchant.altOrigins ?? []).includes(origin);
  } catch {
    return false;
  }
}

export function merchantOrigins(merchant: Merchant): string[] {
  return [merchant.origin, ...(merchant.altOrigins ?? [])];
}

export function encodeReturnUrl(url: unknown, merchant: Merchant): { returnOrigin: string; returnPath: string } | null {
  if (typeof url !== "string" || !isReturnUrlAllowed(url, merchant)) return null;
  const parsed = new URL(url);
  const index = merchantOrigins(merchant).indexOf(parsed.origin);
  if (index < 0) return null;
  return { returnOrigin: String(index), returnPath: parsed.pathname + parsed.search };
}

export function decodeReturnUrl(metadata: Record<string, string> | null | undefined, merchant: Merchant): string | null {
  if (!metadata || metadata.returnOrigin === undefined) return null;
  const origin = merchantOrigins(merchant)[Number(metadata.returnOrigin)];
  const path = metadata.returnPath;
  if (!origin || typeof path !== "string") return null;
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return null;
  try {
    const rebuilt = new URL(path, origin);
    return rebuilt.origin === origin ? rebuilt.toString() : null;
  } catch {
    return null;
  }
}

export function merchantWebhookUrl(merchant: Merchant): string {
  return merchant.webhookUrl || `${merchant.origin}/api/webhooks/payments/card`;
}

export function publicMerchant(m: Merchant) {
  return { name: m.name, statementDescriptor: m.statementDescriptor, supportEmail: m.supportEmail };
}
