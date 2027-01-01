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

```sh
npm run check                # type-check with astro check
npm test                     # Playwright, against the existing dist/: run a build first
npx playwright test -g "progress bar"   # one test, by name
```

The tests in `tests/` use the installed Google Chrome and read posts from the site itself, so they shouldn't name particular posts. There is no linter.

## Deployment

Every push to `main` deploys to https://zsnahid.github.io through `.github/workflows/deploy.yml`, but only if the type check and tests pass. The repo is public. It is a root-level user site, so `astro.config.mjs` sets `site` but no `base`, and root-relative links such as `/blog/` work. GitHub Pages is static only: no server routes, and forms need an external service.

## Architecture

Static Astro site implementing `DESIGN.md`. Personal details, page copy, photos, legal pages and sample posts are still placeholders.

- **Site details:** `src/consts.ts` holds the title, author, social links and the newsletter form's endpoint. While `NEWSLETTER_FORM_ACTION` is empty, `src/scripts/forms.ts` blocks the form's submission and says nothing was sent. The form is hidden while `SHOW_NEWSLETTER_FORM` is `false`, which also skips its tests.
- **Posts:** `src/content/blog/*.{md,mdx}`, validated by the schema in `src/content.config.ts`. The file name becomes the post's `id` and its URL, `/blog/<id>/`. `heroImage` only appears in link previews, not on the site. It is a path relative to the post file, so images go in `src/assets/` for optimization, not `public/`. Read posts through `src/lib/posts.ts`, which sorts them and builds URLs and reading times.
- **Categories:** defined only in `src/lib/categories.ts`. Its keys are the allowed `category` frontmatter values and the `/categories/<slug>/` URLs. There is no `/categories/` index page: `ArticleList.astro`, used by Home and the category pages, puts the category links above the articles and features the newest one.
- **Category figures:** `src/figures/*.js`, one per category, named by `figure` in `categories.ts`. They are in the format of the `/hairline-create` skill, so check changes with its `look.mjs`. `src/scripts/figure.ts` loads only the one a page needs, gives it the globals it expects, and plays its tour once. `src/scripts/hairline-engine.js` is a copy of the skill's `kernel.js`: don't edit it, and keep its license comment.
- **Page shell:** every page uses `src/layouts/Page.astro`, which has a sticky left rail (`slot="rail"`, usually filled by `Rail.astro`) and a right column that ends with the footer, which includes the newsletter form when it is shown. `Article.astro` and `Legal.astro` build on it.
- **Search:** `SearchField.astro`, in the header, fetches `/search.json`, generated at build by `src/pages/search.json.ts`.
- **Reading progress:** `ReadingProgress.astro`, in the header on articles. `src/scripts/reading.ts` works out where the text ends and remembers finished articles in `localStorage` (`read:<path>`); `src/scripts/finish.ts` places the end mark, and `src/scripts/ink.ts` draws the drop that becomes it. To see it again, clear that key.
- **Icons:** `src/lib/icons.ts` imports SVGs from `@vscode/codicons` (interface) and `simple-icons` (brands), which are inlined at build time. To add one, import it there. Codicons require the credit on the terms page; keep the credits there when replacing that page's placeholder text.
- **Fonts:** Astro's fonts API downloads them from Google at build time, so builds need network access. A new font is declared in `astro.config.mjs`, loaded by `<Font>` in `BaseHead.astro`, and used through its `cssVariable`.
- **Motion:** shared curves, the page transition, `.enter` (on load, timed by `--delay`) and `.reveal` (on scroll, marked by `src/scripts/reveal.ts`) are in `src/styles/motion.css`. `<Section delay={…}>` makes a section and its first list enter on load; without it they fade in on scroll. `--delay` is inherited, so a nested `.enter` needs its own.
- **CSS minifier:** it merges `animation-timeline` into the `animation` shorthand, which browsers reject. Keep `animation-timeline` in a separate rule, as in `Header.astro`, and check scroll effects in a production build.

## Design

`CONTEXT.md` is the glossary the user gives feedback with. Read it before acting on design feedback, use its names in replies, and update it when a part is added, renamed or removed.

`DESIGN.md` is the spec. Its tokens are CSS variables in `src/styles/global.css`, along with the Markdown (`.prose`) styles. Breakpoints are 810px and 1200px.

`reference/` holds screenshots of the Framer template the spec is based on, named `<page>-<desktop|tablet|mobile>.png` (1440, 1024 and 390px wide) and `state-*.png`. It is gitignored, so it may be missing from a fresh clone. The template's photos, logo and copy are someone else's work: use them as a visual guide only, never in the site.
