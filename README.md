# Ratnasāgara — BDRC Landing

Landing page for the Buddhist Digital Resource Center, built from the design mockups
in [`mockups/`](mockups/).

## Stack

- [Vite](https://vite.dev/) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- Package manager: **yarn**

## Getting started

```bash
yarn install
yarn dev      # dev server
yarn build    # type-check + production build
yarn preview  # preview the build
```

## Fonts

The page uses three typefaces, matching the mockup:

- **Hanken Grotesk** (body) — loaded from Google Fonts
- **Material Symbols Outlined** (icons) — loaded from Google Fonts
- **Ogg** (serif headings) — self-hosted from [`public/fonts/`](public/fonts/)

> **⚠️ Ogg licensing note**
> Ogg (Ogg Roman) is a **commercial typeface by Sharp Type** (© Lucas Sharp).
> The font file was extracted from the original standalone mockup and is committed
> here for development convenience only. Before shipping to production / any public
> deployment, confirm we hold a valid web license for Ogg, or replace it with a
> licensed alternative. The `--font-serif` token in `src/index.css` falls back to
> Georgia if the file is removed.
