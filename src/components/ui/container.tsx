import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  narrow?: boolean;
}

/**
 * Horizontal rhythm container. `narrow` clamps to the 1200px content-max
 * token instead of the 1280px container-max.
 */
export function Container({
  as: Comp = "div",
  narrow = false,
  className,
  ...props
}: ContainerProps) {
  return (
    <Comp
      className={cn(
        "mx-auto w-full px-6 md:px-10",
        narrow ? "max-w-[1200px]" : "max-w-[1280px]",
        className,
      )}
      {...props}
    />
  );
}
