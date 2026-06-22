import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} — ${product.color}`,
    description: product.description,
    openGraph: {
      title: `${product.name} — ${product.color}`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const onSale = product.compareAt && product.compareAt > product.price;
  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(products.filter((p) => p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
      <nav className="text-xs text-stone">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/shop" className="hover:text-ink">
          Shop
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink-soft">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
          {onSale && (
            <span className="absolute left-4 top-4 z-10 bg-ink/85 px-3 py-1.5 text-[10px] uppercase tracking-luxe text-cream">
              Save {formatPrice(product.compareAt! - product.price)}
            </span>
          )}
          <Image
            src={product.image}
            alt={`${product.name} — ${product.color}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:py-6">
          <p className="text-[11px] uppercase tracking-luxe text-stone">
            {product.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-ink-soft">{product.color}</p>

          <div className="mt-4 flex items-center gap-3">
            <span
              className={`text-2xl ${onSale ? "text-accent" : "text-ink"}`}
            >
              {formatPrice(product.price)}
            </span>
            {onSale && (
              <span className="text-base text-stone line-through">
                {formatPrice(product.compareAt!)}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-soft">
            {product.description}
          </p>

          <div className="mt-8 max-w-md">
            <AddToCart product={product} />
          </div>

          <div className="mt-8 max-w-md divide-y divide-line border-t border-line">
            <details className="group py-4" open>
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-luxe">
                Product details
                <span className="text-lg text-stone group-open:rotate-45">
                  +
                </span>
              </summary>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden className="text-stone">
                      —
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-luxe">
                Shipping & returns
                <span className="text-lg text-stone group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Free express shipping on orders over $150, dispatched within 24
                hours. Enjoy 14-day hassle-free returns on all unworn items.
              </p>
            </details>
          </div>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-3xl font-medium sm:text-4xl">
          You may also like
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
