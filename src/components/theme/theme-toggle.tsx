"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cycleTheme, type ThemeMode } from "@/lib/theme";
import { cn } from "@/lib/utils";

function isThemeMode(value: string | undefined): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

const ICONS = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

const LABELS: Record<ThemeMode, string> = {
  light: "Theme: light. Switch to dark.",
  dark: "Theme: dark. Switch to system.",
  system: "Theme: system. Switch to light.",
};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const mode: ThemeMode = isThemeMode(theme) ? theme : "system";
  const Icon = ICONS[mode];

  return (
    <button
      type="button"
      onClick={() => setTheme(cycleTheme(mode))}
      aria-label={mounted ? LABELS[mode] : "Toggle theme"}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-surface",
        className,
      )}
    >
      {mounted ? (
        <Icon className="h-5 w-5" aria-hidden />
      ) : (
        <span className="h-5 w-5" aria-hidden />
      )}
    </button>
  );
}
