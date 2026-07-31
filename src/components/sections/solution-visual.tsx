"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, FileText, PenLine, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { AnimatedCounter } from "@/components/motion/animated-counter";

const CARD_TRANSITION = { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const };

function VisualFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-paper shadow-md">
      <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <span className="text-2xs font-medium uppercase tracking-[0.08em] text-ink-tertiary">
          {label}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-7">{children}</div>
    </div>
  );
}

function UploadVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [uploaded, setUploaded] = React.useState(!!prefersReducedMotion);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const timeout = setTimeout(() => setUploaded(true), 200);
    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  return (
    <VisualFrame label="Upload">
      <div className="flex flex-col items-center gap-6 text-center">
        <motion.div
          initial={{ y: prefersReducedMotion ? 0 : -24, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.05 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface text-accent"
        >
          <FileText className="h-7 w-7" strokeWidth={1.6} />
        </motion.div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-ink">VendorAgreement_2026.pdf</p>
          <p className="text-xs text-ink-tertiary">1.4 MB · dropped in</p>
        </div>
        <div className="h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-border">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: "0%" }}
            animate={{ width: uploaded ? "100%" : "0%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <AnimatePresence>
          {uploaded ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 1.2, duration: 0.3 }}
              className="flex items-center gap-1.5 text-xs font-medium text-risk-low"
            >
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.8} />
              Ready to analyze
            </motion.div>
          ) : (
            <div className="h-[18px]" />
          )}
        </AnimatePresence>
      </div>
    </VisualFrame>
  );
}

function AnalyzeVisual() {
  const prefersReducedMotion = useReducedMotion();
  const totalClauses = 38;
  const lineWidths = [92, 78, 88, 64, 82, 55];

  return (
    <VisualFrame label="Analyze">
      <div className="flex flex-col gap-5">
        <div className="relative flex flex-col gap-2.5 overflow-hidden rounded-xl border border-border bg-surface p-5">
          {lineWidths.map((width, index) => (
            <span
              key={index}
              className="h-2 rounded-full bg-border-strong"
              style={{ width: `${width}%` }}
            />
          ))}
          {!prefersReducedMotion ? (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-accent/0 via-accent/15 to-accent/0"
              initial={{ top: "-20%" }}
              animate={{ top: ["-20%", "110%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          ) : null}
        </div>
        <div className="flex items-center justify-between rounded-xl bg-accent-subtle px-4 py-3">
          <span className="flex items-center gap-2 text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            Cross-referencing clauses
          </span>
          <span className="text-xs font-semibold text-accent">
            <AnimatedCounter value={totalClauses} duration={1.4} /> / {totalClauses}
          </span>
        </div>
      </div>
    </VisualFrame>
  );
}

function UnderstandVisual() {
  return (
    <VisualFrame label="Understand">
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <span className="text-2xs font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
            Legal language
          </span>
          <p className="mt-2 text-xs leading-relaxed text-ink-tertiary">
            &ldquo;Notwithstanding any provision herein to the contrary, Vendor&apos;s
            cumulative liability shall in no event exceed the aggregate fees paid by
            Client in the twelve (12) months preceding such claim.&rdquo;
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-2 rounded-xl bg-accent-subtle p-4"
        >
          <Badge variant="medium" size="sm" className="w-fit">
            Medium risk
          </Badge>
          <p className="text-sm leading-relaxed text-ink">
            If something goes wrong, they only owe back what you paid them in the
            last 12 months — no matter how bad the damage.
          </p>
        </motion.div>
      </div>
    </VisualFrame>
  );
}

function NegotiateVisual() {
  return (
    <VisualFrame label="Negotiate">
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-border p-4">
          <span className="text-2xs font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
            Original clause
          </span>
          <p className="mt-2 text-xs leading-relaxed text-ink-tertiary line-through decoration-risk-high/50">
            Client shall provide thirty (30) days&apos; advance written notice prior
            to termination for convenience.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start gap-2.5 rounded-xl bg-accent-subtle p-4"
        >
          <PenLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} />
          <p className="text-sm leading-relaxed text-ink">
            Suggested: reduce the notice period to{" "}
            <span className="font-semibold">15 days</span> to preserve flexibility
            if the vendor underperforms.
          </p>
        </motion.div>
        <div className="flex items-center gap-2 text-xs font-medium text-ink-secondary">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-2xs font-semibold text-paper">
            <AnimatedCounter value={4} duration={0.8} />
          </span>
          leverage points found
        </div>
      </div>
    </VisualFrame>
  );
}

const SIGN_CHECKLIST = [
  "12 clauses reviewed",
  "2 risks flagged and explained",
  "1 negotiation point suggested",
];

function SignVisual() {
  return (
    <VisualFrame label="Sign confidently">
      <div className="flex items-center gap-6">
        <ScoreRing
          value={94}
          size={72}
          strokeWidth={6}
          label={<AnimatedCounter value={94} />}
        />
        <div className="flex flex-1 flex-col gap-2.5">
          {SIGN_CHECKLIST.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.15 + index * 0.15,
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-2 text-sm text-ink-secondary"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-risk-low" strokeWidth={1.8} />
              {item}
            </motion.div>
          ))}
          <Badge variant="low" size="sm" className="mt-1 w-fit">
            Ready to sign
          </Badge>
        </div>
      </div>
    </VisualFrame>
  );
}

const VISUALS = [UploadVisual, AnalyzeVisual, UnderstandVisual, NegotiateVisual, SignVisual];

export function SolutionVisualPanel({ activeIndex }: { activeIndex: number }) {
  const ActiveVisual = VISUALS[activeIndex] ?? VISUALS[0];

  return (
    <div className="relative min-h-[320px] h-full self-stretch">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={CARD_TRANSITION}
          className="absolute inset-0"
        >
          <ActiveVisual />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
