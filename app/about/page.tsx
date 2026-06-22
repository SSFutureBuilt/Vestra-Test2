import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "VESTRA was built for those who refuse to blend in — redefining modern menswear with precision fits, clean design and a fearless identity.",
};

const values = [
  {
    title: "Precision",
    text: "Every pattern is refined through dozens of fittings until the cut is exactly right — never too loose, never too tight.",
  },
  {
    title: "Material",
    text: "We source premium, responsibly produced fabrics from European mills with generations of expertise.",
  },
  {
    title: "Restraint",
    text: "No loud logos. No noise. Just considered design that lets the wearer stand out on their own terms.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src="/images/banner-layers.jpg"
          alt="VESTRA campaign"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-cream">
          <p className="text-[11px] uppercase tracking-luxe text-cream/80">
            Our Story
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            Built for those who refuse to blend in.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center lg:py-28">
        <p className="font-display text-2xl leading-relaxed sm:text-3xl">
          What started as a bold vision quickly evolved into a movement —
          redefining modern menswear with precision fits, clean design and a
          fearless identity.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          VESTRA exists for the man who values quality over noise. We obsess
          over the details most overlook: the weight of a fabric, the fall of a
          hem, the exact angle of a collar. The result is a wardrobe of
          essentials engineered to feel effortless and last for years — not
          seasons.
        </p>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-3 lg:px-8">
          {values.map((value) => (
            <div key={value.title} className="text-center sm:text-left">
              <h2 className="font-display text-3xl font-medium">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="shipping"
        className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20 lg:py-28"
      >
        <h2 className="text-center font-display text-4xl font-medium sm:text-5xl">
          Shipping & returns
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-[11px] uppercase tracking-luxe">Shipping</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              We ship worldwide with priority carriers. Orders are dispatched
              within 24 hours on business days, and free express shipping is
              included on all orders over $150.
            </p>
          </div>
          <div>
            <h3 className="text-[11px] uppercase tracking-luxe">Returns</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Not the perfect fit? Return any unworn item within 14 days for a
              full refund — no questions asked. Tags must remain attached.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-block bg-ink px-10 py-4 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-ink-soft"
          >
            Explore the collection
          </Link>
        </div>
      </section>
    </>
  );
}
