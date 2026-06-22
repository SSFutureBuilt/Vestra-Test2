"use client";

import Image from "next/image";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/banner-layers.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
      </div>

      <div className="relative mx-auto max-w-2xl px-5 py-24 text-center text-cream lg:py-32">
        <p className="text-[11px] uppercase tracking-luxe text-cream/70">
          The VESTRA List
        </p>
        <h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">
          Become one of us.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/80">
          Don&apos;t miss the next drop. Get early access to new arrivals,
          private offers and restocks.
        </p>

        {submitted ? (
          <p className="mt-8 text-sm text-cream">
            Welcome to the list — check your inbox to confirm.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSubmitted(true);
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 border border-cream/40 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-cream focus:outline-none"
            />
            <button
              type="submit"
              className="bg-cream px-7 py-3 text-[11px] uppercase tracking-luxe text-ink transition-colors hover:bg-paper"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
