"use client";

import { Button } from "@/components/ui/Button";
import { BrewTicket } from "@/components/ui/BrewTicket";
import { MenuRow } from "@/components/ui/MenuRow";
import { Section, SectionHeader } from "@/components/ui/Section";
import { useState } from "react";

const sampleItems = [
  {
    id: "demo-1",
    menuItemId: "1",
    name: "Ethiopia Guji",
    price: 5.5,
    quantity: 1,
    customization: { size: "12oz" as const },
    tastingNote: "Blueberry, jasmine",
  },
];

export default function DesignSystemPage() {
  const [showTicket, setShowTicket] = useState(false);

  return (
    <>
      <Section>
        <SectionHeader
          label="Phase 1"
          title="Design System"
          description="Color tokens, typography, and core primitives for The Cupping Room."
        />

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-warm-grey">
              Color palette
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Ink", class: "bg-ink" },
                { name: "Paper", class: "bg-paper border border-ink/10" },
                { name: "Milk", class: "bg-milk border border-ink/10" },
                { name: "Verdigris", class: "bg-verdigris" },
                { name: "Stamp", class: "bg-stamp" },
                { name: "Warm grey", class: "bg-warm-grey" },
              ].map((c) => (
                <div key={c.name} className="text-center">
                  <div className={`h-16 ${c.class}`} />
                  <p className="mt-1 font-mono text-[10px] text-warm-grey">
                    {c.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-warm-grey">
              Typography
            </h3>
            <p className="font-display text-3xl font-bold tracking-display">
              Space Grotesk Display
            </p>
            <p className="mt-3 font-body text-lg text-warm-grey">
              Source Serif 4 for body copy — deliberately inverted from the
              usual pairing.
            </p>
            <p className="mt-2 font-mono text-sm tabular-nums">
              IBM Plex Mono · $5.50 · TKT-4821
            </p>
          </div>
        </div>
      </Section>

      <Section variant="milk">
        <SectionHeader title="Buttons" />
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="stamp">Stamp</Button>
        </div>
      </Section>

      <Section>
        <SectionHeader title="Menu row" />
        <div className="border border-ink/10">
          <MenuRow
            name="Ethiopia Guji"
            tastingNote="Blueberry, jasmine, bergamot"
            origin="Guji Zone, Ethiopia · Natural"
            price={5.5}
            highlight
            onAdd={() => setShowTicket(true)}
          />
          <MenuRow
            name="Cortado"
            tastingNote="Velvety, balanced, low acidity"
            origin="House blend · Medium roast"
            price={4.5}
          />
        </div>
      </Section>

      <Section variant="milk">
        <SectionHeader title="Brew ticket" />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-start">
          <BrewTicket items={[]} ticketNumber="TKT-0000" />
          <BrewTicket
            items={sampleItems}
            ticketNumber="TKT-4821"
            animate={showTicket}
          />
          <Button variant="secondary" onClick={() => setShowTicket(true)}>
            Replay print animation
          </Button>
        </div>
      </Section>
    </>
  );
}
