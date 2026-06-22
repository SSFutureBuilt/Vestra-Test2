"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const onSale = product.compareAt && product.compareAt > product.price;

  const quickAdd = () => {
    const defaultSize =
      product.sizes[Math.floor(product.sizes.length / 2)] ?? product.sizes[0];
    addItem({
      slug: product.slug,
      name: product.name,
      color: product.color,
      size: defaultSize,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <div className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-sand"
      >
        {onSale && (
          <span className="absolute left-3 top-3 z-10 bg-ink/85 px-2.5 py-1 text-[10px] uppercase tracking-luxe text-cream">
            Save {formatPrice(product.compareAt! - product.price)}
          </span>
        )}
        <Image
          src={product.image}
          alt={`${product.name} — ${product.color}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              quickAdd();
            }}
            className="w-full bg-paper/95 py-2.5 text-[11px] uppercase tracking-luxe text-ink backdrop-blur transition-colors hover:bg-ink hover:text-cream"
          >
            Quick add
          </button>
        </div>
      </Link>

      <div className="mt-3 flex flex-col">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium leading-tight">
            {product.name}
            <span className="text-ink-soft"> — {product.color}</span>
          </h3>
        </Link>
        <div className="mt-1 flex items-center gap-2 text-sm">
          <span className={onSale ? "text-accent" : ""}>
            {formatPrice(product.price)}
          </span>
          {onSale && (
            <span className="text-xs text-stone line-through">
              {formatPrice(product.compareAt!)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
