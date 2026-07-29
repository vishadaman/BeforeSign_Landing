"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { SolutionVisualPanel } from "@/components/sections/solution-visual";
import { SOLUTION_STEPS } from "@/lib/constants/solution";
import { cn } from "@/lib/utils";

const CYCLE_MS = 5200;

export function Solution() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const id = setInterval(() => {
      setActiveIndex((current) => (current + 1) % SOLUTION_STEPS.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
    // Re-running on activeIndex ensures every step (auto or manual) gets a full dwell time.
  }, [prefersReducedMotion, paused, activeIndex]);

  return (
    <Section id="how-it-works">
      <Container className="flex flex-col gap-16">
        <SectionHeader
          eyebrow="How it works"
          title="From confusing PDF to clear decision — in under a minute."
          description="Five steps stand between you and a contract you actually understand. Select a step to see it in action."
        />

        <div
          className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol className="flex flex-col gap-1.5">
            {SOLUTION_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "group relative flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors duration-[var(--duration-base)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      isActive
                        ? "border-border-strong bg-surface"
                        : "border-transparent hover:bg-surface/60",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-[var(--duration-base)]",
                        isActive
                          ? "border-accent bg-accent-subtle text-accent"
                          : "border-border-strong bg-paper text-ink-tertiary group-hover:text-ink",
                      )}
                    >
                      <step.icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                    </span>

                    <div className="flex flex-1 flex-col gap-1.5 pt-0.5">
                      <p
                        className={cn(
                          "text-sm font-semibold transition-colors duration-[var(--duration-base)]",
                          isActive ? "text-ink" : "text-ink-secondary",
                        )}
                      >
                        {index + 1}. {step.title}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {step.description}
                      </p>

                      <span className="relative mt-2 h-[3px] w-full origin-left overflow-hidden rounded-full bg-border">
                        {isActive ? (
                          <span
                            key={activeIndex}
                            aria-hidden
                            className="absolute inset-y-0 left-0 origin-left scale-x-0 rounded-full bg-accent"
                            style={
                              prefersReducedMotion
                                ? { transform: "scaleX(1)" }
                                : {
                                    animationName: "step-fill",
                                    animationDuration: `${CYCLE_MS}ms`,
                                    animationTimingFunction: "linear",
                                    animationFillMode: "forwards",
                                    animationPlayState: paused ? "paused" : "running",
                                  }
                            }
                          />
                        ) : null}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <SolutionVisualPanel activeIndex={activeIndex} />
        </div>
      </Container>
    </Section>
  );
}
