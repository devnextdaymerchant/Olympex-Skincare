import { NextResponse } from "next/server";
import { getStripe } from "@/lib/payments/stripe";
import { decodeReturnUrl, getMerchant } from "@/lib/payments/merchants";

/**
 * Where Stripe sends the customer after they pay. The pay page gives Stripe this address instead
 * of the shop's own, so the shop's web address never appears on the Stripe payment or in its
 * request logs. From here the customer is forwarded to the shop.
 *
 * The destination is never read from the request. It is rebuilt from what was stored on the
 * PaymentIntent when the shop created it (a position among its registered origins, and a path),
 * so this can only ever lead to an address that shop has registered, not an open redirect.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const pi = url.searchParams.get("pi");
  if (!pi) return NextResponse.redirect(new URL("/pay", url), 302);

  let destination: URL | null = null;
  try {
    const paymentIntent = await getStripe().paymentIntents.retrieve(pi);
    const merchant = getMerchant();
    const target = merchant ? decodeReturnUrl(paymentIntent.metadata, merchant) : null;
    if (target) destination = new URL(target);
  } catch {
    // Unknown payment: fall through to the pay page, which explains it.
  }

  // The address carries a payment reference and Stripe's client secret, so no browser or proxy may
  // store this redirect.
  const redirect = (to: URL) => {
    const response = NextResponse.redirect(to, 302);
    response.headers.set("Cache-Control", "no-store");
    return response;
  };

  if (!destination) {
    return redirect(new URL(`/pay?pi=${encodeURIComponent(pi)}`, url));
  }

  // Stripe appends payment_intent, payment_intent_client_secret and redirect_status. Pass them on
  // so the shop sees exactly what it would have if Stripe had redirected there directly.
  for (const [key, value] of url.searchParams) {
    if (key !== "pi") destination.searchParams.set(key, value);
  }
  return redirect(destination);
}
