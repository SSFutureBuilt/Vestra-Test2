import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Newsletter } from "@/components/newsletter";
import { Faq } from "@/components/faq";
import { getBestSellers, products } from "@/lib/products";

const trust = [
  { title: "14-Day Returns", text: "Hassle-free, no questions asked." },
  { title: "Fast Priority Shipping", text: "Dispatched within 24 hours." },
  { title: "Made in Europe", text: "Crafted with heritage precision." },
];

const collections = [
  {
    title: "Knitwear",
    text: "Sculpted layers for cool evenings.",
    href: "/shop?category=Knitwear",
    image: "/images/prime-sweater.jpg",
  },
  {
    title: "Trousers",
    text: "Smart, comfortable, built to move.",
    href: "/shop?category=Trousers",
    image: "/images/beige-chino.jpg",
  },
  {
    title: "Shirts",
    text: "Effortless style, premium feel.",
    href: "/shop?category=Shirts",
    image: "/images/ocean-shirt.jpg",
  },
  {
    title: "T-Shirts",
    text: "The foundation of every look.",
    href: "/shop?category=T-Shirts",
    image: "/images/apex-tee.jpg",
  },
];

const features = [
  {
    title: "Premium Fabrics",
    text: "Technical fabrics and ergonomic cuts crafted to enhance movement while keeping a refined aesthetic.",
  },
  {
    title: "Perfect-Fit Guarantee",
    text: "Not completely satisfied? Return it hassle-free within 14 days — no questions asked.",
  },
  {
    title: "Designed in Europe",
    text: "Made in European ateliers where quality meets generations of textile expertise.",
  },
];

export default function Home() {
  const bestSellers = getBestSellers();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="VESTRA menswear campaign"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24">
          <div className="max-w-xl animate-fade-up text-cream">
            <p className="text-[11px] uppercase tracking-luxe text-cream/80">
              Founders Sale — up to 40% off
            </p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
              The new
              <br />
              standard in menswear
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/85">
              Precision fits, clean design and premium European fabrics. Built
              for those who refuse to blend in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="bg-cream px-9 py-3.5 text-[11px] uppercase tracking-luxe text-ink transition-colors hover:bg-paper"
              >
                Shop now
              </Link>
              <Link
                href="/about"
                className="border border-cream/60 px-9 py-3.5 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          {trust.map((item) => (
            <div key={item.title} className="px-2 py-5 text-center">
              <p className="text-[11px] font-medium uppercase tracking-luxe">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-luxe text-stone">
              Best Sellers
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
              Most-wanted pieces
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden shrink-0 text-[11px] uppercase tracking-luxe underline underline-offset-4 hover:text-accent sm:block"
          >
            View all
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial banner */}
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Image
          src="/images/banner-layers.jpg"
          alt="Refined layers"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-cream">
          <h2 className="font-display text-5xl font-medium sm:text-6xl">
            Refined Layers
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/85">
            Navigate any weather with sculpted layers and rich textures that add
            depth to every look.
          </p>
          <Link
            href="/shop?category=Knitwear"
            className="mt-8 bg-cream px-9 py-3.5 text-[11px] uppercase tracking-luxe text-ink transition-colors hover:bg-paper"
          >
            Shop knitwear
          </Link>
        </div>
      </section>

      {/* Signature collections */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-luxe text-stone">
            Explore
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
            Our signature collections
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {collections.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group relative block aspect-[3/4] overflow-hidden bg-sand"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                <h3 className="font-display text-2xl font-medium">
                  {col.title}
                </h3>
                <p className="mt-1 text-xs text-cream/80">{col.text}</p>
                <span className="mt-3 inline-block text-[11px] uppercase tracking-luxe underline underline-offset-4">
                  Shop now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-3 lg:px-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center sm:text-left">
              <h3 className="font-display text-2xl font-medium">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The rest of the line */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-medium sm:text-5xl">
            The full collection
          </h2>
          <Link
            href="/shop"
            className="hidden shrink-0 text-[11px] uppercase tracking-luxe underline underline-offset-4 hover:text-accent sm:block"
          >
            View all
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <Newsletter />
      <Faq />
    </>
  );
}
