import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "h-11 w-full rounded-full border border-border-strong bg-paper px-5 text-sm text-ink placeholder:text-ink-tertiary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] outline-none",
          "focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent-subtle",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
