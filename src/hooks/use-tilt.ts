"use client";

import { useRef } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

interface TiltOptions {
  disabled?: boolean;
  /** Max rotation in degrees. */
  max?: number;
}

interface TiltField {
  ref: React.RefObject<HTMLElement | null>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onPointerMove: (event: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
}

/**
 * Subtle 3D tilt-on-hover — rotates an element toward the cursor within a
 * small range. Meant for cards/panels, not whole sections. Disabled for
 * touch input and reduced-motion users.
 */
export function useTilt({ disabled = false, max = 6 }: TiltOptions = {}): TiltField {
  const ref = useRef<HTMLElement | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22, mass: 0.6 });

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (disabled || !ref.current || event.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(relX * max);
    rotateX.set(relY * -max);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return { ref, rotateX: springX, rotateY: springY, onPointerMove, onPointerLeave };
}
