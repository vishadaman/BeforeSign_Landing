# BeforeSign — Pilot Landing Page

> **Know Everything. Before You Sign.**
> A premium landing page for BeforeSign's pilot launch, an AI contract
> intelligence platform.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer
Motion, and a hand-rolled design system — no template, no boilerplate.

## Stack

| Layer      | Choice                                                    |
| ---------- | ---------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack, React 19)                |
| Language   | TypeScript (strict)                                         |
| Styling    | Tailwind CSS v4 (CSS-first `@theme` design tokens)          |
| Motion     | Framer Motion                                               |
| Icons      | lucide-react                                                |
| Primitives | Radix UI (Accordion, Dialog), Class Variance Authority (CVA) |
| Data       | Supabase (early-access signup capture only)                 |
| Font       | Plus Jakarta Sans (400 / 500 / 600 only)                    |

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in SUPABASE_URL / SUPABASE_ANON_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Environment variables

See `.env.example`. Required for the early-access form to persist signups:

| Variable               | Description                                                        |
| ----------------------- | -------------------------------------------------------------------- |
| `SUPABASE_URL`          | Supabase project URL                                                  |
| `SUPABASE_ANON_KEY`     | Supabase anon/publishable key (safe for server-side use, insert-only) |
| `NEXT_PUBLIC_SITE_URL`  | Canonical production URL, used for metadata/OG/sitemap/robots         |

Without `SUPABASE_URL`/`SUPABASE_ANON_KEY` set, the signup form still returns
success but logs a warning instead of persisting — useful for local UI work,
not for production.

## Deploying (Vercel)

1. Run the migration in `supabase/migrations/001_early_access_signups.sql`
   once, in the Supabase project's SQL Editor.
2. Import the repo into Vercel.
3. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL`
   (your production domain) as Vercel project environment variables.
4. Deploy. No other configuration is required — the app is a standard
   Next.js App Router project with no server runtime dependencies beyond
   the Supabase REST API.

## Project structure

```
src/
  app/
    layout.tsx           Root layout, fonts, metadata, viewport
    page.tsx             Assembles all landing page sections
    globals.css          Design tokens (@theme), base styles, keyframes
    sitemap.ts / robots.ts
    api/early-access/    POST route — validates + persists signups to Supabase
  components/
    ui/                  Reusable primitives: Button, Badge, Card, Input,
                         Container, Section, Accordion, Dialog, ScoreRing…
    motion/              Reveal, RevealGroup, Marquee, AnimatedCounter
    layout/              Navbar, Footer
    sections/            One folder/file per landing page section
    early-access/        Global modal + context for the "Request early
                         access" CTA (triggered from Navbar/Hero/Final CTA)
    icons/               Hand-drawn social glyphs (lucide dropped brand marks)
    logo.tsx             BeforeSign wordmark + fingerprint mark
  hooks/                 use-scrolled, use-magnetic, use-typewriter,
                         use-email-signup
  lib/
    constants/           Typed content data per section (features, FAQ,
                         demo contract clauses, solution steps…)
    supabase/server.ts   Server-only Supabase client factory
    site.ts              Canonical site URL (env-driven)
    motion.ts            Shared Framer Motion durations, easings, variants
    risk-styles.ts       Risk-level → color/badge mapping
    utils.ts             `cn()` class merge helper, email validation
```

## Design system

All visual tokens live in `src/app/globals.css` under `:root` and are wired
into Tailwind via `@theme inline`, so every utility class (`bg-accent`,
`text-ink-secondary`, `rounded-lg`, `shadow-md`, …) is generated from a single
source of truth. Never hardcode a raw hex/px value in a component — add or
reuse a token instead.

- **Color** — `ink` / `ink-secondary` / `ink-tertiary` for text, `paper` /
  `surface` for backgrounds, a single `accent` (blue) for actions, and a
  semantic `risk-high` / `risk-medium` / `risk-low` trio for contract risk
  (informational, not a brand color).
- **Type** — Plus Jakarta Sans, weights capped at 600. Scale: 12/14/16/18/20/
  24/32/40/56/72 (as `text-2xs` → `text-5xl`).
- **Motion** — duration tokens (120/180/240/320ms) and two easing curves
  (`--ease-out`, `--ease-in-out`) mirrored in `src/lib/motion.ts` for Framer
  Motion. All continuous/looping animations respect `prefers-reduced-motion`.
- **Dark mode** — token overrides exist under `.dark` in `globals.css` for
  future use; the shipped page is light-only per the brand spec.

## Content

All copy and structured data (features, FAQ, the demo contract clauses,
"how it works" steps) live in `src/lib/constants/*.ts` as typed arrays —
edit those files to change on-page content without touching component
markup. The problem-section statistics and interactive demo contract are
illustrative placeholders and should be replaced with real data as the
pilot progresses toward a public launch.

## Accessibility

Semantic landmarks and heading order, visible focus rings, a skip-to-content
link, keyboard-operable interactive demo, accessible accordion (Radix), and
a global `prefers-reduced-motion` fallback. Text/background color pairs are
tuned to meet WCAG AA contrast (≥4.5:1 for body/small text).
