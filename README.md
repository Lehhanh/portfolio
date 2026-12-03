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
  data/site.ts        name, tagline, links, about text, skills
  components/         Header, Hero, Terminal, ProjectList, About, Skills, Contact, Footer
  pages/              index.astro (home), projects/[slug].astro (case studies)
  styles/global.css   colour tokens for the dark and light themes
  assets/             images (optimised at build time)
public/               favicon and CV, served as-is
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

## Deploy

Pushing to `main` runs `.github/workflows/pages-build-deployment.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository settings, Pages → Source must be set to **GitHub Actions**.

The site is served under `/portfolio/` (see `base` in `astro.config.mjs`). With a custom domain, set `base: '/'`.
