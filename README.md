# SyncLiving

SyncLiving is a premium, AI-powered platform for modern apartment communities.
It brings visitor entry, parking, payments, security and community operations
into one calm, modern interface — built mobile-first for residents, admins and
security teams.

This repository contains the marketing website for SyncLiving (early access).

## Tech stack

- **Framework:** TanStack Start (React 19 + Vite 7) with file-based routing
- **Styling:** Tailwind CSS v4 with semantic OKLCH design tokens (`src/styles.css`)
- **Animations:** Framer Motion
- **Icons:** lucide-react
- **Theme:** Persistent dark / light mode (Apple-like light, futuristic dark)

## Project structure

```
src/
  components/
    site/                  # Marketing sections (Hero, Features, AI, ...)
    ui/                    # shadcn-style primitives
  routes/
    __root.tsx             # Root shell (<head>, providers, theme bootstrap)
    index.tsx              # Landing page
  styles.css               # Design tokens + Tailwind layer + glass utilities
```

All marketing sections live in `src/components/site/` and are composed in
`src/routes/index.tsx`.

## Getting started

```bash
# Install dependencies
bun install

# Start the dev server
bun run dev

# Production build
bun run build
```

The dev server runs on `http://localhost:8080` by default.

## Environment variables

The marketing site itself does not require any environment variables to run
locally. When backend integrations are added, document them here. Suggested
placeholder template (`.env.local`):

```bash
# Public site URL used for canonical / OG tags
VITE_SITE_URL="http://localhost:8080"

# Contact form endpoint (optional, when wired to a backend)
# VITE_CONTACT_ENDPOINT=""
```

Never commit secrets. `.env.local` is gitignored by default.

## Theming

Theme is stored in `localStorage` under `syncliving-theme` and applied
pre-hydration via an inline script in `__root.tsx` to avoid flash. To change
brand tokens, edit the `:root` (light) and `.dark` (dark) blocks in
`src/styles.css`. Components must use semantic tokens (`bg-background`,
`text-foreground`, `bg-hero-gradient`, `glass`, `glass-strong`) rather than
hard-coded colors.

## Contributing

1. Create a feature branch.
2. Keep components small and modular under `src/components/site/`.
3. Use semantic design tokens — do not introduce raw color classes.
4. Run `bun run build` before opening a PR.

## Status

SyncLiving is currently in **early access**. Content, claims and figures on
this site are intentionally conservative — no real customer data, fake
testimonials, or unverified certifications are used.