import Link from "next/link";
import { MenuRow } from "@/components/ui/MenuRow";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { getMenuItems, getTodaysRoast } from "@/lib/menu";
import { formatPriceFromDollars } from "@/lib/utils";

export default async function HomePage() {
  const todaysRoast = await getTodaysRoast();
  const items = await getMenuItems();
  const specials = items
    .filter((i) => i.category === "espresso" || i.category === "pour-over")
    .slice(0, 3);

  return (
    <>
      {/* Hero — counter-level framing */}
      <Section className="pb-8 pt-12 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-warm-grey">
              Counter open · 7am–6pm
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-display text-ink md:text-6xl">
              Taste before
              <br />
              you order.
            </h1>
            <p className="mt-6 max-w-md font-body text-lg leading-relaxed text-warm-grey">
              We cup every lot before it hits the bar. Origin, process, and
              notes — scored like a tasting sheet, served like a proper pour.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/menu">View the ledger</Button>
              <Button href="/about" variant="secondary">
                Our sourcing
              </Button>
            </div>
          </div>

          {todaysRoast && (
            <div className="border border-stamp/30 bg-milk p-6 md:min-w-[280px]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stamp">
                Today&apos;s roast
              </p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-display">
                {todaysRoast.name}
              </h2>
              <p className="mt-1 font-body text-sm text-warm-grey">
                {todaysRoast.tasting_notes}
              </p>
              <p className="mt-2 font-mono text-xs text-warm-grey/80">
                {todaysRoast.origin} · {todaysRoast.process}
              </p>
              <p className="mt-3 font-mono text-sm tabular-nums">
                {formatPriceFromDollars(todaysRoast.price)}
              </p>
              <Link
                href={`/item/${todaysRoast.id}`}
                className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
              >
                Cup this →
              </Link>
            </div>
          )}
        </div>
      </Section>

      {/* Today's specials */}
      <Section variant="milk">
        <SectionHeader
          label="On the bar"
          title="Today's cupping sheet"
          description="A few lots we're pouring right now."
        />
        <div className="border border-ink/10">
          {specials.map((item, i) => (
            <MenuRow
              key={item.id}
              name={item.name}
              tastingNote={item.tasting_notes}
              origin={[item.origin, item.process].filter(Boolean).join(" · ")}
              price={item.price}
              href={`/item/${item.id}`}
              highlight={i === 0}
            />
          ))}
        </div>
        <Link
          href="/menu"
          className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
        >
          Full menu →
        </Link>
      </Section>

      {/* Sourcing teaser */}
      <Section>
        <SectionHeader
          label="Sourcing"
          title="We buy like cuppers, not buyers."
          description="Every lot is scored on aroma, acidity, body, and finish before it earns a spot on the bar. We publish the notes — not because it's trendy, but because you should know what's in your cup."
        />
        <Link
          href="/about"
          className="font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
        >
          Read our philosophy →
        </Link>
      </Section>

      {/* Hours teaser */}
      <Section variant="ink">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-milk/60">
              Visit us
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-display text-milk md:text-3xl">
              412 Roastery Lane
            </h2>
            <p className="mt-2 font-body text-milk/80">
              Daily · 7:00 AM – 6:00 PM
            </p>
          </div>
          <Link
            href="/location"
            className="font-mono text-xs uppercase tracking-wider text-milk/70 hover:text-milk"
          >
            Hours & directions →
          </Link>
        </div>
      </Section>
    </>
  );
}
