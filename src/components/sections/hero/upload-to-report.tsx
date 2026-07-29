"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  FileText,
  ScanLine,
  ShieldAlert,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { useParallax } from "@/hooks/use-parallax";
import {
  DEMO_CLAUSES,
  DEMO_DOCUMENT_NAME,
  DEMO_SCORE,
} from "@/lib/constants/contract-demo";
import { RISK_META } from "@/lib/risk-styles";
import { cn } from "@/lib/utils";

type Phase = "upload" | "processing" | "report";

const PHASE_DURATIONS_MS: Record<Phase, number> = {
  upload: 1900,
  processing: 2600,
  report: 3600,
};

const PHASES: Phase[] = ["upload", "processing", "report"];
const HIGH_RISK_CLAUSES = DEMO_CLAUSES.filter((c) => c.risk !== "low").slice(0, 2);

function useCyclingPhase(disabled: boolean) {
  // Always start from the same deterministic phase on both server and
  // client to avoid a hydration mismatch — `disabled` comes from a
  // client-only media query and can legitimately differ on first render.
  const [phase, setPhase] = React.useState<Phase>("upload");

  React.useEffect(() => {
    if (disabled) return;
    const timeout = setTimeout(() => {
      setPhase((current) => {
        const idx = PHASES.indexOf(current);
        return PHASES[(idx + 1) % PHASES.length]!;
      });
    }, PHASE_DURATIONS_MS[phase]);
    return () => clearTimeout(timeout);
  }, [phase, disabled]);

  // Computed at render time (not via an effect setState) so reduced-motion
  // users land directly on the finished report with no extra render pass.
  return disabled ? "report" : phase;
}

