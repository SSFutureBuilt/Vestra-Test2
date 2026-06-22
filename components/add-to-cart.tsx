"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-context";
import { formatPrice, type Product } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    addItem({
      slug: product.slug,
      name: product.name,
      color: product.color,
      size,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-luxe">
          Size{size ? `: ${size}` : ""}
        </p>
        <button
          type="button"
          className="text-xs text-ink-soft underline underline-offset-2 hover:text-ink"
        >
          Size guide
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {product.sizes.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSize(s);
              setError(false);
            }}
            className={`min-w-12 border px-4 py-2.5 text-sm transition-colors ${
              size === s
                ? "border-ink bg-ink text-cream"
                : "border-line hover:border-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      {error && (
        <p className="mt-2 text-xs text-accent">Please select a size.</p>
      )}

      <button
        type="button"
        onClick={onAdd}
        className="mt-6 w-full bg-ink py-4 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-ink-soft"
      >
        Add to bag — {formatPrice(product.price)}
      </button>
    </div>
  );
}
