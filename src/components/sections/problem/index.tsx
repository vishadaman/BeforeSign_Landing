import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { StatGrid } from "@/components/sections/problem/stat-grid";
import { PainTimeline } from "@/components/sections/problem/pain-timeline";
import { JargonComparison } from "@/components/sections/problem/jargon-comparison";

export function Problem() {
  return (
    <Section surface="surface">
      <Container className="flex flex-col gap-16">
        <SectionHeader
          eyebrow="The problem"
          title="Contracts are written to be signed. Not understood."
          description="Legal language wasn't designed for you — it was designed to protect whoever wrote it. The result is a system where most people sign blind."
        />

        <StatGrid />

        <div className="flex flex-col gap-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
            The pattern, every time
          </h3>
          <PainTimeline />
        </div>

        <Reveal>
          <JargonComparison />
        </Reveal>
      </Container>
    </Section>
  );
}
