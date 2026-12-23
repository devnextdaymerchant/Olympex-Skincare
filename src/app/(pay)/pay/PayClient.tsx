"use client";

import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { PaymentForm } from "./PaymentForm";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/utils";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

// Stripe's fields live in an iframe, so they are themed here instead of with page CSS.
const appearance = {
  theme: "flat" as const,
  variables: {
    colorPrimary: "#0b0c0f",
    colorBackground: "#ffffff",
    colorText: "#0b0c0f",
    colorTextSecondary: "#59606b",
    colorDanger: "#b3261e",
    fontFamily: '"Inter", system-ui, sans-serif',
    fontSizeBase: "15px",
    spacingUnit: "4px",
    borderRadius: "16px",
  },
  rules: {
    ".Input": { border: "1px solid #d5d9df", boxShadow: "none", padding: "14px 15px", backgroundColor: "#ffffff" },
    ".Input:focus": { border: "1px solid #0b0c0f", boxShadow: "0 0 0 3px rgba(11,12,15,0.10)" },
    ".Label": { fontWeight: "600", fontSize: "12px", letterSpacing: "0.02em", marginBottom: "7px" },
    ".Tab": { border: "1px solid #d5d9df", boxShadow: "none", backgroundColor: "#ffffff" },
    ".Tab:hover": { border: "1px solid #0b0c0f" },
    ".Tab--selected": { border: "1px solid #0b0c0f", backgroundColor: "#0b0c0f", color: "#fff", boxShadow: "none" },
    ".TabIcon--selected": { fill: "#fff" },
    ".TabLabel--selected": { color: "#fff" },
    ".Error": { fontSize: "13px" },
  },
};

const fonts = [{ cssSrc: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" }];

export function PayClient({
  clientSecret,
  paymentIntentId,
  amountCents,
  orderNumber,
  merchant,
}: {
  clientSecret: string;
  paymentIntentId: string;
  amountCents: number;
  orderNumber?: string;
  merchant: { name: string; statementDescriptor?: string; supportEmail?: string };
}) {
  const total = formatMoney(amountCents / 100);
  const cancelHref = `/pay/return?pi=${encodeURIComponent(paymentIntentId)}`;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      {/* Order summary */}
      <aside className="bg-onyx relative isolate overflow-hidden text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex h-full flex-col justify-between gap-12 px-5 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-12">
          <div className="flex items-center justify-between">
            <Logo variant="light" eager />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold backdrop-blur-sm">
              <Lock className="text-silver h-3.5 w-3.5" />
              Secure payment
            </span>
          </div>

          <div>
            <p className="text-sm text-white/65">You&rsquo;re paying</p>
            <p className="title mt-2">{merchant.name}</p>

            <p className="display tabular-nums mt-6">{total}</p>

            {orderNumber && (
              <dl className="mt-8 max-w-sm divide-y divide-white/10 border-y border-white/10 text-[13.5px]">
                <div className="flex justify-between py-3.5">
                  <dt className="text-white/55">Order</dt>
                  <dd className="tabular-nums font-semibold">{orderNumber}</dd>
                </div>
              </dl>
            )}

            <p className="mt-6 hidden max-w-sm text-[12px] leading-relaxed text-white/45 lg:block">
              {merchant.name} is the seller of this order. This is its secure payment page.
            </p>

            <a
              href={cancelHref}
              className="mt-8 hidden items-center gap-2 text-[13px] font-semibold text-white/70 transition-colors hover:text-white lg:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Cancel and return to {merchant.name}
            </a>
          </div>
        </div>
      </aside>

      {/* Payment form */}
      <main className="bg-mist flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
        <div className="mx-auto w-full max-w-[520px]">
          <h1 className="title">Payment details</h1>
          <p className="text-muted mt-3 text-[14.5px] leading-relaxed">
            Choose how you&rsquo;d like to pay. Your total can&rsquo;t be changed from this page.
          </p>

          <div className="rounded-card border-line mt-8 border bg-white p-5 shadow-[0_30px_70px_-45px_rgba(11,12,15,0.25)] sm:p-8">
            <Elements stripe={stripePromise} options={{ clientSecret, appearance, fonts }}>
              <PaymentForm paymentIntentId={paymentIntentId} total={total} />
            </Elements>
          </div>

          <div className="text-muted mt-6 flex items-start gap-3 text-[12.5px] leading-relaxed">
            <ShieldCheck className="text-graphite mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Encrypted and processed by Stripe. Neither {merchant.name} nor this page sees your full card number. Trouble
              paying?{" "}
              <a
                className="text-ink font-semibold underline underline-offset-4"
                href={`mailto:${merchant.supportEmail ?? siteConfig.supportEmail}`}
              >
                {merchant.supportEmail ?? siteConfig.supportEmail}
              </a>
            </p>
          </div>

          <a href={cancelHref} className="link mt-6 lg:hidden">
            <ArrowLeft className="h-4 w-4" />
            Cancel and return to {merchant.name}
          </a>
        </div>
      </main>
    </div>
  );
}
