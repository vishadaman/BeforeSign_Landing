export type ThemeMode = "light" | "dark" | "system";

const ORDER: ThemeMode[] = ["light", "dark", "system"];

export function cycleTheme(current: ThemeMode): ThemeMode {
  const index = ORDER.indexOf(current);
  return ORDER[(index + 1) % ORDER.length]!;
}
