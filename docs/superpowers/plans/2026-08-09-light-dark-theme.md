# Light / Dark / System Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire BeforeSign’s existing CSS tokens into a site-wide Light / Dark / System theme controlled by a cycling navbar icon.

**Architecture:** `next-themes` applies `class="dark"` on `<html>`. CSS variables in `:root` / `.dark` drive all surfaces. A small pure `cycleTheme()` helper powers the toggle; a client `ThemeProvider` wraps the app; `ThemeToggle` lives in the navbar only.

**Tech Stack:** Next.js App Router, React 19, Tailwind CSS v4, `next-themes`, `lucide-react`, Node built-in test runner (`node:test`) for the pure cycle helper.

## Global Constraints

- Control model: Light / Dark / System
- Toggle UI: icon button cycling `light` → `dark` → `system`
- Placement: navbar only (desktop left of Log in; also in mobile sheet)
- Provider config: `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `storageKey="beforesign-theme"`
- Token source: `src/app/globals.css` `:root` / `.dark`
- Do not invert intentionally always-dark bands (pipeline, final CTA)
- Do not add footer or `/signin`-specific theme chrome
- Spec: `docs/superpowers/specs/2026-08-09-light-dark-theme-design.md`

## File Structure

| File | Responsibility |
| --- | --- |
| `src/lib/theme.ts` | Pure `ThemeMode` type + `cycleTheme()` |
| `src/lib/theme.test.ts` | Node test for cycle order |
| `src/components/theme/theme-provider.tsx` | Client wrapper around `next-themes` |
| `src/components/theme/theme-toggle.tsx` | Mounted-safe cycling icon button |
| `src/app/layout.tsx` | Provider mount, `suppressHydrationWarning`, `themeColor` |
| `src/app/globals.css` | Finish dark semantic tokens + shadows |
| `src/components/layout/navbar.tsx` | Mount `ThemeToggle` desktop + mobile |
| `src/components/ui/button.tsx` | Replace light-only `hover:bg-white` with token |
| `package.json` / lockfile | Add `next-themes` |

---

### Task 1: Theme cycle helper + `next-themes`

**Files:**
- Create: `src/lib/theme.ts`
- Create: `src/lib/theme.test.ts`
- Modify: `package.json` (via `npm install next-themes`)

**Interfaces:**
- Consumes: nothing
- Produces:
  - `export type ThemeMode = "light" | "dark" | "system"`
  - `export function cycleTheme(current: ThemeMode): ThemeMode`
  - dependency: `next-themes`

- [ ] **Step 1: Write the failing test**

Create `src/lib/theme.test.ts`:

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { cycleTheme } from "./theme.ts";

test("cycleTheme advances light → dark → system → light", () => {
  assert.equal(cycleTheme("light"), "dark");
  assert.equal(cycleTheme("dark"), "system");
  assert.equal(cycleTheme("system"), "light");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --experimental-strip-types --test src/lib/theme.test.ts`

Expected: FAIL (module `./theme.ts` not found / cannot find package)

- [ ] **Step 3: Implement `cycleTheme`**

Create `src/lib/theme.ts`:

```ts
export type ThemeMode = "light" | "dark" | "system";

const ORDER: ThemeMode[] = ["light", "dark", "system"];

export function cycleTheme(current: ThemeMode): ThemeMode {
  const index = ORDER.indexOf(current);
  return ORDER[(index + 1) % ORDER.length]!;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --experimental-strip-types --test src/lib/theme.test.ts`

Expected: PASS (1 test)

If strip-types is unavailable on the local Node version, run instead:

```bash
npx tsx --test src/lib/theme.test.ts
```

(install `tsx` as a devDependency only if needed for the test run)

- [ ] **Step 5: Install `next-themes`**

Run: `npm install next-themes`

Expected: `next-themes` appears in `package.json` dependencies and lockfile updates.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/lib/theme.ts src/lib/theme.test.ts
git commit -m "$(cat <<'EOF'
Add theme cycle helper and next-themes dependency.

