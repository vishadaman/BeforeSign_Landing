import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { PROBLEM_STATS } from "@/lib/constants/problem";
import { scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The lead stat (index 0) gets more visual weight — a single dominant
 * entry point rather than four equally-loud numbers competing at once.
 */
export function StatGrid() {
  return (
    <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PROBLEM_STATS.map((stat, index) => {
        const isLead = index === 0;
        return (
          <RevealItem
            key={stat.label}
            variants={scaleIn}
            className={cn(
              "flex flex-col justify-center rounded-2xl p-7",
              isLead
                ? "lg:col-span-2 border border-accent/20 bg-accent-subtle"
                : "border border-border bg-paper",
            )}
          >
            <div
              className={cn(
                "font-semibold tracking-[-0.02em]",
                isLead ? "text-5xl text-accent" : "text-3xl text-ink",
              )}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </div>
            <p className={cn("mt-3 font-medium text-ink", isLead ? "text-base" : "text-sm")}>
              {stat.label}
            </p>
            <p
              className={cn(
                "mt-1.5 leading-relaxed text-ink-secondary",
                isLead ? "max-w-sm text-sm" : "text-sm",
              )}
            >
              {stat.description}
            </p>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
