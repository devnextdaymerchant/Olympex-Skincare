import type Stripe from "stripe";
import { getStripe } from "@/lib/payments/stripe";
import { getMerchant, merchantWebhookUrl, type Merchant } from "@/lib/payments/merchants";

/**
 * Pings the shop that a payment settled, carrying the amount and reference directly so the shop
 * can record it with no callback. Authenticated the same way every other call here is: the
 * shop's own secret as a bearer token.
 *
 * Resolves true when the shop accepted the ping, false when Stripe should retry (network failure
 * or a 5xx). Stripe only redelivers a webhook when we answer with an error, so a shop outage at
 * the moment a payment succeeds has to surface as a non-2xx here.
 */
async function notifyMerchant(merchant: Merchant, body: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(merchantWebhookUrl(merchant), {
      method: "POST",
      headers: { Authorization: `Bearer ${merchant.secret}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.status >= 500) {
      console.error(`Shop answered ${res.status} for order ${body.orderNumber}; asking Stripe to retry`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`Failed to notify shop for order ${body.orderNumber}:`, err);
    return false;
  }
}

async function handle(paymentIntent: Stripe.PaymentIntent, paid: boolean): Promise<boolean> {
  const merchant = getMerchant();
  const orderNumber = paymentIntent.metadata?.orderNumber;
  if (!merchant || !orderNumber) return true;
  return notifyMerchant(merchant, { paid, orderNumber, amountCents: paymentIntent.amount, reference: paymentIntent.id });
}

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not set");
    return new Response("Webhook not configured", { status: 500 });
  }

  const stripe = getStripe();
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") ?? "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    console.error("Webhook signature verification failed.", message);
    return new Response(`Webhook Error: ${message}`, { status: 400 });
  }

  try {
    if (event.type === "payment_intent.succeeded") {
      const ok = await handle(event.data.object, true);
      if (!ok) return new Response("Shop unavailable, retry", { status: 503 });
    }
    // A decline is not reported: the shopper can retry the same payment, and the shop never
    // reserved anything on the strength of it that needs releasing.

    return new Response("ok", { status: 200 });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return new Response("Webhook handler error", { status: 500 });
  }
}