EOF
)"
```

---

### Task 2: Finish dark tokens + shared UI hardcode fix

**Files:**
- Modify: `src/app/globals.css` (`.dark` block ~lines 73–90; shadows under `.dark`)
- Modify: `src/components/ui/button.tsx` (secondary variant ~line 19)

**Interfaces:**
- Consumes: existing `:root` token names
- Produces: complete `.dark` risk/info/shadow tokens; secondary button uses `hover:bg-paper`

- [ ] **Step 1: Extend the `.dark` block in `globals.css`**

Replace the existing `.dark { ... }` block with:

```css
/* Dark mode tokens — activated via next-themes class on <html>. */
.dark {
  --color-ink: #f5f5f5;
  --color-ink-secondary: #b4b4b4;
  --color-ink-tertiary: #8a8a8a;
  --color-paper: #0a0a0b;
  --color-surface: #131316;
  --color-surface-raised: #1a1a1e;
  --color-border: #232328;
  --color-border-strong: #2c2c32;
  --color-accent: #4d74ff;
  --color-accent-hover: #6b8dff;
  --color-accent-active: #3559e0;
  --color-accent-subtle: #172041;
  --color-accent-foreground: #0a0a0b;

  --color-risk-high: #f0a090;
  --color-risk-high-bg: #3a1f1a;
  --color-risk-medium: #e0b86a;
  --color-risk-medium-bg: #3a2e14;
  --color-risk-low: #7dcea0;
  --color-risk-low-bg: #1a3326;
  --color-info: #6b8dff;
  --color-info-bg: #172041;

  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.35);
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.4);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.45);
  --shadow-lg: 0 16px 48px rgba(0, 0, 0, 0.5);
  --shadow-focus: 0 0 0 3px var(--color-accent-subtle);

  --color-background: var(--color-paper);
  --color-foreground: var(--color-ink);
}
```

Also remove or update the comment above `.dark` that says “reserved for future use, not activated in this build.”

Optionally add under `body` in `@layer base` (keep reduced-motion rules intact):

```css
body {
  background: var(--color-paper);
  color: var(--color-ink);
  font-feature-settings:
    "ss01" 1,
    "cv05" 1;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  transition:
    background-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);
}
```

- [ ] **Step 2: Fix secondary button hover**

In `src/components/ui/button.tsx`, change the secondary variant from:

```ts
secondary:
  "bg-surface text-ink border border-border-strong hover:border-ink hover:bg-white",
```

to:

```ts
secondary:
  "bg-surface text-ink border border-border-strong hover:border-ink hover:bg-paper",
```

- [ ] **Step 3: Verify build still typechecks styles**

Run: `npm run build`

Expected: build succeeds (or at least fails unrelated to these token/CSS edits). If the build is slow, `npx tsc --noEmit` is acceptable for this task.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/components/ui/button.tsx
git commit -m "$(cat <<'EOF'
Complete dark design tokens and fix secondary button hover.

EOF
)"
```

---

### Task 3: ThemeProvider + root layout wiring

**Files:**
- Create: `src/components/theme/theme-provider.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `next-themes` `ThemeProvider`
- Produces: `<ThemeProvider>` wrapping `{children}` inside `<body>`; `<html suppressHydrationWarning>`; viewport `themeColor` for light/dark

- [ ] **Step 1: Create the provider**

Create `src/components/theme/theme-provider.tsx`:

```tsx
"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="beforesign-theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
```

- [ ] **Step 2: Wire layout**

Update `src/app/layout.tsx`:

1. Import provider:

```ts
import { ThemeProvider } from "@/components/theme/theme-provider";
```

2. Replace viewport export with:

```ts
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};
```

3. On `<html>`, add `suppressHydrationWarning`:

```tsx
<html
  lang="en"
  data-scroll-behavior="smooth"
  suppressHydrationWarning
  className={`${plusJakarta.variable} antialiased`}
>
```

4. Wrap children:

```tsx
<body className="min-h-screen bg-paper font-sans text-ink selection:bg-accent selection:text-accent-foreground">
  <ThemeProvider>
    <EarlyAccessProvider>{children}</EarlyAccessProvider>
  </ThemeProvider>
</body>
```

- [ ] **Step 3: Verify build**

Run: `npm run build`

Expected: SUCCESS. Confirm no error about `ThemeProvider` / client boundary.

- [ ] **Step 4: Manual smoke (optional in headless)**

Run: `npm run dev`, open `/`, temporarily add `class="dark"` in DevTools on `<html>` — page background should go near-black and text light. Remove class after.

- [ ] **Step 5: Commit**

```bash
git add src/components/theme/theme-provider.tsx src/app/layout.tsx
git commit -m "$(cat <<'EOF'
Wire next-themes ThemeProvider into the root layout.

EOF
)"
```

---

### Task 4: ThemeToggle component

**Files:**
- Create: `src/components/theme/theme-toggle.tsx`

**Interfaces:**
- Consumes: `cycleTheme`, `ThemeMode` from `@/lib/theme`; `useTheme` from `next-themes`; `Sun`, `Moon`, `Monitor` from `lucide-react`
- Produces: `export function ThemeToggle()` — cycling icon button with mounted gate

- [ ] **Step 1: Implement ThemeToggle**

Create `src/components/theme/theme-toggle.tsx`:

```tsx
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
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`

Expected: no errors in `theme-toggle.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/theme/theme-toggle.tsx
git commit -m "$(cat <<'EOF'
Add ThemeToggle cycling light, dark, and system modes.

