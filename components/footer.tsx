import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Menswear", href: "/shop" },
      { label: "Shirts", href: "/shop?category=Shirts" },
      { label: "Knitwear", href: "/shop?category=Knitwear" },
      { label: "T-Shirts", href: "/shop?category=T-Shirts" },
      { label: "Trousers", href: "/shop?category=Trousers" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Shipping & Returns", href: "/about#shipping" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2 max-w-sm">
            <p className="font-display text-3xl font-semibold tracking-[0.3em]">
              VESTRA
            </p>
            <p className="mt-5 text-sm leading-relaxed text-cream/70">
              Built for those who refuse to blend in. We redefine modern
              menswear with precision fits, clean design and a fearless
              identity.
            </p>
            <div className="mt-6 flex gap-4 text-cream/70">
              <a href="#" aria-label="Instagram" className="hover:text-cream">
                Instagram
              </a>
              <span aria-hidden>·</span>
              <a href="#" aria-label="TikTok" className="hover:text-cream">
                TikTok
              </a>
              <span aria-hidden>·</span>
              <a href="#" aria-label="Pinterest" className="hover:text-cream">
                Pinterest
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] uppercase tracking-luxe text-cream/50">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/80 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} VESTRA. All rights reserved.</p>
          <p>Designed in Europe · United States (USD $)</p>
        </div>
      </div>
    </footer>
  );
}
