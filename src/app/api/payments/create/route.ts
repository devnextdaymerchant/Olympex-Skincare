import { createHash } from "node:crypto";
import type Stripe from "stripe";
import { getStripe } from "@/lib/payments/stripe";
import { authenticateMerchant, encodeReturnUrl } from "@/lib/payments/merchants";

// Stripe's ceiling for a single USD charge ($999,999.99). Anything above is a bug on the caller's side.
const MAX_AMOUNT_CENTS = 99_999_999;

/**
 * Called server-to-server by a registered shop after it has created its own pending order. The
 * shop is identified by its secret, and the amount is trusted because this endpoint is never
 * reachable from a customer's browser. Every charge settles to this site's own Stripe account.
 */
export async function POST(req: Request) {
  const merchant = authenticateMerchant(req);
  if (!merchant) return new Response("Unauthorized", { status: 401 });

  try {
    const { orderId, amount, currency, returnUrl, customerEmail, description } = (await req.json()) || {};

    if (!orderId || typeof amount !== "number" || !(amount > 0) || !currency || !returnUrl) {
      return new Response("Missing or invalid fields", { status: 400 });
    }

    // Only a position among the shop's registered origins and a path are kept on the Stripe
    // payment, never the shop's own web address (see encodeReturnUrl).
    const encodedReturn = encodeReturnUrl(returnUrl, merchant);
    if (!encodedReturn) {
      return new Response("returnUrl must be on one of your registered origins", { status: 400 });
    }

    const amountInCents = Math.round(amount * 100);
    if (amountInCents < 50) {
      return new Response("Amount too low for card processing (minimum $0.50)", { status: 400 });
    }
    if (amountInCents > MAX_AMOUNT_CENTS) {
      return new Response("Amount too high", { status: 400 });
    }

    const cur = String(currency).toLowerCase();
    const params: Stripe.PaymentIntentCreateParams = {
      amount: amountInCents,
      currency: cur,
      automatic_payment_methods: { enabled: true },
      description: typeof description === "string" && description ? description : `Order #${orderId}`,
      ...(typeof customerEmail === "string" && customerEmail ? { receipt_email: customerEmail } : {}),
      metadata: {
        orderNumber: String(orderId),
        ...encodedReturn,
      },
    };

    const fingerprint = createHash("sha256").update(JSON.stringify(params)).digest("hex").slice(0, 16);
    let key = `pay-create-${orderId}-${amountInCents}-${cur}-${fingerprint}`;
    const stripe = getStripe();
    let paymentIntent = await stripe.paymentIntents.create(params, { idempotencyKey: key });

    // A replay can hand back an earlier PaymentIntent that has since been canceled, and a
    // canceled one can never be paid. Stripe replays the response saved when the key was first
    // used, which still says "requires_payment_method", so the live status has to be read first.
    for (let attempt = 0; attempt < 5; attempt++) {
      const live = await stripe.paymentIntents.retrieve(paymentIntent.id);
      if (live.status !== "canceled") break;
      key = `${key}-after-${paymentIntent.id}`;
      paymentIntent = await stripe.paymentIntents.create(params, { idempotencyKey: key });
    }

    return Response.json({ paymentIntentId: paymentIntent.id });
  } catch (error: unknown) {
    console.error("payments/create error:", error);
    return new Response(error instanceof Error ? error.message : "Failed to create payment", { status: 500 });
  }
}