EOF
)"
```

---

### Task 5: Navbar integration + end-to-end verification

**Files:**
- Modify: `src/components/layout/navbar.tsx`

**Interfaces:**
- Consumes: `ThemeToggle` from `@/components/theme/theme-toggle`
- Produces: toggle visible in desktop actions (left of Log in) and mobile sheet actions

- [ ] **Step 1: Import ThemeToggle**

At top of `src/components/layout/navbar.tsx`, add:

```ts
import { ThemeToggle } from "@/components/theme/theme-toggle";
```

- [ ] **Step 2: Desktop placement**

Replace the desktop actions block:

```tsx
<div className="hidden items-center gap-3 lg:flex">
  <Button variant="ghost" size="sm" asChild>
    <a href="/signin">Log in</a>
  </Button>
  <Button
    variant="primary"
    size="sm"
    magnetic
    onClick={() => openEarlyAccess("navbar")}
  >
    Request early access
  </Button>
</div>
```

with:

```tsx
<div className="hidden items-center gap-3 lg:flex">
  <ThemeToggle />
  <Button variant="ghost" size="sm" asChild>
    <a href="/signin">Log in</a>
  </Button>
  <Button
    variant="primary"
    size="sm"
    magnetic
    onClick={() => openEarlyAccess("navbar")}
  >
    Request early access
  </Button>
</div>
```

- [ ] **Step 3: Mobile sheet placement**

Inside the mobile sheet, above the Log in / early-access buttons, add a row with the toggle. Replace:

```tsx
<div className="mt-2 flex flex-col gap-2 px-3 pb-2">
  <Button variant="secondary" size="md" asChild>
    <a href="/signin" onClick={() => setOpen(false)}>
      Log in
    </a>
  </Button>
  <Button
    variant="primary"
    size="md"
    onClick={() => {
      setOpen(false);
      openEarlyAccess("navbar-mobile");
    }}
  >
    Request early access
  </Button>
</div>
```

with:

```tsx
<div className="mt-2 flex flex-col gap-2 px-3 pb-2">
  <div className="flex items-center justify-between px-0 py-1">
    <span className="text-sm font-medium text-ink-secondary">Theme</span>
    <ThemeToggle />
  </div>
  <Button variant="secondary" size="md" asChild>
    <a href="/signin" onClick={() => setOpen(false)}>
      Log in
    </a>
  </Button>
  <Button
    variant="primary"
    size="md"
    onClick={() => {
      setOpen(false);
      openEarlyAccess("navbar-mobile");
    }}
  >
    Request early access
  </Button>
</div>
```

Also show the toggle next to the hamburger on small screens so users can switch without opening the sheet — update the mobile header controls:

Find:

```tsx
<button
  type="button"
  onClick={() => setOpen((v) => !v)}
  aria-label={open ? "Close menu" : "Open menu"}
  aria-expanded={open}
  className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
>
  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
</button>
```

Replace with:

```tsx
<div className="flex items-center gap-1 lg:hidden">
  <ThemeToggle />
  <button
    type="button"
    onClick={() => setOpen((v) => !v)}
    aria-label={open ? "Close menu" : "Open menu"}
    aria-expanded={open}
    className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
  >
    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
  </button>
</div>
```

Note: desktop already has a toggle; mobile header toggle is the primary mobile control. Keep the “Theme” row in the sheet as a discoverable duplicate (same component instance pattern — two mounts is fine).

- [ ] **Step 4: Build**

Run: `npm run build`

Expected: SUCCESS.

- [ ] **Step 5: Manual verification checklist**

Run: `npm run dev`

Verify:

1. Home + `/signin`: Light / Dark / System each look correct (paper/ink swap).
2. Icon cycles Sun → Moon → Monitor → Sun.
3. Reload keeps the chosen mode (`localStorage` key `beforesign-theme`).
4. System follows OS preference when selected.
5. No wrong-theme flash on hard reload.
6. Desktop navbar and mobile header both show the control.
7. Risk/info chips readable in dark mode.
8. Pipeline / final CTA still look intentionally dark.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/navbar.tsx
git commit -m "$(cat <<'EOF'
Expose ThemeToggle in the navbar on desktop and mobile.

EOF
)"
```

---

## Spec coverage (self-review)

| Spec requirement | Task |
| --- | --- |
| `next-themes` + class strategy | Task 1, 3 |
| `defaultTheme="system"`, `enableSystem`, storage key | Task 3 |
| `suppressHydrationWarning` | Task 3 |
| Finish dark risk/info/shadow tokens | Task 2 |
| `themeColor` light/dark | Task 3 |
| `ThemeProvider` under `src/components/theme/` | Task 3 |
| Cycling `ThemeToggle` with Sun/Moon/Monitor + mounted gate | Task 4 |
| Navbar desktop left of Log in + mobile | Task 5 |
| Secondary button hardcode fix | Task 2 |
| Leave pipeline / final CTA alone | Task 5 (explicit non-touch) |
| Persistence / no flash / System tracking | Task 3–5 (`next-themes` behavior + checklist) |

No placeholders remain. `cycleTheme` / `ThemeMode` / `ThemeToggle` / `ThemeProvider` names are consistent across tasks.
