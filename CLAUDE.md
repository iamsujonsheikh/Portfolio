# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind CSS v4 + Motion (`motion/react`) + Lucide icons. npm is the package manager.

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build (statically generates every page and the sitemap)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (native flat config from `eslint-config-next`)
- `npm run typecheck` — `tsc --noEmit`. Stale `.next/types` from deleted routes can cause false errors; delete `.next` or rebuild to fix them.

There is no test framework. Use `typecheck`, `lint` and `build` to verify changes, and screenshot the running app for visual changes.

## Environment

`NEXT_PUBLIC_SITE_URL` (see `.env.example`) sets the canonical domain for the sitemap, canonical URLs and Open Graph tags. `lib/site.ts` falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`.

## Architecture

The site is a one-page portfolio (projects were removed on request; don't re-add them). Content lives in `data/`, and components render it. Text edits should not need component changes.

**Content (`data/`, shapes in `types/index.ts`)**
The site positions the owner as a **Forward Deployed Engineer (FDE) at Neutralogy**. Keep every claim truthful: real job titles stay in `experienceDB.ts`, and nothing (clients, metrics, results) is invented.
- `profile.ts`: hero identity (`profile`), `stats`, the Overview text (`overview`, `journey`) and the five `capabilities`.
- `fde.ts`: the "What is FDE" definition, and the traditional-vs-FDE contrast table.
- `automation.ts`: seven automation areas, each just a title, icon, accent and a short plain-language `tagline` (the section is a simple list; the owner asked for no detail panel). These are a **capability map**, not shipped products, so describe them as things the owner can build, never as client work (the owner asked to remove the on-page disclaimer).
- `experienceDB.ts`: jobs newest first (`current: true` marks the current role), plus `freelanceWork` appended at the end.
- `skillsDB.ts`: seven categories (`ai`, `automation`, `frontend`, `backend`, `data`, `infra`, `tools`), labelled, ordered and given an icon and accent by `skillCategories`; the Expertise section is a bento grid and highlights skills rated 4–5 in the domain colour (the "Strongest / Also use" legend was removed on request). Skills without a logo set `icon` (an `IconKey` from `lib/icons.ts`); black logos set `darkLogo` so they are inverted on dark backgrounds. Basic skills (HTML, CSS, Tailwind, Git, GitHub, Figma) are deliberately excluded. Logos are in `public/assets/skills/`.
- `Socials.ts` (capital S; imports must match that case): contact info, `socialLinks` (also JSON-LD `sameAs`) and `resumeUrl` (the hero resume button only renders when it is set).

**Routes**
- `app/(public)/layout.tsx` wraps every page with `SiteHeader` and `SiteFooter`.
- `/` stacks the sections in `components/home/` (unnumbered; section numbers were removed on request): Hero (`#home`), Overview, Capabilities, FdeExplained (`#fde`), Automation (`#automation`, a simple list of areas), Experience, Expertise, Contact. Nav entries in `lib/navigation.ts` must match section ids; they drive the header, mobile menu, footer and scroll-spy.
- `/projects` and `/projects/*` are 308 redirects to `/` (the project pages were removed).
- `/experience`, `/skills` (→ `#expertise`) and `/contact` are 308 redirects set in `next.config.ts`.
- `/blogs` is a "coming soon" page, kept out of the nav and sitemap and set to `noindex`.

**Design system**
- Tokens in `app/globals.css`: `ink` (page), `line` (default hairline), `brand-light` (emerald). No background grid/dot patterns (removed on request). Utilities `animate-pulse-dot`, `animate-aurora`, `animate-shine` and `bg-grain` (film grain over glows). Fonts are Space Grotesk (sans) and IBM Plex Mono (mono, for labels and metadata); they must stay in the `@theme inline` block because next/font sets their variables on `<body>`.
- One background for the whole project (owner's request): `components/layout/SiteBackground.tsx` is a fixed layer (ink base, faint emerald/violet/cyan light, grain) rendered by `app/(public)/layout.tsx` and `app/not-found.tsx`. Sections, the footer and pages must stay transparent; don't give them their own `bg-*`. `Section` has no tone prop. The hero adds its own particles and aurora on top. The old light/paper theme was removed on request; don't reintroduce white/cream sections or light variants. `SectionHeader` takes `id`, `label`, `title` and `description`; `SectionLabel` is its hairline label on its own (used by Contact), `Em` colours one emphasised phrase, and `TagList` renders mono tech tags.
- Domain colours come from `lib/accents.ts` (emerald = FDE, blue = full-stack, violet = AI, cyan = integration, orange = deployment, plus amber and rose). Use the class strings there; Tailwind cannot see dynamically built class names.
- Lucide icons are referenced by key through `lib/icons.ts`. Lucide has no brand logos, so GitHub, LinkedIn, Facebook and WhatsApp are SVGs in `components/icons/BrandIcons.tsx`.
- `buttonStyles(variant, size)` (`primary`, `outline`) styles `<Link>`, `<a>` and `<button>`. It includes `inline-flex`, so hide it responsively with a wrapper element.
- Style direction (chosen by the owner): a "modern product" look in the spirit of Linear/Vercel/Stripe: soft emerald/cyan light (aurora and a pointer-reactive canvas particle network), gradient headline text, glass panels with gradient borders, glowing primary buttons, pill-shaped (`rounded-full`) buttons and nav, plus grain over glows. Keep glows soft and few, used for emphasis. The hero (`Hero.tsx`) sets the reference style; other sections are still the older editorial style (hairline rules, small radii) until they are migrated. `cn` does not merge conflicting classes, so override `buttonStyles` with Tailwind's important suffix (`rounded-full!`).
- Every animation respects reduced motion: `MotionConfig reducedMotion="user"` in the root layout, plus `motion-reduce:` on CSS animations.
- Components are server components by default. Client components are limited to interactive pieces: `SiteHeader`, `ParticleField`, `TextRotator`, `Reveal`, `CopyEmailButton`, `ByeTypeWriter`.
- `app/opengraph-image.tsx` uses `next/og`: any `<div>` with more than one child node needs `display: flex`, so combine text into one template string.

**Images**
Remote images must come from hosts allowlisted in `next.config.ts` (`i.ibb.co.com`). Never replace the allowlist with a wildcard.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
