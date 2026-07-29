"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

export const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  {
    variants: {
      variant: {
        primary: "bg-ink text-paper hover:bg-accent active:bg-accent-active",
        accent:
          "bg-accent text-accent-foreground hover:bg-accent-hover active:bg-accent-active",
        secondary:
          "bg-surface text-ink border border-border-strong hover:border-ink hover:bg-white",
        ghost: "text-ink hover:bg-surface",
        link: "text-ink underline-offset-4 hover:text-accent p-0 h-auto rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  magnetic?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, magnetic = false, children, ...props },
    forwardedRef,
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic({
      disabled: !magnetic || !!prefersReducedMotion,
    });

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        ref.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef, ref],
    );

    const Comp = asChild ? Slot : "button";

    const handleRipple = React.useCallback((event: React.PointerEvent<HTMLElement>) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--ripple-x", `${event.clientX - rect.left}px`);
      target.style.setProperty("--ripple-y", `${event.clientY - rect.top}px`);
      target.classList.remove("is-rippling");
      // Force reflow so the animation can restart on rapid re-clicks.
      void target.offsetWidth;
      target.classList.add("is-rippling");
    }, []);

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size }), "btn-ripple", className)}
          onPointerDown={handleRipple}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <motion.button
        ref={setRefs}
        style={magnetic ? { x, y } : undefined}
        onMouseMove={magnetic ? onMouseMove : undefined}
        onMouseLeave={magnetic ? onMouseLeave : undefined}
        onPointerDown={handleRipple}
        whileTap={{ scale: 0.97 }}
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={cn(buttonVariants({ variant, size }), "btn-ripple", className)}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  },
);
Button.displayName = "Button";

export { Button };
