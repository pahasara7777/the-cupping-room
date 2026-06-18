"use client";

import { MenuRow } from "@/components/ui/MenuRow";
import { Section, SectionHeader } from "@/components/ui/Section";
import { categoryLabel, cn } from "@/lib/utils";
import type { MenuCategory, MenuItem } from "@/types";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

const CATEGORIES: (MenuCategory | "all")[] = [
  "all",
  "espresso",
  "pour-over",
  "tea",
  "food",
];

interface MenuLedgerProps {
  items: MenuItem[];
}

export function MenuLedger({ items }: MenuLedgerProps) {
  const [filter, setFilter] = useState<MenuCategory | "all">("all");
  const { addItem } = useCart();

  const grouped = useMemo(() => {
    const filtered =
      filter === "all" ? items : items.filter((i) => i.category === filter);

    const groups: Record<string, MenuItem[]> = {};
    for (const item of filtered) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return groups;
  }, [items, filter]);

  return (
    <>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter by category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
              filter === cat
                ? "bg-ink text-milk"
                : "text-warm-grey hover:text-ink"
            )}
          >
            {cat === "all" ? "All" : categoryLabel(cat)}
          </button>
        ))}
      </div>

      {Object.entries(grouped).map(([category, categoryItems]) => (
        <div key={category} className="mb-12">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-warm-grey">
            {categoryLabel(category)}
          </h2>
          <div className="border border-ink/10">
            {categoryItems.map((item) => (
              <MenuRow
                key={item.id}
                name={item.name}
                tastingNote={item.tasting_notes}
                origin={[item.origin, item.process].filter(Boolean).join(" · ")}
                price={item.price}
                href={`/item/${item.id}`}
                onAdd={() =>
                  addItem({
                    menuItemId: item.id,
                    name: item.name,
                    price: item.price,
                    tastingNote: item.tasting_notes,
                  })
                }
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function MenuPageContent({ items }: { items: MenuItem[] }) {
  return (
    <Section>
      <SectionHeader
        label="Tasting ledger"
        title="Menu"
        description="Each row is a cupping record — origin, process, and notes. No stock imagery, just what's in the cup."
      />
      <MenuLedger items={items} />
    </Section>
  );
}
