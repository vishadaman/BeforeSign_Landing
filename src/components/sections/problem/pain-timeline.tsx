"use client";

import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";
import { PAIN_TIMELINE } from "@/lib/constants/problem";

export function PainTimeline() {
  return (
    <div className="relative mt-4">
      <div
        aria-hidden
        className="absolute left-[15px] top-3 bottom-3 w-px bg-border-strong md:left-0 md:right-0 md:top-3 md:h-px md:w-auto md:bottom-auto"
      />
      <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">
        {PAIN_TIMELINE.map((step, index) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
            className="relative flex gap-4 pl-0 md:flex-col md:gap-4 md:pl-0"
          >
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong bg-paper text-xs font-semibold text-ink-secondary">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1 pt-0.5 md:pt-2">
              <p className="text-sm font-semibold text-ink">{step.title}</p>
              <p className="text-sm leading-relaxed text-ink-secondary">{step.description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
