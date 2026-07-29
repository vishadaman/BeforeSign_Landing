import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { fadeUp } from "@/lib/motion";
import { SECURITY_POINTS, CERTIFICATIONS } from "@/lib/constants/security";
import { cn } from "@/lib/utils";

export function Security() {
  return (
    <Section id="security" surface="surface">
      <Container className="flex flex-col gap-16">
        <SectionHeader
          eyebrow="Security & privacy"
          title="Your contracts are sensitive. We treat them that way."
          description="BeforeSign is built on a simple principle: your documents belong to you, and no one else — not even our own models."
        />

        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SECURITY_POINTS.map((point, index) => {
            const isLead = index < 2;
            return (
              <RevealItem
                key={point.title}
                variants={fadeUp}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl p-7",
                  isLead ? "border border-accent/20 bg-accent-subtle" : "border border-border bg-paper",
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl",
                    isLead ? "bg-accent text-accent-foreground" : "bg-surface text-ink-secondary",
                  )}
                >
                  <point.icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-semibold text-ink">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">{point.description}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-border-strong bg-paper px-8 py-10 text-center">
          <ShieldCheck className="h-6 w-6 text-accent" strokeWidth={1.7} />
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CERTIFICATIONS.map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-border-strong px-4 py-1.5 text-xs font-medium text-ink-secondary"
              >
                {cert}
              </span>
            ))}
          </div>
          <p className="max-w-md text-xs text-ink-tertiary">
            Compliance program in progress. Full audit reports and security
            documentation available under NDA upon request.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
