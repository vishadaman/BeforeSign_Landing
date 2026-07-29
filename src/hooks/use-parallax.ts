"use client";

import { useRef } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

interface ParallaxOptions {
  disabled?: boolean;
  /** Spring stiffness — lower feels heavier/more premium. */
  stiffness?: number;
  damping?: number;
}

interface ParallaxField {
  ref: React.RefObject<HTMLElement | null>;
  /** Normalized [-1, 1] on each axis, spring-smoothed. */
  x: MotionValue<number>;
  y: MotionValue<number>;
  onPointerMove: (event: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
}

/**
 * Tracks pointer position within a container and exposes spring-smoothed
 * motion values normalized to roughly [-1, 1] on each axis. Individual
 * layers multiply these by their own depth factor (e.g. `useTransform(x, v
 * => v * 12)`) to create a parallax effect — closer layers move more.
 *
 * Disabled automatically for touch input and when `disabled` (e.g. reduced
 * motion) is true.
 */
export function useParallax({
  disabled = false,
  stiffness = 100,
  damping = 20,
}: ParallaxOptions = {}): ParallaxField {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness, damping, mass: 0.5 });
  const springY = useSpring(y, { stiffness, damping, mass: 0.5 });

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (disabled || !ref.current || event.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * 2);
    y.set(relY * 2);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, x: springX, y: springY, onPointerMove, onPointerLeave };
}
