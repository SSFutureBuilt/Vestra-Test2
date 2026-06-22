"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES, products, type Category } from "@/lib/products";

const SORTS = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
} as const;

type SortKey = keyof typeof SORTS;

export function ShopGrid() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") as Category | null;
  const activeSort = (searchParams.get("sort") as SortKey) ?? "featured";

  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const filtered = useMemo(() => {
    const list = activeCategory
      ? products.filter((p) => p.category === activeCategory)
      : [...products];
    if (activeSort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (activeSort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, activeSort]);

  return (
    <>
      <div className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterPill
            active={!activeCategory}
            onClick={() => setParam("category", null)}
          >
            All
          </FilterPill>
          {CATEGORIES.map((cat) => (
            <FilterPill
              key={cat}
              active={activeCategory === cat}
              onClick={() => setParam("category", cat)}
            >
              {cat}
            </FilterPill>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-ink-soft">
          <span className="uppercase tracking-luxe">Sort</span>
          <select
            value={activeSort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="border border-line bg-paper px-3 py-2 text-xs text-ink focus:outline-none"
          >
            {Object.entries(SORTS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-6 text-xs text-stone">
        {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border px-4 py-2 text-[11px] uppercase tracking-luxe transition-colors ${
        active
          ? "border-ink bg-ink text-cream"
          : "border-line text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}
