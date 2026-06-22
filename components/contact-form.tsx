"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-line bg-cream p-10 text-center">
        <p className="font-display text-2xl">Message received.</p>
        <p className="mt-2 text-sm text-ink-soft">
          Thank you for reaching out — our team will reply within one business
          day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="firstName" autoComplete="given-name" />
        <Field label="Last name" name="lastName" autoComplete="family-name" />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Subject" name="subject" />
      <div>
        <label
          htmlFor="message"
          className="text-[11px] uppercase tracking-luxe text-ink-soft"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm focus:border-ink focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-ink py-4 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-ink-soft sm:w-auto sm:px-12"
      >
        Send message
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[11px] uppercase tracking-luxe text-ink-soft"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm focus:border-ink focus:outline-none"
      />
    </div>
  );
}
