import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the VESTRA team. We're here to help with sizing, orders, returns and anything else.",
};

const channels = [
  { label: "Customer care", value: "help@vestra.example" },
  { label: "Press & partnerships", value: "press@vestra.example" },
  { label: "Hours", value: "Mon–Fri, 9am–6pm CET" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <header className="text-center">
        <p className="text-[11px] uppercase tracking-luxe text-stone">
          We&apos;re here to help
        </p>
        <h1 className="mt-3 font-display text-5xl font-medium sm:text-6xl">
          Contact
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
          Questions about sizing, an order or a return? Send us a note and our
          team will get back to you within one business day.
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="space-y-8">
          {channels.map((channel) => (
            <div key={channel.label}>
              <h2 className="text-[11px] uppercase tracking-luxe text-stone">
                {channel.label}
              </h2>
              <p className="mt-2 text-base">{channel.value}</p>
            </div>
          ))}
          <div>
            <h2 className="text-[11px] uppercase tracking-luxe text-stone">
              Follow
            </h2>
            <div className="mt-2 flex gap-4 text-base">
              <a href="#" className="underline underline-offset-4 hover:text-accent">
                Instagram
              </a>
              <a href="#" className="underline underline-offset-4 hover:text-accent">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
