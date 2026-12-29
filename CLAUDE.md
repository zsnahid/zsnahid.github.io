# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```sh
npm install
npx astro dev --background   # http://localhost:4321; stop with `npx astro dev stop`
npm run build                # outputs to dist/; also validates post frontmatter
npm run preview              # serves dist/; may detach, stop with `npx astro preview stop`
```

There is no linter, test suite or `astro check` setup. `npm run build` is the only automated check, and it does not type-check.

## Deployment

Every push to `main` deploys to https://zsnahid.github.io through `.github/workflows/deploy.yml`. The repo is public. It is a root-level user site, so `astro.config.mjs` sets `site` but no `base`, and root-relative links such as `/blog/` work. GitHub Pages is static only: no server routes, and forms need an external service.

## Architecture

Static Astro site, currently the official `blog` template with its placeholder text, sample posts and styling still in place.

- **Posts:** `src/content/blog/*.{md,mdx}`, validated by the schema in `src/content.config.ts`. The file name becomes the post's `id` and its URL, `/blog/<id>/`. `heroImage` is a path relative to the post file, so images go in `src/assets/` for optimization, not `public/`. New frontmatter fields must be added to the schema.
- **No shared page shell:** each page assembles its own `<html>` from `BaseHead`, `Header` and `Footer`. `src/layouts/BlogPost.astro` is the only layout, used by posts and by `about.astro`, which passes it post-style props.
- **`BaseHead.astro`** goes in every page's `<head>`. It imports `global.css`, loads the font and sets the SEO tags. Its `image` prop sets the social image, but `BlogPost` doesn't pass `heroImage`, so every post currently shares the fallback image.
- **Fonts** use Astro's fonts API: declared in `astro.config.mjs`, loaded by `<Font>` in `BaseHead`, and used in CSS through the `cssVariable`. A new font needs all three.
- **Site title and description** live in `src/consts.ts` and are also used by the RSS feed.

## Design

`DESIGN.md` is the spec for the intended look (tokens, layout, components, voice). It is not implemented yet: the CSS in `global.css` and the components is the template's, so don't treat it as the design reference.

`reference/` holds screenshots of the Framer template the spec is based on, named `<page>-<desktop|tablet|mobile>.png` (1440, 1024 and 390px wide) and `state-*.png`. It is gitignored, so it may be missing from a fresh clone. The template's photos, logo and copy are someone else's work: use them as a visual guide only, never in the site.
