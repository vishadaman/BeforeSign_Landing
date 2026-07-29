"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Soft, faded grid — a texture, not a pattern. Fades to transparent at the
 * edges via mask-image so it never competes with content.
 */
export function BackgroundGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(60%_55%_at_50%_0%,black,transparent)]",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
  );
}

/**
 * A slow-rotating conic gradient, heavily blurred — reads as soft ambient
 * light rather than a discrete shape. Frozen for reduced-motion users.
 */
export function LightRays({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden",
        className,
      )}
    >
      <motion.div
        className="absolute left-1/2 top-[-18%] h-[640px] w-[960px] -translate-x-1/2 opacity-[0.35] blur-3xl"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, transparent 0deg, var(--color-accent-subtle) 80deg, transparent 160deg, transparent 220deg, var(--color-accent-subtle) 300deg, transparent 360deg)",
        }}
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 70, repeat: Infinity, ease: "linear" }
        }
      />
    </div>
  );
}
