import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full text-xs font-medium leading-none",
  {
    variants: {
      variant: {
        neutral: "bg-surface text-ink-secondary border border-border-strong",
        accent: "bg-accent-subtle text-accent",
        ink: "bg-ink text-paper",
        outline: "border border-border-strong text-ink-secondary",
        high: "bg-risk-high-bg text-risk-high",
        medium: "bg-risk-medium-bg text-risk-medium",
        low: "bg-risk-low-bg text-risk-low",
      },
      size: {
        sm: "px-2.5 py-1",
        md: "px-3 py-1.5",
      },
    },
    defaultVariants: { variant: "neutral", size: "sm" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
