"use client";

import { useState, useTransition } from "react";
import posthog from "posthog-js";
import { saveEnquiry, type EnquiryResult } from "./actions";
import { contact, getStarted } from "./content";

const control =
  "mt-1.5 block w-full rounded-xl border border-white/25 bg-black/25 px-4 text-base text-white outline-none transition-colors hover:border-white/50 focus:border-white [&>option]:text-ink";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-white">
      {label}
      {children}
    </label>
  );
}

const messages: Record<EnquiryResult, string> = {
  saved: "Enquiry received. We reply within one business day.",
  invalid: "Please check your details and try again.",
  failed: `We could not send your enquiry. Please try again or email ${contact.email}.`,
};

export function ContactForm() {
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    startTransition(async () => {
      const outcome = await saveEnquiry(data).catch((): EnquiryResult => "failed");
      setResult(outcome);
      const service = typeof data.get("service") === "string" ? (data.get("service") as string) : undefined;
      if (outcome === "saved") {
        posthog.capture("enquiry_submitted", { service });
      } else {
        posthog.capture("enquiry_submission_failed", { service, reason: outcome });
      }
      if (outcome === "saved") form.reset();
    });
  }

  return (
    <form onSubmit={onSubmit} aria-label="Get a free consultation" className="rounded-2xl bg-white/20 p-5 text-white md:p-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.25fr_auto] lg:items-end">
        <Field label="Name">
          <input name="name" required autoComplete="name" className={`${control} h-12`} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={`${control} h-12`} />
        </Field>
        <Field label="Service">
          <span className="relative block">
            <select name="service" required defaultValue="" className={`${control} h-12 cursor-pointer appearance-none truncate pr-11`}>
              <option value="" disabled>
                Choose a service
              </option>
              {getStarted.services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <svg
              viewBox="0 0 16 16"
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        </Field>
        <button
          type="submit"
          aria-disabled={pending}
          className="h-12 cursor-pointer rounded-xl bg-terracotta-600 px-8 font-medium whitespace-nowrap text-white transition-colors hover:bg-terracotta-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:self-end"
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>

      <p aria-live="polite" className="mt-4 text-sm">
        {result ? messages[result] : "We reply within one business day."}
      </p>
    </form>
  );
}
