import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="pt-12 md:pt-20">
      <SectionHeader
        title="404"
        description="This lot didn't make it to the bar."
      />
      <Button href="/">Back home</Button>
    </Section>
  );
}
