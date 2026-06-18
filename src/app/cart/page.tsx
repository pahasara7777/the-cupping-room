"use client";

import { useState } from "react";
import Link from "next/link";
import { BrewTicket } from "@/components/ui/BrewTicket";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PickupTimePicker } from "@/components/cart/PickupTimePicker";
import { useCart } from "@/components/cart/CartProvider";
import { formatPriceFromDollars } from "@/lib/utils";

export default function CartPage() {
  const { items, ticketNumber, subtotal, updateQuantity, removeItem, clearCart } =
    useCart();
  const [pickupTime, setPickupTime] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!pickupTime) {
      setError("Please select a pickup time.");
      return;
    }
    if (items.length === 0) {
      setError("Your ticket is empty.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          ticketNumber,
          pickupTime,
          email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Checkout failed");
      }

      if (data.demo) {
        window.location.href = `/order/${data.orderId}?demo=1`;
        return;
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error("No checkout URL returned");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section className="pt-12 md:pt-20">
      <SectionHeader
        label="Your order"
        title="Brew ticket"
        description="Clip this to the bar. Pick a pickup time and pay at checkout — test mode only."
      />

      <div className="grid gap-12 md:grid-cols-[auto_1fr] md:items-start">
        <BrewTicket
          items={items}
          ticketNumber={ticketNumber}
          subtotal={subtotal}
          footer={
            items.length > 0 ? (
              <div className="space-y-2 font-mono text-xs text-warm-grey">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="hover:text-ink"
                      aria-label={`Decrease ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="hover:text-ink"
                      aria-label={`Increase ${item.name}`}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-stamp hover:underline"
                    >
                      remove
                    </button>
                  </div>
                ))}
              </div>
            ) : undefined
          }
        />

        <div className="space-y-8">
          {items.length === 0 ? (
            <div>
              <p className="font-body text-warm-grey">
                Nothing on the ticket yet.
              </p>
              <Button href="/menu" className="mt-4">
                Browse menu
              </Button>
            </div>
          ) : (
            <>
              <PickupTimePicker value={pickupTime} onChange={setPickupTime} />

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-warm-grey"
                >
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-ink/20 bg-paper px-3 py-2 font-mono text-sm focus:border-verdigris focus:outline-none focus:ring-1 focus:ring-verdigris"
                />
              </div>

              <div className="border-t border-ink/10 pt-6">
                <div className="flex justify-between font-mono text-sm">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatPriceFromDollars(subtotal)}
                  </span>
                </div>
              </div>

              {error && (
                <p className="font-mono text-xs text-stamp" role="alert">
                  {error}
                </p>
              )}

              <Button
                className="w-full md:w-auto"
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? "Processing…" : "Pay with Stripe (test)"}
              </Button>

              <button
                type="button"
                onClick={clearCart}
                className="block font-mono text-xs text-warm-grey hover:text-stamp"
              >
                Clear ticket
              </button>
            </>
          )}
        </div>
      </div>

      <Link
        href="/menu"
        className="mt-12 inline-block font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
      >
        ← Keep browsing
      </Link>
    </Section>
  );
}
