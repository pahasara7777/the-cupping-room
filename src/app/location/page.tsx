import { Section, SectionHeader } from "@/components/ui/Section";

export const metadata = {
  title: "Visit",
};

const HOURS = [
  { day: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
  { day: "Saturday", time: "8:00 AM – 5:00 PM" },
  { day: "Sunday", time: "8:00 AM – 4:00 PM" },
];

export default function LocationPage() {
  return (
    <>
      <Section className="pt-12 md:pt-20">
        <SectionHeader
          label="Location"
          title="Find the room"
          description="We're on Roastery Lane — look for the copper-green awning and the smell of fresh ground coffee."
        />
      </Section>

      <Section variant="milk">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="stamped-card">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-verdigris">
              Stamped · Valid daily
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-display">
              The Cupping Room
            </h2>
            <address className="mt-4 not-italic font-body text-warm-grey">
              412 Roastery Lane
              <br />
              Portland, OR 97209
            </address>
            <p className="mt-6 font-mono text-sm">
              <a href="tel:+15035550142" className="hover:text-verdigris">
                (503) 555-0142
              </a>
            </p>
            <p className="mt-2 font-mono text-sm">
              <a
                href="mailto:hello@thecuppingroom.coffee"
                className="hover:text-verdigris"
              >
                hello@thecuppingroom.coffee
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-warm-grey">
              Hours
            </h3>
            <ul className="mt-4 space-y-3">
              {HOURS.map((row) => (
                <li
                  key={row.day}
                  className="flex justify-between border-b border-ink/10 pb-3 font-body text-sm"
                >
                  <span className="text-warm-grey">{row.day}</span>
                  <span className="font-mono tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="aspect-[16/9] w-full bg-verdigris/10 flex items-center justify-center border border-ink/10">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-warm-grey">
              Map placeholder
            </p>
            <p className="mt-2 font-body text-sm text-warm-grey">
              412 Roastery Lane, Portland OR
            </p>
            <a
              href="https://maps.google.com/?q=412+Roastery+Lane+Portland+OR"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-verdigris hover:text-ink"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
