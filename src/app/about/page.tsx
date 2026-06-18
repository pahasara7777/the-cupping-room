import { Section, SectionHeader } from "@/components/ui/Section";

export const metadata = {
  title: "Sourcing",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-12 md:pt-20">
        <SectionHeader
          label="About"
          title="Where the beans come from"
          description="We work with importers who share our cupping standards. Every lot arrives with a sample roast and a score sheet — we re-cup it ourselves before signing off."
        />
      </Section>

      <Section variant="milk">
        <div className="space-y-16">
          <article>
            <h3 className="font-display text-xl font-bold tracking-display">
              Ethiopia · Guji Zone
            </h3>
            <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-warm-grey">
              Natural-processed lots from smallholder farms in Guji arrive with
              explosive florals and berry notes. We cup at light and medium
              roasts to find the sweet spot between clarity and body — usually
              landing around 205°C drop temp for pour-over service.
            </p>
            <p className="mt-3 font-mono text-xs text-warm-grey/80">
              Score avg. 86.5 · Washed & natural · Seasonal
            </p>
          </article>

          <article>
            <h3 className="font-display text-xl font-bold tracking-display">
              Colombia · Huila
            </h3>
            <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-warm-grey">
              Huila lots are our workhorse for espresso — caramel sweetness,
              balanced acidity, and enough body to cut through milk. We buy
              fixed-volume contracts with two partner mills and rotate microlots
              quarterly for the pour-over bar.
            </p>
            <p className="mt-3 font-mono text-xs text-warm-grey/80">
              Score avg. 84.0 · Washed · Year-round
            </p>
          </article>

          <article>
            <h3 className="font-display text-xl font-bold tracking-display">
              Kenya · Nyeri
            </h3>
            <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-warm-grey">
              Kenyan AA is a limited bar offering — blackcurrant acidity and
              winey complexity that shines in V60 service. When a lot scores
              above 87, we stamp it as today&apos;s roast and run through the
              bag within the week.
            </p>
            <p className="mt-3 font-mono text-xs text-warm-grey/80">
              Score avg. 87.2 · Washed · Limited
            </p>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeader
          label="Roasting"
          title="Philosophy"
          description="We roast on a 15kg Probat in small batches — enough for three days of service, never more. Development time is logged per lot. If a roast doesn't cup within half a point of sample, it doesn't ship."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Sample first",
              text: "Every lot is sample-roasted and cupped blind against our reference set.",
            },
            {
              num: "02",
              title: "Profile to service",
              text: "Espresso and filter get separate profiles — same origin, different expression.",
            },
            {
              num: "03",
              title: "Publish the notes",
              text: "Tasting notes on the menu are from the actual cupping sheet, not marketing copy.",
            },
          ].map((item) => (
            <div key={item.num} className="border-t border-ink/10 pt-6">
              <p className="font-mono text-xs text-verdigris">{item.num}</p>
              <h4 className="mt-2 font-display font-bold tracking-display">
                {item.title}
              </h4>
              <p className="mt-2 font-body text-sm leading-relaxed text-warm-grey">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
