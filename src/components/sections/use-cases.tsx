"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { USE_CASES } from "@/lib/constants/use-cases";
import { cn } from "@/lib/utils";

export function UseCases() {
  const [activeId, setActiveId] = React.useState(USE_CASES[0]!.id);
  const active = USE_CASES.find((u) => u.id === activeId) ?? USE_CASES[0]!;

  return (
    <Section>
      <Container className="flex flex-col gap-14">
        <SectionHeader
          eyebrow="Use cases"
          title="Built for every contract you'll face."
          description="Different agreements hide risk in different places. BeforeSign knows what to look for in each."
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {USE_CASES.map((useCase) => {
              const isActive = useCase.id === activeId;
              return (
                <button
                  key={useCase.id}
                  type="button"
                  onClick={() => setActiveId(useCase.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] focus-visible:outline-none",
                    isActive
                      ? "border-accent bg-accent-subtle shadow-sm"
                      : "border-border bg-paper hover:border-border-strong hover:-translate-y-0.5",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-[var(--duration-base)]",
                      isActive ? "bg-accent text-accent-foreground" : "bg-surface text-ink-secondary",
                    )}
                  >
                    <useCase.icon className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <span className={cn("text-sm font-semibold", isActive ? "text-ink" : "text-ink-secondary")}>
                    {useCase.label}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-7 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-subtle text-accent">
                  <active.icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="text-lg font-semibold text-ink">{active.label} agreements</h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">{active.description}</p>
              <div className="flex flex-col gap-3">
                <span className="text-2xs font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
                  What BeforeSign checks for
                </span>
                <ul className="flex flex-col gap-2.5">
                  {active.checks.map((check) => (
                    <li key={check} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
                      {check}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
