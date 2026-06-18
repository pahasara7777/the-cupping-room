"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { useCart } from "@/components/cart/CartProvider";
import { formatPriceFromDollars } from "@/lib/utils";
import type { CartCustomization, MenuItem } from "@/types";

interface ItemDetailProps {
  item: MenuItem;
}

export function ItemDetail({ item }: ItemDetailProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const isDrink = item.category !== "food";

  const [customization, setCustomization] = useState<CartCustomization>({
    size: "12oz",
    milk: "whole",
    shots: 2,
  });

  const handleAdd = () => {
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      tastingNote: item.tasting_notes,
      customization: isDrink ? customization : {},
    });
    router.push("/cart");
  };

  return (
    <Section className="pt-12 md:pt-20">
      <Link
        href="/menu"
        className="mb-8 inline-block font-mono text-xs uppercase tracking-wider text-warm-grey hover:text-ink"
      >
        ← Back to menu
      </Link>

      <div className="grid gap-12 md:grid-cols-[1fr_320px]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-warm-grey">
            {item.category.replace("-", " ")}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-display md:text-5xl">
            {item.name}
          </h1>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-warm-grey">
                Tasting notes
              </h2>
              <p className="mt-2 font-body text-xl leading-relaxed text-ink">
                {item.tasting_notes}
              </p>
            </div>

            {item.origin && (
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-warm-grey">
                  Origin
                </h2>
                <p className="mt-2 font-body text-lg text-warm-grey">
                  {item.origin}
                </p>
              </div>
            )}

            {item.process && (
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-warm-grey">
                  Process
                </h2>
                <p className="mt-2 font-body text-lg text-warm-grey">
                  {item.process}
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="border border-ink/10 bg-milk p-6">
          <p className="font-mono text-2xl tabular-nums">
            {formatPriceFromDollars(item.price)}
          </p>

          {isDrink && (
            <div className="mt-6 space-y-5">
              <fieldset>
                <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-warm-grey">
                  Size
                </legend>
                <div className="flex gap-2">
                  {(["8oz", "12oz", "16oz"] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setCustomization((c) => ({ ...c, size }))
                      }
                      className={`px-3 py-1.5 font-mono text-xs ${
                        customization.size === size
                          ? "bg-ink text-milk"
                          : "border border-ink/20 text-warm-grey hover:text-ink"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-warm-grey">
                  Milk
                </legend>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["whole", "Whole"],
                      ["oat", "Oat"],
                      ["almond", "Almond"],
                      ["none", "None"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() =>
                        setCustomization((c) => ({ ...c, milk: value }))
                      }
                      className={`px-3 py-1.5 font-mono text-xs ${
                        customization.milk === value
                          ? "bg-ink text-milk"
                          : "border border-ink/20 text-warm-grey hover:text-ink"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {item.category === "espresso" && (
                <fieldset>
                  <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-warm-grey">
                    Shots
                  </legend>
                  <div className="flex gap-2">
                    {([1, 2, 3] as const).map((shots) => (
                      <button
                        key={shots}
                        type="button"
                        onClick={() =>
                          setCustomization((c) => ({ ...c, shots }))
                        }
                        className={`px-3 py-1.5 font-mono text-xs ${
                          customization.shots === shots
                            ? "bg-ink text-milk"
                            : "border border-ink/20 text-warm-grey hover:text-ink"
                        }`}
                      >
                        {shots}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
            </div>
          )}

          <Button className="mt-8 w-full" onClick={handleAdd}>
            Add to ticket
          </Button>
        </aside>
      </div>
    </Section>
  );
}
