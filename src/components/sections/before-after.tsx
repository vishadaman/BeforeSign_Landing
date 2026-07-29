"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, CircleHelp, Clock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { DEMO_SCORE } from "@/lib/constants/contract-demo";
import { cn } from "@/lib/utils";

const JARGON_LINES = [
  "WHEREAS the party of the first part, hereinafter referred to as",
  "the \"Client\", and the party of the second part, hereinafter",
  "referred to as the \"Provider\", do hereby mutually covenant and",
  "agree as follows, notwithstanding any prior representations...",
  "The Provider's aggregate liability, in the aggregate, shall in",
  "no event exceed amounts theretofore paid within the preceding",
  "billing cycle, save and except as otherwise provided herein...",
];

function WithoutPanel() {
  return (
    <div className="flex h-full flex-col gap-5 bg-surface p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <Badge variant="neutral" size="sm">
          <Clock className="h-3 w-3" strokeWidth={2} />
          ~3 hours reading
        </Badge>
        <CircleHelp className="h-5 w-5 text-ink-tertiary" strokeWidth={1.6} />
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-hidden">
        {JARGON_LINES.map((line, i) => (
          <p
            key={i}
            className="text-xs leading-relaxed text-ink-tertiary/80 sm:text-sm"
            style={{ opacity: 1 - i * 0.06 }}
          >
            {line}
          </p>
        ))}
      </div>
      <Badge variant="neutral" size="md" className="w-fit">
        Status: uncertain
      </Badge>
    </div>
  );
}

function WithPanel() {
  return (
    <div className="flex h-full flex-col gap-5 bg-paper p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <Badge variant="accent" size="sm">
          <Clock className="h-3 w-3" strokeWidth={2} />
          ~6 minutes reading
        </Badge>
        <ShieldCheck className="h-5 w-5 text-accent" strokeWidth={1.7} />
      </div>

      <div className="flex items-center gap-4 rounded-xl bg-surface p-4">
        <ScoreRing value={DEMO_SCORE} size={48} strokeWidth={5} label={<span>{DEMO_SCORE}</span>} />
        <div className="flex flex-col gap-0.5">
          <span className="text-2xs font-medium uppercase tracking-[0.08em] text-ink-tertiary">
            Confidence score
          </span>
          <span className="text-sm font-semibold text-ink">Needs negotiation</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        <span className="text-2xs font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
          Flagged for you
        </span>
        <div className="flex items-center gap-2.5 rounded-lg bg-risk-high-bg p-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-risk-high" />
          <span className="text-xs font-medium text-ink">Auto-renewal trap — Section 4</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg bg-risk-medium-bg p-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-risk-medium" />
          <span className="text-xs font-medium text-ink">Tight payment window — Section 7</span>
        </div>
      </div>

      <Badge variant="low" size="md" className="w-fit">
        Status: know before you sign
      </Badge>
    </div>
  );
}

export function BeforeAfter() {
  const [percent, setPercent] = React.useState(50);

  return (
    <Section surface="surface">
      <Container className="flex flex-col gap-14">
        <SectionHeader
          eyebrow="Before vs after"
          title="The same contract. Two very different experiences."
          description="Drag the divider to see what changes when an AI actually reads the fine print for you."
        />

        <div className="relative mx-auto w-full max-w-3xl select-none">
          <div className="relative h-[440px] overflow-hidden rounded-2xl border border-border shadow-md sm:h-[400px]">
            <div className="absolute inset-0">
              <WithoutPanel />
            </div>
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <WithPanel />
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 z-10 w-px bg-paper/80"
              style={{ left: `${percent}%` }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-paper text-ink shadow-md"
              style={{ left: `${percent}%` }}
            >
              <ArrowLeftRight className="h-4 w-4" strokeWidth={1.8} />
            </motion.div>

            <input
              type="range"
              min={0}
              max={100}
              value={percent}
              onChange={(event) => setPercent(Number(event.target.value))}
              aria-label="Drag to compare reading a contract without and with BeforeSign"
              className={cn(
                "absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent",
                "[&::-webkit-slider-runnable-track]:h-full [&::-webkit-slider-runnable-track]:bg-transparent",
                "[&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent",
                "[&::-moz-range-track]:h-full [&::-moz-range-track]:bg-transparent",
                "[&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-10 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent",
              )}
            />
          </div>

          <div className="mt-4 flex items-center justify-between px-1 text-xs font-medium text-ink-tertiary">
            <span>Without BeforeSign</span>
            <span>With BeforeSign</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
