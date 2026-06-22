import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "@/components/shop-grid";

export const metadata: Metadata = {
  title: "Shop All Menswear",
  description:
    "Shop the full VESTRA collection — shirts, knitwear, t-shirts and trousers crafted from premium European fabrics.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
      <header className="text-center">
        <p className="text-[11px] uppercase tracking-luxe text-stone">
          The Collection
        </p>
        <h1 className="mt-3 font-display text-5xl font-medium sm:text-6xl">
          All Menswear
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
          Considered essentials, crafted with precision for performance and
          style. Every piece designed in Europe.
        </p>
      </header>

      <div className="mt-12">
        <Suspense fallback={<div className="py-20 text-center text-stone">Loading…</div>}>
          <ShopGrid />
        </Suspense>
      </div>
    </div>
  );
}
