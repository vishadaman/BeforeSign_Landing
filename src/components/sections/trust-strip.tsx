import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/motion/marquee";
import { TRUST_CLAIMS } from "@/lib/constants/trust";

/**
 * Replaces a fabricated "Trusted By" logo wall — BeforeSign is pre-launch
 * and has no customers to showcase yet. Instead this communicates trust
 * through real, checkable claims about how the product is built.
 */
export function TrustStrip() {
  return (
    <section aria-label="Security and privacy principles" className="border-y border-border bg-surface py-8">
      <Container className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-10">
        <p className="shrink-0 text-2xs font-semibold uppercase tracking-[0.12em] text-ink-tertiary">
          Built on
        </p>
        <Marquee className="w-full sm:flex-1">
          {TRUST_CLAIMS.map((claim) => (
            <span
              key={claim.label}
              className="flex items-center gap-2 whitespace-nowrap text-sm text-ink-secondary"
            >
              <claim.icon className="h-4 w-4 shrink-0 text-ink-tertiary" strokeWidth={1.7} />
              {claim.label}
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
