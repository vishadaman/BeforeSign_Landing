"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { ScoreRing } from "@/components/ui/score-ring";
import { useTilt } from "@/hooks/use-tilt";
import { DEMO_SCORE } from "@/lib/constants/contract-demo";

const HIGHLIGHTS = [
  "Every clause explained in plain English",
  "Risk detection across financial and legal terms",
  "Negotiation suggestions ranked by leverage",
];

/**
 * The branded panel on the sign-in screen — not a testimonial (we don't
 * fabricate customer quotes), just a live glimpse of the product with a
 * subtle 3D tilt for interactivity.
 */
export function FloatingPreviewCard() {
  const prefersReducedMotion = useReducedMotion();
  const { ref, rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt({
    disabled: !!prefersReducedMotion,
    max: 5,
  });

  return (
    <div className="relative flex max-w-sm flex-col gap-8 px-10">
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent">
          <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
          Contract intelligence
        </span>
        <h2 className="text-balance text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
          Every contract, understood in minutes.
        </h2>
      </div>

      <motion.div
        ref={ref as React.RefObject<HTMLDivElement>}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="rounded-2xl border border-border bg-paper p-6 shadow-lg [perspective:1000px]"
      >
        <div className="flex items-center gap-4 rounded-xl bg-surface p-4">
          <ScoreRing value={DEMO_SCORE} size={48} strokeWidth={5} label={<span>{DEMO_SCORE}</span>} />
          <div className="flex flex-col gap-0.5">
            <span className="text-2xs font-medium uppercase tracking-[0.08em] text-ink-tertiary">
              Confidence score
            </span>
            <span className="text-sm font-semibold text-ink">Needs negotiation</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          {HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              <span className="text-xs leading-relaxed text-ink-secondary">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center gap-2 text-xs text-ink-tertiary">
        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.7} />
        Your documents are encrypted and never used to train models.
      </div>
    </div>
  );
}
