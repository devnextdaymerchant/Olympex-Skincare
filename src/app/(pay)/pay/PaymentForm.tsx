"use client";

import { useState } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { Lock } from "lucide-react";

export function PaymentForm({ paymentIntentId, total }: { paymentIntentId: string; total: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || isProcessing) return;

    setIsProcessing(true);
    setError(null);

    // Validates and collects the Payment Element's state before confirming.
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message || "Please check your payment details.");
      setIsProcessing(false);
      return;
    }

    // Stripe redirects the customer to this site's /pay/return once the payment is confirmed, so
    // this only resolves here when something went wrong. /pay/return then forwards them to the
    // shop. The shop's own address is deliberately never handed to Stripe, where it would show up
    // in the payment and in the request logs.
    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/pay/return?pi=${encodeURIComponent(paymentIntentId)}` },
    });

    if (confirmError) {
      setError(confirmError.message || "Something went wrong. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <PaymentElement options={{ layout: "tabs" }} />

      {error && (
        <p role="alert" className="rounded-xl border border-red-300/60 bg-red-50 px-4 py-3 text-[13.5px] text-red-800">
          {error}
        </p>
      )}

      <button type="submit" disabled={!stripe || !elements || isProcessing} className="btn btn-primary w-full">
        <Lock className="h-4 w-4" strokeWidth={2.2} aria-hidden />
        {isProcessing ? "Processing…" : `Pay ${total}`}
      </button>
    </form>
  );
}
