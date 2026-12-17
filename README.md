# The Night Shift — Lina Boussiala's portfolio

Personal site of Lina Boussiala, a computer science student who builds simulations, data pipelines and backends.

**Live:** https://m-eight-green.vercel.app

<!-- Screenshot placeholder: day and night shift themes, desktop and mobile -->

## Design

An old library catalog crossed with an editorial magazine. Projects are index cards: a catalog number, a rust rule like the one on real index cards, the summary, what the project shows, and tags in a typewriter font.

| | Day | Night shift |
|---|---|---|
| Paper | `#F4EFE6` | `#15130F` |
| Ink | `#1E1B18` | `#EDE6D8` |
| Accent (rust) | `#A3452B` | `#D2673F` |
| Tags (olive) | `#6B6B3F` | `#A9A86F` |

- **Type:** Fraunces for headings, Source Serif 4 for body text, JetBrains Mono for labels, tags and dates. All three are self-hosted through Fontsource; nothing loads from a third party.
- **Details:** a fixed paper-grain layer (an inline SVG noise tile), thin rules, small-caps section labels numbered `§ 01` to `§ 04`, sharp corners.
- **Theme:** follows `prefers-color-scheme` until the visitor uses the ☀ day / ☾ night shift toggle, which is then remembered in `localStorage`. A small inline script sets the theme before first paint, so there is no flash.
- **Motion:** sections fade in as they scroll into view, and link underlines draw themselves in on hover. Both are switched off under `prefers-reduced-motion`.

## Tech stack

[Astro](https://astro.build) (static output) · plain CSS with custom properties · TypeScript · Vercel

The page ships as static HTML. The only client JavaScript is in `src/scripts/main.ts`: the theme toggle, the scroll fade-in, the replay button on the simulation figure, and a one-line hello in the browser console.

## Run it locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

### Regenerating the images

`public/og.png`, `public/favicon-32.png` and `public/apple-touch-icon.png` are rendered from HTML with the site's own fonts:

```bash
npm run og        # needs Google Chrome; set CHROME_PATH to use another Chromium
```

`public/favicon.svg` is hand-written and is the source for the PNG icons.

## Project structure

```
src/
  data/projects.ts    the project cards. Every claim comes from that repo's README or code
  data/site.ts        name, contact links, meta description
  layouts/Base.astro  <head>: meta and Open Graph tags, fonts, theme bootstrapping
  components/         Masthead, ThemeToggle, Section (§ headings), ProjectCard
  pages/index.astro   the page: hero, projects, skills, about, contact
  pages/404.astro
  styles/global.css   design tokens (both themes), base type, buttons, motion
  scripts/main.ts     all client-side JavaScript
public/               favicon, Open Graph image, project media
scripts/og-image.mjs  renders the PNG images
```

### Updating a project

Edit its entry in `src/data/projects.ts`. Keep the rule the file states: copy facts from the project's repository, and only add a live link after checking that it responds.

## Deployment

Vercel builds the site from `main` on every push. `vercel.json` pins the framework to Astro, the build command and the `dist/` output folder.
