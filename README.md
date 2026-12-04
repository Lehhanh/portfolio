# Hanh Le — Portfolio

Personal portfolio built with [Astro](https://astro.build). Dark and light themes, an interactive terminal in the hero, and project case studies written in MDX.

Live: https://lehhanh.github.io/portfolio/

## Run it locally

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/
npm run build     # static site in dist/
npm run preview   # serve the built site
```

## Where things live

```
src/
  content/projects/   one .mdx file per project (frontmatter + case study text)
  content.config.ts   the project fields (category, priority, draft…)
  data/site.ts        name, tagline, links, about text, quick facts, "right now", skills
  components/         Header, Hero, Terminal, ProjectList, About, Skills, Contact, Footer
  pages/              index.astro (home), projects/[slug].astro (case studies)
  styles/global.css   colour tokens for the dark and light themes
  assets/             images (optimised at build time)
public/               favicon, CV and skill logos (public/logos/), served as-is
```

## Adding a project

1. Copy `src/content/projects/_template-testing.mdx` to a new file, e.g. `shop-e2e-tests.mdx`.
2. Fill in the frontmatter:
   - `category`: main area, `fullstack` | `testing` | `security` (decides the first badge)
   - `also`: extra areas it counts for in the filter, e.g. `[security]`
   - `priority`: lower shows first; leave gaps (10, 20, 30…) so you can slot projects in later
   - `caseStudy: false` if it has no write-up (the card then links to the demo or repo)
   - `draft: true` hides it while you work on it
3. Write the case study below the frontmatter in Markdown/MDX.

Filter buttons only appear for areas that have at least one published project, and the terminal's `projects` command reads the same list.

## Editing About and Skills

Everything is in `src/data/site.ts`; the components only loop over it.

- `facts`: the quick-facts rows. Each row is a list of `parts`, one per line, or shown as chips with `chips: true`.
- `now`: the "right now" card. `openToWork: false` hides the green badge.
- `skills`: groups of `{ name, logo }`. Put the SVG in `public/logos/` and set `logo` to its file name; add `invertOnDark: true` for black logos. One group can be `featured: true` (the large tile, with `tag` and `blurb`).

A skill becomes clickable ("N projects →") when its `name` matches a project's `tags` or `stack`. Clicking it filters the project list below.

## Deploy

Pushing to `main` runs `.github/workflows/pages-build-deployment.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository settings, Pages → Source must be set to **GitHub Actions**.

The site is served under `/portfolio/` (see `base` in `astro.config.mjs`). With a custom domain, set `base: '/'`.