export function UploadToReportVisual() {
  const prefersReducedMotion = useReducedMotion();
  const phase = useCyclingPhase(!!prefersReducedMotion);
  const {
    ref: parallaxRef,
    x: parallaxX,
    y: parallaxY,
    onPointerMove,
    onPointerLeave,
  } = useParallax({ disabled: !!prefersReducedMotion, stiffness: 80 });

  const badgeAX = useTransform(parallaxX, (v) => v * 10);
  const badgeAY = useTransform(parallaxY, (v) => v * 10);
  const badgeBX = useTransform(parallaxX, (v) => v * -14);
  const badgeBY = useTransform(parallaxY, (v) => v * -14);
  const cardX = useTransform(parallaxX, (v) => v * 4);
  const cardY = useTransform(parallaxY, (v) => v * 4);
  const cardRotate = useMotionTemplate`${useTransform(parallaxX, (v) => v * 1.2)}deg`;

  return (
    <div
      ref={parallaxRef as React.RefObject<HTMLDivElement>}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative"
    >
      {/* Floating chip: phase-aware status */}
      <motion.div
        aria-hidden
        style={{ x: badgeAX, y: badgeAY }}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="absolute -left-4 -top-5 z-20 hidden items-center gap-2 rounded-full border border-border bg-paper px-4 py-2.5 shadow-md sm:flex"
      >
        <AnimatePresence mode="wait">
          {phase === "report" ? (
            <motion.span
              key="risk"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <ShieldAlert className="h-4 w-4 text-risk-high" strokeWidth={2} />
              <span className="text-xs font-medium text-ink">
                <AnimatedCounter value={HIGH_RISK_CLAUSES.length} /> critical risks found
              </span>
            </motion.span>
          ) : (
            <motion.span
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <ScanLine className="h-4 w-4 text-accent" strokeWidth={2} />
              <span className="text-xs font-medium text-ink">Reading every clause</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Floating chip: AI status */}
      <motion.div
        aria-hidden
        style={{ x: badgeBX, y: badgeBY }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="absolute -bottom-5 -right-4 z-20 hidden items-center gap-2 rounded-full border border-border bg-ink px-4 py-2.5 shadow-md sm:flex"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-xs font-medium text-paper">
          {phase === "report" ? "Analysis complete" : "AI reviewing live"}
        </span>
      </motion.div>

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: cardX, y: cardY, rotate: cardRotate }
        }
        className="overflow-hidden rounded-2xl border border-border bg-paper shadow-lg [transform-style:preserve-3d]"
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
              <FileText className="h-3.5 w-3.5" strokeWidth={1.8} />
              {DEMO_DOCUMENT_NAME}
            </div>
          </div>
          <Badge variant={phase === "report" ? "low" : "accent"} size="sm">
            <Sparkles className="h-3 w-3" strokeWidth={2} />
            {phase === "upload" && "Uploading"}
            {phase === "processing" && "Analyzing"}
            {phase === "report" && "Ready"}
          </Badge>
        </div>

        <div className="relative h-[340px] sm:h-[300px]">
          <AnimatePresence mode="wait">
            {phase === "upload" ? <UploadStage key="upload" /> : null}
            {phase === "processing" ? <ProcessingStage key="processing" /> : null}
            {phase === "report" ? <ReportStage key="report" /> : null}
          </AnimatePresence>
        </div>

        {/* Phase progress dots */}
        <div className="flex items-center gap-1.5 border-t border-border px-6 py-4" aria-hidden>
          {PHASES.map((p) => (
            <span
              key={p}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors duration-[var(--duration-slow)]",
                p === phase ? "bg-accent" : "bg-border-strong",
              )}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function StageShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center"
    >
      {children}
    </motion.div>
  );
}

function UploadStage() {
  return (
    <StageShell>
      <motion.div
        initial={{ y: 18, scale: 0.94, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed border-border-strong bg-surface text-accent"
      >
        <UploadCloud className="h-8 w-8" strokeWidth={1.6} />
      </motion.div>
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-semibold text-ink">Uploading {DEMO_DOCUMENT_NAME}</p>
        <p className="text-xs text-ink-tertiary">PDF · 6 pages · encrypted in transit</p>
      </div>
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-surface">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ originX: 0 }}
          className="h-full w-full rounded-full bg-accent"
        />
      </div>
    </StageShell>
  );
}

function ProcessingStage() {
  const [step, setStep] = React.useState(0);
  const labels = ["Extracting text (OCR)", "Cross-referencing clauses", "Scoring risk by severity"];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % labels.length);
    }, 780);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <StageShell>
      <div className="relative flex h-20 w-16 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface">
        <FileText className="h-7 w-7 text-ink-tertiary" strokeWidth={1.5} />
        <motion.div
          aria-hidden
          initial={{ y: "-100%" }}
          animate={{ y: "220%" }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium text-ink"
            >
              {labels[step]}
            </motion.p>
          </AnimatePresence>
        </div>
        <p className="text-xs text-ink-tertiary">Analyzing {DEMO_CLAUSES.length} clauses across 6 pages</p>
      </div>
    </StageShell>
  );
}

function ReportStage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex flex-col gap-5 p-6"
    >
      <div className="flex items-center gap-4 rounded-xl bg-surface p-4">
        <ScoreRing
          value={DEMO_SCORE}
          size={52}
          strokeWidth={5}
          label={<AnimatedCounter value={DEMO_SCORE} />}
        />
        <div className="flex flex-col gap-0.5 text-left">
          <span className="text-2xs font-medium uppercase tracking-[0.08em] text-ink-tertiary">
            Confidence score
          </span>
          <span className="text-sm font-semibold text-ink">Needs negotiation</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden">
        <span className="text-2xs font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
          Flagged clauses
        </span>
        {HIGH_RISK_CLAUSES.map((clause, i) => {
          const meta = RISK_META[clause.risk];
          return (
            <motion.div
              key={clause.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={cn("flex items-center gap-2.5 rounded-lg p-2.5 text-left", meta.bg)}
            >
              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", meta.dot)} />
              <span className="truncate text-xs font-medium text-ink">{clause.label}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
