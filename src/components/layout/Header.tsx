"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Sourcing" },
  { href: "/location", label: "Visit" },
];

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-display text-ink"
        >
          The Cupping Room
        </Link>

        <nav className="flex items-center gap-6 md:gap-8" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm text-warm-grey transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/cart"
            className="font-mono text-xs uppercase tracking-wider text-verdigris transition-colors hover:text-ink"
            aria-label={`Order ticket${itemCount > 0 ? `, ${itemCount} items` : ""}`}
          >
            ticket{itemCount > 0 && ` (${itemCount})`}
          </Link>
        </nav>
      </div>
    </header>
  );
}
