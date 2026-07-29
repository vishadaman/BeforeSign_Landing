"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const RISK_FEED_ITEMS = [
  { label: "Auto-renewal clause", level: "high" as const },
  { label: "Liability cap", level: "high" as const },
  { label: "Payment terms", level: "medium" as const },
];

const RISK_DOT: Record<"high" | "medium", string> = {
  high: "bg-risk-high",
  medium: "bg-risk-medium",
};

export function RiskFeedVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = React.useState(prefersReducedMotion ? RISK_FEED_ITEMS.length : 0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setCount((c) => (c >= RISK_FEED_ITEMS.length ? 0 : c + 1));
    }, 950);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div className="flex flex-col gap-2">
      {RISK_FEED_ITEMS.map((item, index) => {
        const visible = index < count;
        return (
          <motion.div
            key={item.label}
            initial={false}
            animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2"
          >
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", RISK_DOT[item.level])} />
            <span className="text-xs font-medium text-ink-secondary">{item.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ChatVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = React.useState(prefersReducedMotion ? 3 : 0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 1300);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div className="flex flex-col gap-2">
      <AnimatePresence>
        {step >= 1 ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-ink px-3 py-2 text-xs text-paper"
          >
            Can I terminate early?
          </motion.div>
        ) : null}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {step === 2 ? (
          <motion.div
            key="typing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex w-fit items-center gap-1 rounded-xl rounded-tl-sm bg-surface px-3 py-2.5"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-ink-tertiary"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.div>
        ) : null}
        {step === 3 ? (
          <motion.div
            key="answer"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-[90%] rounded-xl rounded-tl-sm bg-surface px-3 py-2 text-xs leading-relaxed text-ink-secondary"
          >
            Yes — with 30 days notice, no penalty. See Section 8.2.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function RedlineVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = React.useState(!!prefersReducedMotion);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => setRevealed((r) => !r), 2200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-surface px-3.5 py-3 text-xs leading-relaxed">
      <p className="text-ink-tertiary line-through decoration-risk-high/60">
        liability shall not exceed <span className="text-risk-high">one (1) month&apos;s</span> fees
      </p>
      <AnimatePresence mode="wait">
        <motion.p
          key={revealed ? "after" : "before"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="font-medium text-ink"
        >
          liability shall not exceed{" "}
          <span className="rounded bg-risk-low-bg px-1 text-risk-low">twelve (12) months&apos;</span> fees
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const CHECKLIST_ITEMS = ["GDPR", "CCPA", "Industry regulation"];

export function ChecklistVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = React.useState(prefersReducedMotion ? CHECKLIST_ITEMS.length : 0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setCount((c) => (c >= CHECKLIST_ITEMS.length ? 0 : c + 1));
    }, 850);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div className="flex flex-col gap-2">
      {CHECKLIST_ITEMS.map((label, index) => {
        const checked = index < count;
        return (
          <div key={label} className="flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2">
            <span
              className={cn(
                "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                checked ? "border-risk-low bg-risk-low text-paper" : "border-border-strong text-transparent",
              )}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <span className="text-xs font-medium text-ink-secondary">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
