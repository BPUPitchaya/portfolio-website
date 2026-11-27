# Portfolio

A static portfolio site built with [Astro](https://astro.build) and
[Tailwind CSS v4](https://tailwindcss.com). No client-side JavaScript ships by default — every
page is pre-rendered HTML.

## Before you publish: things to fill in

Everything personal lives in **`src/consts.ts`**. Open that file first.

| What                | Where                                       | Current placeholder            |
| ------------------- | ------------------------------------------- | ------------------------------ |
| Your full name      | `src/consts.ts` → `SITE.name`               | `Pitchaya`                     |
| Job title           | `src/consts.ts` → `SITE.title`              | `Software Engineer`            |
| One-line intro      | `src/consts.ts` → `SITE.tagline`            | written for you — edit to taste |
| Location (optional) | `src/consts.ts` → `SITE.location`           | empty (hidden until set)       |
| Email               | `src/consts.ts` → `CONTACT.email`           | `your.email@example.com`       |
| LinkedIn            | `src/consts.ts` → `CONTACT.linkedin`        | `linkedin.com/in/yourname`     |
| GitHub              | `src/consts.ts` → `CONTACT.github`          | already correct (`BPUPitchaya`) |
| Résumé PDF          | **`public/resume.pdf`**                     | **file does not exist yet**    |
| Deployed URL        | `astro.config.mjs` → `site`                 | `https://example.com`          |
| Favicon initial     | `public/favicon.svg`                        | the letter `P`                 |

Two more places worth a read before publishing:

- `src/pages/about.astro` — the background copy and the skills list. The skills were inferred
  from the four projects, so trim anything you would rather not be asked about in an interview.
  No employer, school or years-of-experience claims are made anywhere on the site; add your own
  if you want them.
- `src/content/projects/*.md` — the project write-ups.

## Commands

All commands run from the project root.

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the build locally before deploying  |

Requires Node `>=22.23.4`.

## Adding a project

Drop a new Markdown file into `src/content/projects/`. The filename becomes the URL slug
(`stocksense.md` → `/projects/stocksense`). The frontmatter schema is enforced at build time by
`src/content.config.ts`, so a typo fails the build rather than silently rendering wrong:

```yaml
---
title: Project Name
summary: One line. Used on cards and as the meta description.
tags: [Python, FastAPI]
github: https://github.com/you/repo
demo: https://optional-demo.example.com # optional
order: 5 # lower numbers sort first on the homepage
featured: false # the homepage lead card
status: Live # optional small label, e.g. "Live", "Early-stage"
---

Markdown body goes here.
```

The homepage shows the lowest-`order` project as a large lead card and the rest as a list.

## Structure

```
src/
├── components/     ArrowLink, ProjectCard, TagList, Contact
├── content/
│   └── projects/   one Markdown file per project
├── layouts/
│   └── Layout.astro  nav, footer, <head>, fonts
├── pages/
│   ├── index.astro         /
│   ├── about.astro         /about
│   └── projects/
│       ├── index.astro     /projects
│       └── [slug].astro    /projects/:slug
├── styles/global.css  design tokens + markdown prose styles
├── content.config.ts  projects collection schema
└── consts.ts          ← your details live here
```

## Design notes

- **Type:** Instrument Serif for display headings, IBM Plex Sans for prose, IBM Plex Mono for
  labels and metadata. Fonts are downloaded at build time and self-hosted from your own origin
  via Astro's `fonts` config, so there are no runtime requests to Google and no font flash.
- **Colour:** warm paper, near-black ink, one rust accent. Tokens are CSS custom properties in
  `src/styles/global.css`; dark mode swaps the same variables under
  `@media (prefers-color-scheme: dark)`, so changing a colour in one place updates both themes.

## Deploying

The output is a plain static directory, so any static host works. On Vercel or Netlify, point
at this repo and accept the detected defaults (build `npm run build`, output `dist`). Set `site`
in `astro.config.mjs` to the final URL so canonical tags and OG metadata resolve.
