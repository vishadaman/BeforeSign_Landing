"use client";

import { FileWarning, Sparkles } from "lucide-react";
import { JARGON_EXAMPLE } from "@/lib/constants/problem";

export function JargonComparison() {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border md:grid-cols-2">
      <div className="flex flex-col gap-4 bg-surface p-8">
        <div className="flex items-center gap-2 text-ink-tertiary">
          <FileWarning className="h-4 w-4" strokeWidth={1.8} />
          <span className="text-xs font-semibold uppercase tracking-[0.1em]">
            What the contract says
          </span>
        </div>
        <p className="group cursor-default text-lg leading-relaxed tracking-tight text-ink-secondary blur-[3px] transition-[filter] duration-[var(--duration-slow)] ease-[var(--ease-out)] hover:blur-none">
          {JARGON_EXAMPLE.legalese}
        </p>
        <span className="mt-auto text-2xs text-ink-tertiary">
          Hover to attempt reading it yourself.
        </span>
      </div>

      <div className="flex flex-col gap-4 bg-paper p-8">
        <div className="flex items-center gap-2 text-accent">
          <Sparkles className="h-4 w-4" strokeWidth={1.8} />
          <span className="text-xs font-semibold uppercase tracking-[0.1em]">
            What BeforeSign tells you
          </span>
        </div>
        <p className="text-lg leading-relaxed tracking-tight text-ink">
          {JARGON_EXAMPLE.plain}
        </p>
        <span className="mt-auto text-2xs text-ink-tertiary">
          Instant. No blurring, no legal degree required.
        </span>
      </div>
    </div>
  );
}
