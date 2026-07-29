import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  initials: string;
  hue?: number;
}

/**
 * Placeholder avatar rendered as initials on a soft tinted background —
 * avoids cheesy stock headshots while still feeling human.
 */
export function Avatar({ initials, hue = 220, className, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-ink",
        className,
      )}
      style={{
        background: `hsl(${hue} 40% 94%)`,
        color: `hsl(${hue} 35% 32%)`,
      }}
      aria-hidden
      {...props}
    >
      {initials}
    </div>
  );
}
