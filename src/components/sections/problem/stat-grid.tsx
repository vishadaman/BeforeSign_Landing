import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { PROBLEM_STATS } from "@/lib/constants/problem";
import { scaleIn } from "@/lib/motion";

export function StatGrid() {
  return (
    <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PROBLEM_STATS.map((stat) => (
        <RevealItem key={stat.label} variants={scaleIn} className="rounded-2xl border border-border bg-paper p-7">
          <div className="text-3xl font-semibold tracking-[-0.02em] text-ink">
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              decimals={stat.decimals}
            />
          </div>
          <p className="mt-3 text-sm font-medium text-ink">{stat.label}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            {stat.description}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
