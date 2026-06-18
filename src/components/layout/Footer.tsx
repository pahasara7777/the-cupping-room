import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-milk px-4 py-10 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-sm font-bold tracking-display text-ink">
            The Cupping Room
          </p>
          <p className="mt-1 font-body text-sm text-warm-grey">
            412 Roastery Lane · Open daily 7–6
          </p>
        </div>
        <div className="flex gap-6 font-mono text-xs text-warm-grey">
          <Link href="/about" className="hover:text-ink">
            sourcing
          </Link>
          <Link href="/location" className="hover:text-ink">
            hours
          </Link>
          <Link href="/menu" className="hover:text-ink">
            menu
          </Link>
        </div>
      </div>
    </footer>
  );
}
