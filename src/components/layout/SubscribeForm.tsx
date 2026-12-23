"use client";

import { useId, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "opened" };

/**
 * Email updates sign-up. There is no mailing-list service connected yet, so the
 * form writes the request as an email to support and says exactly that. Nothing
 * is sent until the visitor sends it.
 */
export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inputId = useId();
  const messageId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!EMAIL_PATTERN.test(value)) {
      setStatus({
        kind: "error",
        message: value
          ? "That doesn’t look like a valid email. Try name@example.com."
          : "Please enter your email address.",
      });
      return;
    }

    const subject = encodeURIComponent(`Add me to ${siteConfig.shortName} updates`);
    const body = encodeURIComponent(`Please add ${value} to your email updates.`);
    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
    setStatus({ kind: "opened" });
  }

  const error = status.kind === "error";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <label htmlFor={inputId} className="mb-3 block text-sm font-semibold">
        Get new formulas and routine notes
      </label>
      <div className="flex gap-2 rounded-2xl bg-white/10 p-1.5 focus-within:bg-white/15">
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind !== "idle") setStatus({ kind: "idle" });
          }}
          placeholder="Email address"
          aria-invalid={error}
          aria-describedby={messageId}
          className="h-11 w-full min-w-0 flex-1 bg-transparent px-3 text-white outline-none placeholder:text-white/50"
        />
        <button type="submit" className="btn btn-light btn-sm shrink-0">
          Join
        </button>
      </div>
      <p
        id={messageId}
        role={error ? "alert" : "status"}
        className="mt-2.5 min-h-10 text-xs leading-relaxed text-white/60"
      >
        {status.kind === "error" && status.message}
        {status.kind === "opened" &&
          `Your email app should open with the message ready. Send it to finish. If nothing opened, write to ${siteConfig.supportEmail}.`}
        {status.kind === "idle" && "Opens a ready-written message in your email app."}
      </p>
    </form>
  );
}
