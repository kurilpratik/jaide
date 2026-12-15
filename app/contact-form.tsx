"use client";

import { useState } from "react";
import { contact, getStarted } from "./content";

const field =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-khaki-400 focus:ring-2 focus:ring-khaki-400/30 [&>option]:text-ink";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Service: ${data.get("service")}`,
      "",
      `${data.get("message")}`,
    ];
    const subject = `Project enquiry — ${data.get("service")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div>
        <label htmlFor="service" className="mb-2 block text-xs font-medium tracking-wide text-white/60">
          Service you are interested in
        </label>
        <select id="service" name="service" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose a service
          </option>
          {getStarted.services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
        <input
          name="email"
          type="email"
          required
          placeholder="Business email"
          aria-label="Business email"
          className={field}
        />
      </div>

      <input
        name="phone"
        type="tel"
        placeholder="Phone number (with country code)"
        aria-label="Phone number"
        className={field}
      />

      <textarea
        name="message"
        required
        rows={3}
        placeholder="Briefly describe your project and goals (a few lines is plenty)"
        aria-label="Project description"
        className={`${field} resize-none`}
      />

      <label className="flex items-start gap-3 text-xs text-white/60">
        <input type="checkbox" required className="mt-0.5 size-4 accent-terracotta-600" />
        I agree to be contacted and accept the Privacy Policy and Terms.
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-terracotta-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-terracotta-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki-400"
      >
        Get a Free Consultation
      </button>
      <p className="text-center text-xs text-white/50" aria-live="polite">
        {sent ? "Your email app should open with the details filled in." : "We reply within one business day."}
      </p>
    </form>
  );
}
