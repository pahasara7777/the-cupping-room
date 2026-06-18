import Link from "next/link";
import { formatPriceFromDollars } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface MenuRowProps {
  name: string;
  tastingNote: string;
  origin: string;
  price: number;
  href?: string;
  onAdd?: () => void;
  highlight?: boolean;
  className?: string;
}

export function MenuRow({
  name,
  tastingNote,
  origin,
  price,
  href,
  onAdd,
  highlight = false,
  className,
}: MenuRowProps) {
  const content = (
    <>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-base font-bold tracking-display text-ink">
            {name}
          </h3>
          {highlight && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-stamp">
              today&apos;s roast
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate font-body text-sm text-warm-grey">
          {tastingNote}
        </p>
        <p className="mt-0.5 font-mono text-xs text-warm-grey/80">{origin}</p>
      </div>
      <div className="flex shrink-0 items-center gap-4">
        <span className="font-mono text-sm tabular-nums text-ink">
          {formatPriceFromDollars(price)}
        </span>
        {onAdd && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAdd();
            }}
            className="font-mono text-xs uppercase tracking-wider text-verdigris transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verdigris"
            aria-label={`Add ${name} to order`}
          >
            + add
          </button>
        )}
      </div>
    </>
  );

  const rowClasses = cn(
    "menu-row-hover flex items-start justify-between gap-4 border-b border-ink/10 px-2 py-4",
    className
  );

  if (href) {
    return (
      <Link href={href} className={rowClasses}>
        {content}
      </Link>
    );
  }

  return <div className={rowClasses}>{content}</div>;
}
