import type { Transition, Variants } from "framer-motion";

/**
 * Motion tokens — the JS-side mirror of the CSS custom properties defined in
 * globals.css. Keep both in sync; never hardcode raw ms/easing in components.
 */
export const duration = {
  instant: 0.12,
  fast: 0.18,
  base: 0.24,
  slow: 0.32,
  slower: 0.56,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
  outSoft: [0.22, 1, 0.36, 1],
} as const;

export const springs = {
  gentle: { type: "spring", stiffness: 260, damping: 28, mass: 0.7 },
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.6 },
  magnetic: { type: "spring", stiffness: 180, damping: 14, mass: 0.4 },
} as const satisfies Record<string, Transition>;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

export const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 16 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: duration.slower, ease: ease.outSoft },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const viewportOnce = { once: true, margin: "-80px 0px -80px 0px" } as const;
