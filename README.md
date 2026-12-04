# Portfolio

Pitchaya Utaisincharoen's portfolio. A static site built with [Astro](https://astro.build) and
[Tailwind CSS v4](https://tailwindcss.com). No client-side JavaScript ships by default — every
page is pre-rendered HTML. Live at
[pitchaya-utaisincharoen.vercel.app](https://pitchaya-utaisincharoen.vercel.app).

## Where things live

Personal details live in **`src/consts.ts`** (name, tagline, email, LinkedIn, GitHub, résumé
path) and **`astro.config.mjs`** (`site`, used for canonical tags and OG metadata). The résumé
PDF itself is `public/resume.pdf`.

Two more places worth a read before editing:

- `src/pages/about.astro` — background, experience and the skills list.
- `src/content/projects/*.md` — the project write-ups.

## Commands

All commands run from the project root. Requires Node `>=22.23.4`.

| Command                | Action                                     |
| ---------------------- | ------------------------------------------ |
| `npm install`          | Install dependencies                       |
| `npm run dev`          | Start the dev server at `localhost:4321`   |
| `npm run build`        | Build the production site to `./dist/`     |
| `npm run preview`      | Preview the build locally before deploying |
| `npm run lint`         | Lint with ESLint                           |
| `npm run format`       | Format with Prettier                       |
| `npm run format:check` | Check formatting without writing           |
| `npm test`             | Run the Vitest content-schema tests        |
| `npx astro check`      | Type-check `.astro` files                  |

CI (`.github/workflows/ci.yml`) runs lint, format check, type check, tests and a build on every
push and PR to `main`.

## Adding a project

Drop a new Markdown file into `src/content/projects/`. The filename becomes the URL slug
(`stocksense.md` → `/projects/stocksense`). The frontmatter schema lives in
`src/content.schema.ts` and is enforced at build time (via `content.config.ts`) and in tests
(`src/content.schema.test.ts`), so a typo fails the build and the test suite rather than silently
rendering wrong:

```yaml
---
title: Project Name
summary: One line. Used on cards and as the meta description.
tags: [Python, FastAPI]
github: https://github.com/you/repo
demo: https://optional-demo.example.com # optional
order: 5 # lower numbers sort first on the homepage
featured: false # the homepage lead card — exactly one project should be true
status: Live # optional small label, e.g. "Live", "Early-stage"
---
Markdown body goes here.
```

The homepage shows the lowest-`order` project as a large lead card and the rest as a list.

After adding or editing a project's title, summary or status, regenerate its social card with
`npm run og` (requires `rsvg-convert` on `PATH`). It writes `public/og/<slug>.png`, which the
project's page links to for its OG/Twitter image; everything else falls back to `public/og.png`.

## Structure

```
src/
├── components/     ArrowLink, ProjectCard, TagList, Contact
├── content/
│   └── projects/   one Markdown file per project
├── layouts/
│   └── Layout.astro  nav, footer, <head>, fonts, OG/analytics
├── pages/
│   ├── index.astro         /
│   ├── about.astro         /about
│   ├── 404.astro           not-found page
│   └── projects/
│       ├── index.astro     /projects
│       └── [slug].astro    /projects/:slug
├── styles/global.css       design tokens + markdown prose styles
├── content.schema.ts       shared Zod schema (plain, no Astro runtime)
├── content.config.ts       projects collection, built on content.schema.ts
└── consts.ts               site/contact details
```

## Design notes

- **Type:** JetBrains Mono for display headings and metadata, Source Serif 4 for body copy —
  the mono/serif roles are swapped from the usual convention on purpose. Fonts are self-hosted
  via Astro's `fonts` config, so there are no runtime requests to Google and no font flash.
- **Colour:** paperwhite background, ink-black text, one cornflower-blue accent. Tokens are CSS
  custom properties in `src/styles/global.css`; dark mode swaps the same variables under
  `@media (prefers-color-scheme: dark)`, so changing a colour in one place updates both themes.

## Deployment

Hosted on Vercel, connected to this GitHub repo for auto-deploy on every push to `main`. The
output is a plain static directory, so any static host works as an alternative — point it at this
repo and accept the detected defaults (build `npm run build`, output `dist`).

Other production concerns already wired up: `public/robots.txt` and an `@astrojs/sitemap`-
generated `sitemap-index.xml`, OG/Twitter card images (`public/og.png`), favicons, and
`@vercel/analytics`.
