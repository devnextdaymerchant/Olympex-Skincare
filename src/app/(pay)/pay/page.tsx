import type { Metadata } from "next";
import { Suspense } from "react";
import { getStripe } from "@/lib/payments/stripe";
import { decodeReturnUrl, getMerchant, publicMerchant } from "@/lib/payments/merchants";
import { PayClient } from "./PayClient";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Complete your payment | ${siteConfig.shortName}`,
  robots: { index: false, follow: false },
};

export default function PayPage({ searchParams }: { searchParams: Promise<{ pi?: string }> }) {
  return (
    <Suspense fallback={<PayFallback />}>
      <PayPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PayPageContent({ searchParams }: { searchParams: Promise<{ pi?: string }> }) {
  const { pi } = await searchParams;

  if (!pi) {
    return (
      <Unavailable
        title="Payment link incomplete"
        message="This link is missing its payment reference. Please go back and start checkout again."
      />
    );
  }

  let paymentIntent;
  try {
    paymentIntent = await getStripe().paymentIntents.retrieve(pi);
  } catch {
    return (
      <Unavailable
        title="We couldn’t find this payment"
        message="It may have expired. Head back to the shop and start checkout again."
      />
    );
  }

  const merchant = getMerchant();
  const returnUrl = merchant ? decodeReturnUrl(paymentIntent.metadata, merchant) : null;
  if (!merchant || !returnUrl) {
    return (
      <Unavailable
        title="This payment link isn’t valid"
        message="We can’t tell who this payment is for, so we won’t take it. Please return to the site you came from."
      />
    );
  }

  if (paymentIntent.status === "succeeded") {
    return (
      <Unavailable
        title="This order is already paid"
        message={`Nothing more to do here. Your confirmation is waiting at ${merchant.name}.`}
        action={{ href: `/pay/return?pi=${encodeURIComponent(paymentIntent.id)}`, label: `Back to ${merchant.name}` }}
      />
    );
  }

  if (paymentIntent.status === "canceled" || !paymentIntent.client_secret) {
    return (
      <Unavailable
        title="This payment can no longer be completed"
        message={`Return to ${merchant.name} and start checkout again.`}
        action={{ href: `/pay/return?pi=${encodeURIComponent(paymentIntent.id)}`, label: `Back to ${merchant.name}` }}
      />
    );
  }

  return (
    <PayClient
      clientSecret={paymentIntent.client_secret}
      paymentIntentId={paymentIntent.id}
      amountCents={paymentIntent.amount}
      orderNumber={orderLabel(paymentIntent.metadata)}
      merchant={publicMerchant(merchant)}
    />
  );
}

/** The order as the customer knows it, e.g. a purely numeric one shown as "#1280". */
function orderLabel(metadata: Record<string, string> | null | undefined): string | undefined {
  const value = metadata?.orderNumber;
  if (!value) return undefined;
  return /^\d+$/.test(value) ? `#${value}` : value;
}

function PayFallback() {
  return (
    <PayShell>
      <div className="mx-auto flex min-h-[60vh] max-w-md animate-pulse flex-col items-center justify-center gap-3 text-center">
        <div className="bg-steel h-8 w-40 rounded-full" />
        <div className="bg-steel h-4 w-64 rounded-full" />
      </div>
    </PayShell>
  );
}

function Unavailable({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: { href: string; label: string };
}) {
  return (
    <PayShell>
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center text-center">
        <h1 className="title">{title}</h1>
        <p className="text-muted mt-4 text-[15px] leading-relaxed">{message}</p>
        <a href={action?.href ?? "/"} className="btn btn-primary mt-9">
          {action?.label ?? "Return"}
        </a>
        <p className="text-muted mt-6 text-[13px]">
          Need help?{" "}
          <a className="link" href={`mailto:${siteConfig.supportEmail}`}>
            {siteConfig.supportEmail}
          </a>
        </p>
      </div>
    </PayShell>
  );
}

/** Chrome for the simple screens (expired link, unknown payment). The full form supplies its own. */
function PayShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white">
      <div className="wrap py-10">
        <Logo eager className="mx-auto" />
        {children}
      </div>
    </div>
  );
}
