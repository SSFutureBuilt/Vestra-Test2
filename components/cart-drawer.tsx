"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-context";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const { isOpen, closeCart, items, subtotal, updateQuantity, removeItem } =
    useCart();
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const freeShippingThreshold = 150;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={closeCart}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="text-[11px] uppercase tracking-luxe">
            Your Bag ({items.length})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="transition-opacity hover:opacity-60"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-display text-2xl">Your bag is empty</p>
            <p className="text-sm text-ink-soft">
              Explore the collection and find your next staple.
            </p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="mt-2 bg-ink px-8 py-3 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-ink-soft"
            >
              Shop now
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-6 py-3 text-center text-xs text-ink-soft">
              {remaining > 0 ? (
                <span>
                  You&apos;re {formatPrice(remaining)} away from free shipping.
                </span>
              ) : (
                <span className="text-accent">
                  You&apos;ve unlocked free express shipping.
                </span>
              )}
            </div>

            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="flex gap-4 py-5">
                  <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-sand">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="mt-0.5 text-xs text-ink-soft">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <p className="text-sm">{formatPrice(item.price)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-sm hover:bg-sand"
                          onClick={() =>
                            updateQuantity(
                              item.slug,
                              item.size,
                              item.quantity - 1,
                            )
                          }
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-sm hover:bg-sand"
                          onClick={() =>
                            updateQuantity(
                              item.slug,
                              item.size,
                              item.quantity + 1,
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug, item.size)}
                        className="text-xs text-ink-soft underline underline-offset-2 hover:text-accent"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="uppercase tracking-luxe text-[11px]">
                  Subtotal
                </span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-ink-soft">
                Shipping & taxes calculated at checkout.
              </p>
              <button
                type="button"
                onClick={() => {
                  setNotice(true);
                  setTimeout(() => setNotice(false), 3500);
                }}
                className="mt-4 w-full bg-ink py-3.5 text-[11px] uppercase tracking-luxe text-cream transition-colors hover:bg-ink-soft"
              >
                Checkout
              </button>
              {notice && (
                <p className="mt-3 text-center text-xs text-accent">
                  Demo store — checkout is not enabled.
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
