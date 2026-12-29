---
version: alpha
name: Perspective
description: >-
  Calm, personal editorial blog system. Warm paper background, high-contrast serif
  headlines, neutral grotesque text, thin borders and one electric blue accent.
colors:
  primary: "#0B4FFF"
  primary-hover: "#336DFF"
  on-primary: "#FCFCFC"
  secondary: "#374557"
  tertiary: "#A18A6F"
  surface: "#FAF9F5"
  surface-translucent: "#FAF9F599"
  surface-container: "#F0EFE9"
  surface-container-high: "#E9E7DD"
  on-surface: "#041626"
  on-surface-variant: "#374557"
  on-surface-muted: "#748296"
  outline: "#E9E7DD"
  divider-vertical: "#A18A6F33"
typography:
  display-404:
    fontFamily: Oranienbaum
    fontWeight: 400
  headline-lg:
    fontFamily: Oranienbaum
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Oranienbaum
    fontSize: 38px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0em
  title-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
  article-heading:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.4px
  article-body:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.4px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
  caption:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17.2px
  code-block:
    fontFamily: JetBrains Mono
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  menu-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.015em
  md:
    headline-lg:
      fontFamily: Oranienbaum
      fontSize: 54px
      fontWeight: 400
      lineHeight: 1.1
      letterSpacing: -0.03em
    headline-md:
      fontFamily: Oranienbaum
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1.2
  sm:
    headline-lg:
      fontFamily: Oranienbaum
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.2
      letterSpacing: -0.03em
    headline-md:
      fontFamily: Oranienbaum
      fontSize: 28px
      fontWeight: 400
      lineHeight: 1.2
    title-md:
      fontFamily: Geist
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.3
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  photo: 20px
  control: 18px
  share: 7px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 24px
  xl: 28px
  2xl: 32px
  3xl: 48px
  4xl: 96px
  page-margin: 48px
  page-top: 148px
  container-max: 1248px
  rail-width: 400px
  content-width: 650px
  article-rail-width: 500px
  article-content-width: 650px
  header-height: 75px
  sm-page-margin: 16px
  sm-page-top: 120px
  sm-header-height: 65px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.44, 0, 0.56, 1)
  field-focus:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.44, 0, 0.56, 1)
  scroll-fade:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.44, 0, 0.34, 0.98)
  page-exit:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.96, -0.05, 0.3, 1)
  page-enter:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.96, -0.05, 0.3, 1)
components:
  header:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    height: "{spacing.header-height}"
    padding: 0px 48px
  nav-link:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
  nav-link-hover:
    textColor: "{colors.tertiary}"
  field-search:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 20px
    height: 42px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.control}"
    height: 48px
    width: 120px
  button-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: 40px
    height: 54px
    width: 200px
  button-submit-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    borderColor: "{colors.outline}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 16px
    height: 42px
  button-outline-hover:
    backgroundColor: "{colors.surface-container-high}"
  button-menu:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 40px
  card-article:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    rounded: "{rounded.none}"
    padding: 24px 0px
  card-article-hover:
    borderColor: "{colors.primary}"
  card-category:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    rounded: "{rounded.none}"
    padding: 28px 0px
    height: 250px
  card-category-hover:
    borderColor: "{colors.primary}"
  date-badge:
    borderColor: "{colors.outline}"
    textColor: "{colors.on-surface-muted}"
    rounded: "{rounded.sm}"
    width: 50px
    height: 54px
  date-badge-month:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface-variant}"
    height: 20px
  input-newsletter:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.control}"
    padding: 12px 12px 12px 16px
    height: 48px
  panel:
    backgroundColor: "{colors.surface-container}"
    rounded: "{rounded.xl}"
    padding: "{spacing.4xl}"
  input-panel:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.control}"
    padding: "{spacing.md}"
    height: 44px
  input-panel-focus:
    borderColor: "{colors.primary}"
  button-social:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.full}"
    size: 44px
  reading-progress:
    backgroundColor: "{colors.primary}"
    height: 2px
---

# Perspective

