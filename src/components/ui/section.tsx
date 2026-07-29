import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  surface?: "paper" | "surface";
}

export function Section({
  as: Comp = "section",
  surface = "paper",
  className,
  ...props
}: SectionProps) {
  return (
    <Comp
      className={cn(
        "relative py-24 md:py-32",
        surface === "surface" ? "bg-surface" : "bg-paper",
        className,
      )}
      {...props}
    />
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center"
          ? "items-center text-center mx-auto max-w-2xl"
          : "items-start text-left max-w-2xl",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent">
          <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-balance text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
