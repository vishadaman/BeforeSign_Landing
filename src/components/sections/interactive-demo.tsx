"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointerClick, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { DEMO_DOCUMENT, DEMO_DOC_OVERALL_SCORE } from "@/lib/constants/demo-document";
import { RISK_META } from "@/lib/risk-styles";
import { cn } from "@/lib/utils";

const ALL_CLAUSES = DEMO_DOCUMENT.flatMap((s) => s.clauses);

export function InteractiveDemo() {
  const [selectedId, setSelectedId] = React.useState(ALL_CLAUSES[3]!.id);
  const selected = ALL_CLAUSES.find((c) => c.id === selectedId) ?? ALL_CLAUSES[0]!;
  const meta = RISK_META[selected.risk];

  const counts = {
    high: ALL_CLAUSES.filter((c) => c.risk === "high").length,
    medium: ALL_CLAUSES.filter((c) => c.risk === "medium").length,
    low: ALL_CLAUSES.filter((c) => c.risk === "low").length,
  };

  return (
    <Section surface="surface">
      <Container className="flex flex-col gap-16">
        <SectionHeader
          eyebrow="Try it yourself"
          title="Hover any clause. Watch the AI think."
          description="This is a real excerpt from a vendor services agreement. Explore it the way BeforeSign lets you explore your own contracts."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex max-h-[560px] flex-col gap-6 overflow-y-auto rounded-2xl border border-border bg-paper p-8 [scrollbar-width:thin]">
            <div className="flex items-center gap-2 self-start rounded-full bg-surface px-3.5 py-1.5 text-2xs font-medium text-ink-tertiary">
              <MousePointerClick className="h-3.5 w-3.5" strokeWidth={1.8} />
              Hover or tap a highlighted clause
            </div>

            {DEMO_DOCUMENT.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
                  {section.heading}
                </h3>
                <div className="flex flex-col gap-3">
                  {section.clauses.map((clause) => {
                    const clauseMeta = RISK_META[clause.risk];
                    const isSelected = clause.id === selectedId;
                    return (
                      <p
                        key={clause.id}
                        role="button"
                        tabIndex={0}
                        onMouseEnter={() => setSelectedId(clause.id)}
                        onFocus={() => setSelectedId(clause.id)}
                        onClick={() => setSelectedId(clause.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") setSelectedId(clause.id);
                        }}
                        className={cn(
                          "cursor-pointer rounded-lg border p-4 text-sm leading-relaxed transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] focus-visible:outline-none",
                          isSelected
                            ? cn(clauseMeta.bg, clauseMeta.ring, "ring-1 border-transparent text-ink")
                            : "border-transparent text-ink-secondary hover:bg-surface",
                        )}
                      >
                        {clause.text}
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-border bg-paper p-6">
              <div className="flex items-center gap-4">
                <ScoreRing
                  value={DEMO_DOC_OVERALL_SCORE}
                  size={64}
                  strokeWidth={5}
                  label={<AnimatedCounter value={DEMO_DOC_OVERALL_SCORE} />}
                />
                <div>
                  <p className="text-2xs font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
                    Document score
                  </p>
                  <p className="text-sm font-semibold text-ink">Moderate risk</p>
                </div>
              </div>

              <div className="mt-6 flex h-2 overflow-hidden rounded-full bg-surface" aria-hidden>
                <div
                  className="bg-risk-high"
                  style={{ width: `${(counts.high / ALL_CLAUSES.length) * 100}%` }}
                />
                <div
                  className="bg-risk-medium"
                  style={{ width: `${(counts.medium / ALL_CLAUSES.length) * 100}%` }}
                />
                <div
                  className="bg-risk-low"
                  style={{ width: `${(counts.low / ALL_CLAUSES.length) * 100}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-2xs text-ink-tertiary">
                <span>{counts.high} high</span>
                <span>{counts.medium} medium</span>
                <span>{counts.low} low</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 rounded-2xl border border-border bg-paper p-6">
              <div className="flex items-center gap-2 text-ink-tertiary">
                <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                  AI explanation
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-3"
                >
                  <Badge variant={meta.badgeVariant} size="sm" className="w-fit">
                    {meta.label}
                  </Badge>
                  <p className="text-sm font-semibold text-ink">{selected.label}</p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {selected.explanation}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
