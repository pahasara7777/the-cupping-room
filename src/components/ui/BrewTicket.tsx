"use client";

import { formatPriceFromDollars, formatTimestamp } from "@/lib/utils";
import type { CartItem } from "@/types";
import { cn } from "@/lib/utils";

interface BrewTicketProps {
  items: CartItem[];
  ticketNumber?: string;
  timestamp?: string;
  subtotal?: number;
  animate?: boolean;
  className?: string;
  footer?: React.ReactNode;
}

function formatCustomization(item: CartItem): string | null {
  const parts: string[] = [];
  if (item.customization.size) parts.push(item.customization.size);
  if (item.customization.milk) parts.push(item.customization.milk);
  if (item.customization.shots) parts.push(`${item.customization.shots} shot`);
  return parts.length ? parts.join(" · ") : null;
}

export function BrewTicket({
  items,
  ticketNumber = "TKT-0000",
  timestamp,
  subtotal,
  animate = false,
  className,
  footer,
}: BrewTicketProps) {
  const total =
    subtotal ??
    items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const displayTime = timestamp ?? formatTimestamp();

  return (
    <div
      className={cn(
        "brew-ticket max-w-sm p-5",
        animate && "brew-ticket--animate",
        className
      )}
      role="region"
      aria-label="Order ticket"
    >
      <div className="mb-4 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-grey">
          The Cupping Room
        </p>
        <p className="mt-1 font-mono text-xs text-ink">brew ticket</p>
      </div>

      <div className="mb-4 flex justify-between border-b border-dashed border-ink/20 pb-3 font-mono text-xs text-warm-grey">
        <span>#{ticketNumber}</span>
        <span>{displayTime}</span>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-center font-mono text-xs text-warm-grey">
          — no items yet —
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const customization = formatCustomization(item);
            return (
              <li key={item.id} className="flex justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-ink">
                    {item.quantity}x {item.name}
                  </p>
                  {customization && (
                    <p className="font-mono text-[10px] text-warm-grey">
                      {customization}
                    </p>
                  )}
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-ink">
                  {formatPriceFromDollars(item.price * item.quantity)}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 border-t border-dashed border-ink/20 pt-3">
        <div className="flex justify-between font-mono text-sm">
          <span className="uppercase tracking-wider">total</span>
          <span className="tabular-nums">{formatPriceFromDollars(total)}</span>
        </div>
      </div>

      {footer && <div className="mt-4">{footer}</div>}

      <p className="mt-6 text-center font-mono text-[9px] uppercase tracking-widest text-warm-grey/60">
        thank you for cupping with us
      </p>
    </div>
  );
}
