# Light / Dark / System Theme — Design Spec

**Date:** 2026-08-09  
**Status:** Approved for planning  
**Product:** BeforeSign landing (`BS-landing_v0.1`)

## Goal

Enable a site-wide light and dark theme with a three-way control: **Light**, **Dark**, and **System**. Users switch via a compact cycling icon in the navbar. Preference persists across visits.

## Non-goals

- Theme control in the footer or on `/signin` chrome (root layout covers those pages)
- Settings page or labeled dropdown/segmented control
- Restyling intentionally always-dark marketing bands (pipeline, final CTA) to invert with theme
- Animated full-page theme crossfade beyond a short color transition on tokenized surfaces

## Decisions

| Topic | Choice |
| --- | --- |
| Control model | Light / Dark / System |
| Toggle UI | Icon button that cycles light → dark → system |
| Placement | Navbar only (desktop actions + mobile sheet) |
| Implementation | `next-themes` with `attribute="class"` |
| Default | `system` |
| Storage key | `beforesign-theme` |
| Token source | Existing `:root` / `.dark` CSS variables in `globals.css` |

## Architecture

1. Install `next-themes`.
2. Add a client `ThemeProvider` wrapping app children in `src/app/layout.tsx`.
3. Configure provider:
   - `attribute="class"`
   - `defaultTheme="system"`
   - `enableSystem`
   - `storageKey="beforesign-theme"`
4. Set `suppressHydrationWarning` on `<html>`.
5. Keep design tokens as the single source of truth:
   - `:root` = light
   - `.dark` = dark (class applied by `next-themes`)
6. Finish dark semantic tokens (risk / info backgrounds and dark-appropriate shadows) so demos remain readable.
7. Update viewport `themeColor` for light and dark so browser chrome matches.

## Components

### `ThemeProvider`

Thin client wrapper around `next-themes` `ThemeProvider`. Lives under `src/components/theme/` (or equivalent). Used only from the root layout.

### `ThemeToggle`

- Client component using `useTheme()`.
- Cycles: `light` → `dark` → `system` → `light`.
- Icons: Sun (light), Moon (dark), Monitor (system) via `lucide-react`.
- Mounted gate: render a neutral placeholder until hydrated so the icon does not mismatch SSR.
- Accessible: `aria-label` describes current mode and/or next action (e.g. “Theme: system. Switch to light.”).
- Visual style: icon button matching existing ghost/nav affordances (no card, no pill cluster).

### Navbar integration

- Desktop: place `ThemeToggle` immediately left of “Log in”.
- Mobile sheet: include the same control near the action buttons.
- No other chrome changes.

## Token & style work

- Complete `.dark` overrides for:
  - `--color-risk-*` and `--color-info*` backgrounds/foregrounds as needed for contrast
  - Shadow tokens tuned for dark surfaces (lighter, lower-opacity highlights rather than light-theme black shadows)
- Sweep obvious light-only hardcodes that break on dark surfaces when they use the shared design system (example: secondary button `hover:bg-white`). Prefer tokens (`bg-paper`, `bg-surface`, etc.).
- Leave intentionally dark sections (pipeline / final CTA white-on-dark bands) unchanged.

## Behavior

| Event | Result |
| --- | --- |
| First visit | Follows OS preference (System) |
| Toggle click | Advances mode in cycle; persists to `localStorage` |
| Reload | Restores saved preference without a visible wrong-theme flash |
| OS theme change while on System | Page follows OS |

## Testing checklist

- [ ] Light, Dark, and System each produce correct page background/text on home and `/signin`
- [ ] Toggle cycles in order and updates icon
- [ ] Preference survives reload
- [ ] System tracks OS preference changes
- [ ] No hydration mismatch / flash of incorrect theme
- [ ] Navbar desktop + mobile sheet both expose the control
- [ ] Risk/info demo chips remain readable in dark mode
- [ ] Always-dark bands still look intentional in both themes

## File touch list (expected)

- `package.json` / lockfile — add `next-themes`
- `src/app/layout.tsx` — provider, `suppressHydrationWarning`, themeColor
- `src/app/globals.css` — finish dark tokens; optional short color transition
- `src/components/theme/theme-provider.tsx` — new
- `src/components/theme/theme-toggle.tsx` — new
- `src/components/layout/navbar.tsx` — mount toggle
- Minor token/hardcode fixes in shared UI (e.g. `button.tsx`) as needed
