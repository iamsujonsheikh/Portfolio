# Sujon Sheikh | Portfolio

Personal portfolio of **Sujon Sheikh**, Forward Deployed Engineer at Neutralogy: full-stack product engineering, AI & business automation and production deployment.
Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

- **Live site:** _add your deployed URL here_
- **Pages:** a one-page home (Hero, Overview, Capabilities, What is FDE, AI & Automation Solutions, Experience, Technical expertise, Contact). `/experience`, `/skills` and `/contact` redirect to their home sections.

<!-- Add a screenshot: ![Portfolio screenshot](./public/screenshot.png) -->

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server (Turbopack) |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript compiler      |

## Editing content

All content lives in `data/`. No component changes needed:

- `data/profile.ts`: hero identity, stats, the Overview text and the five capabilities
- `data/fde.ts`: the "What is Forward Deployed Engineering?" text and the traditional-vs-FDE contrast
- `data/automation.ts`: the seven AI & automation domains (shown as a capability map, not as shipped products)
- `data/experienceDB.ts`: work experience, newest first (`current: true` marks the current role). Freelance work is the separate `freelanceWork` entry
- `data/skillsDB.ts`: skills in seven engineering categories (`rating` is 1 to 5; skills rated 4–5 are highlighted)
- `data/Socials.ts`: email, phone, WhatsApp and every social link (used across the whole site)

Put the Google Drive link of your resume PDF in `data/Socials.ts` (`resumeUrl`). A "Resume" button then appears in the hero. In Drive: right-click the PDF, Share, General access: "Anyone with the link" (Viewer), Copy link.

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain.
It is used for the sitemap, Open Graph tags and the share-preview image.

## Deploy

Deploy on [Vercel](https://vercel.com/new) and add `NEXT_PUBLIC_SITE_URL` in the project settings.