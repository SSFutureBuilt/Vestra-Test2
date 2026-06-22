import Link from "next/link";

const faqs = [
  {
    q: "How do VESTRA pieces fit?",
    a: "Our garments are cut to a precise modern fit. Each product page lists the specific fit (slim, tailored or relaxed) along with full size details. When between sizes, we recommend sizing up for a relaxed look.",
  },
  {
    q: "Where do you ship and how long does it take?",
    a: "We ship worldwide. Orders are dispatched within 24 hours on business days, with express delivery typically arriving in 2–4 working days. Free express shipping is included on orders over $150.",
  },
  {
    q: "What is your return policy?",
    a: "We offer hassle-free returns within 14 days of delivery. Items should be unworn with original tags attached. Start a return from your order confirmation email and we'll handle the rest.",
  },
  {
    q: "How should I care for my garments?",
    a: "To preserve fabric quality, we recommend washing cold on a gentle cycle and laying flat to dry. Detailed care instructions are included on the label of every piece.",
  },
  {
    q: "Where are VESTRA garments made?",
    a: "Every piece is designed and crafted in Europe, using premium, responsibly sourced fabrics and ateliers with generations of textile expertise.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-luxe text-stone">Support</p>
        <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-12 divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
              <span className="text-base font-medium">{faq.q}</span>
              <span className="text-xl text-stone transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              {faq.a}
            </p>
          </details>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-ink-soft">
        Still have a question?{" "}
        <Link
          href="/contact"
          className="text-ink underline underline-offset-4 hover:text-accent"
        >
          Contact our team
        </Link>
        .
      </p>
    </section>
  );
}