Derived from the live [Perspective Framer template](https://perspective-template.framer.website/), observed December 2026. Values come from its published CSS and rendered styles. Points marked **Recommendation** are not on the site.

## Overview

Perspective is a one-author blog that feels like a well-set printed page: personal, calm and unhurried. The author stays on the left and the articles scroll on the right, so every page reads as a person talking to you.

Four things carry the identity:

1. **Warm paper, not white.** Everything sits on one off-white background.
2. **Serif for voice, sans for information.** Oranienbaum speaks; Geist does the work.
3. **One blue.** It marks actions, icons and article titles.
4. **Thin lines, not shadows.** Structure comes from thin warm borders and generous space.

Color otherwise comes from photography. When a rule is missing, choose the quieter option.

## Colors

The palette is warm neutrals, cool navy-slate text and one saturated accent. The site has a single light theme.

- **Electric Blue (`primary`, #0B4FFF):** Primary buttons, category icons, article titles, next-article titles, card hover and field focus borders, and the reading progress bar. `primary-hover` (#336DFF) is the submit button's hover fill.
- **Midnight Ink (`on-surface`, #041626):** Headlines, card titles, navigation and typed input.
- **Slate (`secondary` / `on-surface-variant`, #374557):** Article text, form labels, category names and social icons.
- **Mist (`on-surface-muted`, #748296):** Excerpts, bylines, placeholders, footer links and outline button labels.
- **Clay (`tertiary`, #A18A6F):** Text link hover. At 20% opacity it draws the column divider between the left rail and the content.
- **Paper (`surface`, #FAF9F5):** Page, header and cards.
- **Linen (`surface-container`, #F0EFE9):** Search pill, newsletter field, social buttons and large panels.
- **Sand (`surface-container-high`, #E9E7DD):** Fields inside panels, the month strip, and outline button hover. The same value is the `outline` for borders and horizontal rules.

### Contrast

| Pair | Ratio | WCAG AA, normal text |
| --- | --- | --- |
| Ink on Paper | 17.4:1 | Pass |
| Slate on Paper | 9.3:1 | Pass |
| Blue on Paper | 5.6:1 | Pass |
| White on Blue | 5.7:1 | Pass |
| White on hover blue | 4.3:1 | Fail |
| Mist on Paper | 3.7:1 | Fail |
| Mist on Linen | 3.4:1 | Fail |
| Mist on Sand | 3.2:1 | Fail |
| Clay on Paper | 3.1:1 | Fail |

**Recommendation:** Mist is used on the site at 12–16px, below AA. This blog darkens Mist to #596577, which passes AA on Paper, Linen and Sand (5.6, 5.1 and 4.8:1).

## Typography

- **Oranienbaum (400):** Page headlines, section headings, category names and the 404 numeral. Never bold; size supplies the emphasis. (This blog's choice: the template uses Instrument Serif, which is narrower. Oranienbaum has a single weight.)
- **Geist (400, 500, 600, with italics):** Navigation, cards, body text, subheadings within articles, labels and buttons. 500 is for card titles; 600 is for subheadings and the current section in the article outline. (This blog's choice: the template uses Inter Display for subheadings, About page lists and the mobile menu.)
- **JetBrains Mono (400, 700, with italics):** Code blocks and inline code. Bold and italic come from syntax highlighting.

| Token | Use |
| --- | --- |
| `headline-lg` | One page headline (`h1`) |
| `headline-md` | Section headings, category names, next-article title |
| `title-md` | Article card title |
| `article-heading` / `article-body` | Long-form reading only. Headings step down by level: 22px for `h2`, 20px for `h3`, 18px below that |
| `code-block` | Code blocks in articles. Inline code is 85% of the text around it |
| `body-md` | Intros, category descriptions, main buttons |
| `body-sm` | Navigation, excerpts, bylines, form fields, the article outline |
| `caption` | Copyright, opt-out note, photo credit, slash separators |

Desktop values are the default; `md` and `sm` hold tablet and mobile overrides. The page headline is largest on tablet (54px), where it has the full page width, and drops to 48px in the narrow desktop rail.

The 404 numeral is an oversized one-off, so `display-404` leaves its size open.

## Layout

### Desktop, 1200px and up

A centered container (1248px maximum) holds two columns split by a 1px vertical line:

- **Left rail, 400px, sticky:** Portrait or page image, headline, short text and often the newsletter form. It stays fixed 148px from the top as articles scroll.
- **Right column, 650px:** Sections, cards and the footer. The footer belongs to this column and does not span the page.

The line sits midway in the roughly 200px gap between columns and runs from the header to the bottom of the page. Articles use a 500px image rail and a text column of up to 650px, with a gap of about 100px. On tablet and mobile, article text fills the page between its margins.

### Tablet, 810–1199px, and mobile, below 810px

- The layout becomes one column and a horizontal rule, running from one screen edge to the other, replaces the vertical line.
- Page margins are 48px on tablet and 16px on mobile.
- Navigation collapses to a round blue menu button; Search stays visible.
- On mobile, article cards stack with a full-width 200px image on top, and the date badge sits over the image's bottom-right corner.
- The newsletter form leaves the intro area and becomes a Linen panel above the footer, on every page except legal and 404.
- Articles run in one column: title, summary, metadata, image, text, share buttons, next article, newsletter panel.
- The 404 page shows only the numeral, message and two buttons, centered, without the article list or footer.

### Rhythm

- 8px between title and excerpt, or between a field and its button
- 16px between a section heading and its first card
- No space between cards: one line separates neighbours. 24px above and below an article card's content, and none at its sides
- 96px between major sections
- 10px between gallery images

## Elevation & Depth

The interface is flat. Cards share the page color and are separated only by 1px Sand lines. Depth comes from tone: Paper, then Linen, then Sand. Fields always sit one step darker than whatever is behind them.

There are two exceptions:

- **Search results:** Paper, Sand border, 16px radius, `0 20px 40px rgba(0, 0, 0, 0.12)` shadow. The page behind stays as it is.
- **Footer wordmark:** An oversized logo whose lower half dissolves behind a translucent Paper layer with an 8px backdrop blur. Use this effect once per page.

## Shapes

Except on cards, corners are soft, and the radius follows the size and role of the element.

Photos, fields, Subscribe and the share buttons use squircle corners (`corner-shape: squircle`). A squircle cuts less off a corner than a circle does, so its radius is larger to look equally soft. Browsers without support get the round radius.

| Squircle | Round fallback | Use |
| --- | --- | --- |
| 7px | 4px | Article share buttons |
| 18px | 10px | Fields and the Subscribe button |
| 20px | 12px | Photos |

Article and category cards have sharp corners. These parts keep ordinary round corners:

| Radius | Use |
| --- | --- |
| 8px | Date badge |
| 16px | Panels and the search results |
| Full | The search field, pill buttons (outline and contact Submit), circular buttons (menu and social), portrait and article counts |

Interface icons are [Codicons](https://github.com/microsoft/vscode-codicons): thin outlines with soft corners, drawn on a 16px grid. Use them at 16px in buttons, 32px in category cards and 48px as a page or panel lead. Brand logos are [Simple Icons](https://simpleicons.org) at 16px.

## Motion & Micro-interaction

Motion is quiet and brief: parts rise a short way into place as they fade in, one after another. Values were measured from the template's published code and its running pages. Springs are given as stiffness/damping with a mass of 1, and are written in CSS as sampled `linear()` curves in `src/styles/motion.css`.

- **Page transition:** The old page drops 60px and fades out over 800ms, cleared by a soft wipe from top to bottom. The new page fades in over 600ms behind the same wipe. The header doesn't move.
- **Entry:** Parts rise 20px (images and the 404 numeral 40px) while fading in, on a 300/60 spring that settles in about 1.1s. The left rail goes first: image at 0s, headline at 0.1s (0.2s under a lead image), intro 0.1s later, newsletter form at 0.3s. The content column follows: section heading at 0.65s, first card at 0.75s, then a card every 0.09s. On desktop, About's intro also enters line by line, 75ms apart.
- **Article entry:** On desktop, the image, then the article outline (0.2s), title (0.65s), summary, metadata, rule and text, 0.1s apart. In one column, the title comes first and the image at 0.3s.
- **Column divider:** Does not animate.
- **Header:** Does not animate when a page opens.
- **Scroll into view:** Everything after the first section (headings, cards, gallery photos, the newsletter panel) fades in over 800ms the first time it enters the window. Opacity only, and it doesn't repeat.
- **Hover:** Links turn Clay over 200ms. The lines around a card turn Blue, and outline, social and share buttons fill with Sand, on a 400ms spring with a slight bounce. The article count fills with Linen. Pointing at a date badge swaps the month and day for the year. Cards do not lift or scale.
- **Mobile menu:** Unrolls from under the header over 400ms and rolls back up; the icon's lines turn on a 500/60 spring.
- **Search field:** Widens to the left over 400ms, on the mobile menu's curve, and narrows the same way; the nav links slide to make room. Results fade in over 200ms, and their height eases to fit new ones.
- **Focus:** Form fields gain a 1px Blue border over 300ms.
- **Reading progress:** On articles, a thin blue line along the header's lower edge tracks scroll position, trailing slightly behind it.

Under `prefers-reduced-motion`, in print and without JavaScript, content is simply visible. Browsers without cross-document view transitions (Firefox) load the next page directly, then play the entry. **Recommendation:** Give links and buttons a visible 2px Blue `:focus-visible` outline.

## Voice & Content Strategy

- **Tone:** Friendly, direct and lightly playful, in the first person. "Hey! I'm Jorn." and "Luckily, my latest stories aren't missing." set the level. Avoid corporate phrasing.
- **Headlines:** Short, often two sentences: "Read. Learn. Build better websites."
- **Capitalization:** Title Case for section headings and article titles; sentence case for page headlines, descriptions and form labels. Button labels are mixed on the site ("View all", "Load More"). **Recommendation:** use sentence case for all of them.
- **Terminology:** Posts are "articles" in headings and counts ("8 articles").
- **Actions:** One to three plain words: "Subscribe", "View all", "Back home", "Let me know".
- **Reassurance:** Put a brief note under sign-up forms: "Only the good stuff. One click if you ever want out."
- **Metadata:** `Category / 2 min read`, separated by pale slashes. No author name, since the blog has one writer. Cards split dates into month and day; articles write them out ("June 29, 2026").
- **Emoji:** Fine as list markers on About and beside the Contact headline. Keep them out of navigation, cards and buttons.

## Components

### Header

A sticky 75px Paper bar with a thin line below. The wordmark and a small descriptor sit left; slash-separated links and the Search pill sit right. On desktop both ends line up with the outer edges of the two columns. The current page's link is Blue. The mobile menu expands down from the header with 32px links, and the menu icon becomes a close icon.

### Section heading

A plain `headline-md` title, with no bullet. An outline button such as "View all" may sit at the far right.

### Article card

Three parts in a row: date badge, text, and a 150px-wide image. The title and excerpt are each cut off after two lines; on mobile the excerpt gets three. The byline sits at the bottom. The whole card is one link. Cards in a list are joined: a single line separates neighbours, the outside of the group has no border, and every corner is sharp. The content runs the full width of the column, with no side padding. On hover, the lines above and below a card turn Blue.

### Date badge

A 50×54px outlined tile with the month on a Sand strip and the day below. On mobile it overlays the card image's bottom-right corner, with a near-white (#FCFCFC) fill behind the day.

### Category card

Two per row on desktop, joined like article cards, with a vertical line between the columns and 28px on each side of it. The outer sides have no padding. A blue icon sits at the top, with a serif name and two-line description at the bottom. The Categories page adds an outlined article count at the top right, which fills on card hover.

### Buttons

- **Primary:** Blue with near-white text. Subscribe is a rectangle with the same corners as its field; the contact form's Submit is a larger pill.
- **Outline:** Paper pill with a Sand border and Mist label, for secondary actions.
- **Social:** 44px Linen circles with Slate icons.

### Forms

- **Newsletter:** A Linen field and Subscribe button side by side, 8px apart, with the opt-out note below. In the Linen panel above the footer they stack instead, with 48px padding (24px on mobile) and a field and button about 458px wide.
- **Contact:** A Linen panel with 96px padding and Sand fields. Labels sit 10px above fields, and rows are 32px apart.
- **Errors (this blog's addition):** Error and success states were not observed on the site. An invalid field gets a #B3261E border with a short message in the same color below it. Form status is plain Slate text under the button.

### Article

On desktop, a tall image with the photo credit overlaid stays in the left rail, with the article outline below: "In this article" and a link to each main heading in Mist, along a 2px Sand line. The section being read is Blue and semibold, and its part of the line is Blue. The mark rolls like a notched wheel: it springs from link to link with a slight bounce (420/29) and lights up every section it passes, at most 24 a second. The image gives up height to fit it, and a very long outline scrolls. Articles without main headings have no outline. On the right come the blue title, Mist summary, metadata, rule and text. Share buttons, the next article and a newsletter panel follow. On tablet and mobile, the image moves below the metadata and there is no outline.

### Search field

A 110px Linen pill with an icon and the word "Search". Clicking it widens it in place: to 360px on tablet and desktop, and across the header, over the wordmark, on mobile. It then has a Blue border and a close button. Results drop down just below the header at the same width, showing the title, category and description, with the active row in Sand. A click outside, Esc or the close button narrows it again and clears it. (This blog's choice: the template opens a dialog over a darkened page.)

### Footer

The blurred wordmark, a one-line description, social buttons, two columns of links, then a rule with copyright and legal links.

## Do's and Don'ts

- Do keep Paper as the background, and use Linen or Sand to add tone.
- Do reserve blue for actions, active states, icons and article titles.
- Do keep the left rail focused on one image, one headline and one action.
- Do let photography supply any extra color.
- Don't add shadows, gradients or lift effects to cards.
- Don't set Oranienbaum in bold, or use it for body text, buttons or labels.
- Don't use pure white for page surfaces.
- Don't use Mist or Clay for small text that readers depend on.
- Don't add a second accent color.
- Don't run article text wider than 650px on desktop, or legal text wider than 575px.
