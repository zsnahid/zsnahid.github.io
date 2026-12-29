---
version: alpha
name: Perspective
description: >-
  Calm, personal editorial blog system. Warm paper background, condensed serif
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
    fontFamily: Instrument Serif
    fontWeight: 400
  headline-lg:
    fontFamily: Instrument Serif
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Instrument Serif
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
    fontFamily: Inter Display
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
  menu-mobile:
    fontFamily: Inter Display
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.015em
  md:
    headline-lg:
      fontFamily: Instrument Serif
      fontSize: 54px
      fontWeight: 400
      lineHeight: 1.1
      letterSpacing: -0.03em
    headline-md:
      fontFamily: Instrument Serif
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1.2
  sm:
    headline-lg:
      fontFamily: Instrument Serif
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.2
      letterSpacing: -0.03em
    headline-md:
      fontFamily: Instrument Serif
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
  card: 28px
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
  article-content-width: 575px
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
  surface-enter:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.44, 0, 0.34, 0.98)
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
  button-search:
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
    backgroundColor: transparent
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
  card-story:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    rounded: "{rounded.card}"
    padding: "{spacing.lg}"
  card-story-hover:
    borderColor: "{colors.primary}"
  card-category:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    rounded: "{rounded.card}"
    padding: "{spacing.xl}"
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

Perspective is a one-author blog that feels like a well-set printed page: personal, calm and unhurried. The author stays on the left and the stories scroll on the right, so every page reads as a person talking to you.

Four things carry the identity:

1. **Warm paper, not white.** Everything sits on one off-white background.
2. **Serif for voice, sans for information.** Condensed Instrument Serif speaks; Geist does the work.
3. **One blue.** It marks actions, icons and article titles. The dot on the "i" in the wordmark is the same blue.
4. **Thin lines, not shadows.** Structure comes from thin warm borders and generous space.

Color otherwise comes from photography. When a rule is missing, choose the quieter option.

## Colors

The palette is warm neutrals, cool navy-slate text and one saturated accent. The site has a single light theme.

- **Electric Blue (`primary`, #0B4FFF):** Primary buttons, category icons, article titles, next-story titles, card hover and field focus borders, and the reading progress bar. `primary-hover` (#336DFF) is the submit button's hover fill.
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

- **Instrument Serif (400):** Page headlines, section headings, category names and the 404 numeral. Never bold; size supplies the emphasis.
- **Geist (400, 500, 600):** Navigation, cards, body text, labels and buttons. 500 is for card titles; 600 is for the author's name.
- **Inter Display (400, 600):** Subheadings within articles, About page lists and the mobile menu.

| Token | Use |
| --- | --- |
| `headline-lg` | One page headline (`h1`) |
| `headline-md` | Section headings, category names, next-story title |
| `title-md` | Story card title |
| `article-heading` / `article-body` | Long-form reading only. Headings step down by level: 22px for `h2`, 20px for `h3`, 18px below that |
| `body-md` | Intros, category descriptions, main buttons |
| `body-sm` | Navigation, excerpts, bylines, form fields |
| `caption` | Copyright, opt-out note, photo credit, slash separators |

Desktop values are the default; `md` and `sm` hold tablet and mobile overrides. The page headline is largest on tablet (54px), where it has the full page width, and drops to 48px in the narrow desktop rail.

The 404 numeral is an oversized one-off, so `display-404` leaves its size open.

## Layout

### Desktop, 1200px and up

A centered container (1248px maximum) holds two columns split by a 1px vertical line:

- **Left rail, 400px, sticky:** Portrait or page image, headline, short text and often the newsletter form. It stays fixed 148px from the top as stories scroll.
- **Right column, 650px:** Sections, cards and the footer. The footer belongs to this column and does not span the page.

The line sits midway in the roughly 200px gap between columns. Articles use a 500px image rail and a 575px text column, keeping lines near 65 characters.

### Tablet, 810–1199px, and mobile, below 810px

- The layout becomes one column and a horizontal rule replaces the vertical line.
- Page margins are 48px on tablet and 16px on mobile.
- Navigation collapses to a round blue menu button; Search stays visible.
- On mobile, story cards stack with a full-width 200px image on top, and the date badge sits over the image's bottom-right corner.
- The newsletter form leaves the intro area and becomes a Linen panel above the footer, on every page except legal and 404.
- Articles run in one column: title, summary, metadata, image, text, share buttons, author details, next story, newsletter panel.
- The 404 page shows only the numeral, message and two buttons, centered, without the story list or footer.

### Rhythm

- 8px between title and excerpt, or between a field and its button
- 16px between a section heading and its first card
- 24px between cards, and inside story cards
- 96px between major sections
- 10px between gallery images

## Elevation & Depth

The interface is flat. Cards share the page color and are defined only by a 1px Sand border. Depth comes from tone: Paper, then Linen, then Sand. Fields always sit one step darker than whatever is behind them.

There are two exceptions:

- **Search dialog:** Paper, 16px radius, `0 20px 40px rgba(0, 0, 0, 0.2)` shadow, over a dark page overlay.
- **Footer wordmark:** An oversized logo whose lower half dissolves behind a translucent Paper layer with an 8px backdrop blur. Use this effect once per page.

## Shapes

Corners are soft, and the radius follows the size and role of the element.

Cards, photos, fields, Subscribe and the share buttons use squircle corners (`corner-shape: squircle`). A squircle cuts less off a corner than a circle does, so its radius is larger to look equally soft. Browsers without support get the round radius.

| Squircle | Round fallback | Use |
| --- | --- | --- |
| 7px | 4px | Article share buttons |
| 18px | 10px | Fields and the Subscribe button |
| 20px | 12px | Photos |
| 28px | 16px | Story and category cards |

These keep ordinary round corners:

| Radius | Use |
| --- | --- |
| 8px | Date badge |
| 16px | Panels and the search dialog |
| Full | Pill buttons (Search, outline and contact Submit), circular buttons (menu and social), portrait and story counts |

Interface icons are [Codicons](https://github.com/microsoft/vscode-codicons): thin outlines with soft corners, drawn on a 16px grid. Use them at 16px in buttons, 32px in category cards and 48px as a page or panel lead. Brand logos are [Simple Icons](https://simpleicons.org) at 16px.

## Motion & Micro-interaction

Motion is almost invisible: things fade, they do not travel.

- **Page load:** The two columns fade from transparent over 500ms, the right one 100ms after the left.
- **Scroll into view:** Story cards, category cards, gallery photos and the newsletter panel fade in as they enter from the bottom of the window. The fade follows the scroll position and finishes once 60% of the item is visible. Opacity only: nothing moves or scales. Headings, article text and the footer don't fade on scroll.
- **Hover:** Links turn Clay, card borders turn Blue, and outline buttons fill with Sand. Cards do not lift or scale.
- **Focus:** Contact form fields gain a 1px Blue border.
- **Reading progress:** On articles, a thin blue line along the header's lower edge tracks scroll position.

Both fades are plain CSS, so text never depends on JavaScript to become visible. Show content immediately under `prefers-reduced-motion`, in print, and in browsers without scroll-driven animations. **Recommendation:** Give links and buttons a visible 2px Blue `:focus-visible` outline.

## Voice & Content Strategy

- **Tone:** Friendly, direct and lightly playful, in the first person. "Hey! I'm Jorn." and "Luckily, my latest stories aren't missing." set the level. Avoid corporate phrasing.
- **Headlines:** Short, often two sentences: "Read. Learn. Build better websites."
- **Capitalization:** Title Case for section headings and story titles; sentence case for page headlines, descriptions and form labels. Button labels are mixed on the site ("View all", "Load More"). **Recommendation:** use sentence case for all of them.
- **Terminology:** Posts are "stories" in headings and counts ("8 stories").
- **Actions:** One to three plain words: "Subscribe", "View all", "Back home", "Let me know".
- **Reassurance:** Put a brief note under sign-up forms: "Only the good stuff. One click if you ever want out."
- **Metadata:** `by: Name / Category / 2 min read`, separated by pale slashes. Cards split dates into month and day; articles write them out ("June 29, 2026").
- **Emoji:** Fine as list markers on About and beside the Contact headline. Keep them out of navigation, cards and buttons.

## Components

### Header

A sticky 75px Paper bar with a thin line below. The wordmark and a small descriptor sit left; slash-separated links and the Search pill sit right. The current page's link is Blue. The mobile menu expands down from the header with 32px links, and the menu icon becomes a close icon.

### Section heading

A plain `headline-md` title, with no bullet. An outline button such as "View all" may sit at the far right.

### Story card

Three parts in a row: date badge, text, and a 150px-wide image. The title and excerpt are each cut off after two lines; on mobile the excerpt gets three. The byline sits at the bottom. The whole card is one link.

### Date badge

A 50×54px outlined tile with the month on a Sand strip and the day below. On mobile it overlays the card image's bottom-right corner, with a near-white (#FCFCFC) fill behind the day.

### Category card

Two per row on desktop, 24px apart. A blue icon sits at the top, with a serif name and two-line description at the bottom. The Categories page adds an outlined story count at the top right, which fills on card hover.

### Buttons

- **Primary:** Blue with near-white text. Subscribe is a rectangle with the same corners as its field; the contact form's Submit is a larger pill.
- **Outline:** Transparent pill with a Sand border and Mist label, for secondary actions.
- **Search:** Linen pill with an icon and label.
- **Social:** 44px Linen circles with Slate icons.

### Forms

- **Newsletter:** A Linen field and Subscribe button side by side, 8px apart, with the opt-out note below. In the Linen panel above the footer they stack instead, with 48px padding (24px on mobile) and a field and button about 458px wide.
- **Contact:** A Linen panel with 96px padding and Sand fields. Labels sit 10px above fields, and rows are 32px apart.
- **Errors (this blog's addition):** Error and success states were not observed on the site. An invalid field gets a #B3261E border with a short message in the same color below it. Form status is plain Slate text under the button.

### Article

On desktop, a tall image with the photo credit overlaid stays in the left rail, with the author's details below. On the right come the blue title, Mist summary, metadata, rule and text. Share buttons, the next story and a newsletter panel follow. On tablet and mobile, the image moves below the metadata and the author's details follow the share buttons.

### Search dialog

A 500px dialog with a borderless field above a list of results. The live site uses white, Inter and neutral grays, and shows each result's path. This blog restyles it with Geist, Paper and Sand, and shows the title, category and description, with the active row in Sand.

### Footer

The blurred wordmark, a one-line description, social buttons, two columns of links, then a rule with copyright and legal links.

## Do's and Don'ts

- Do keep Paper as the background, and use Linen or Sand to add tone.
- Do reserve blue for actions, active states, icons and article titles.
- Do keep the left rail focused on one image, one headline and one action.
- Do let photography supply any extra color.
- Don't add shadows, gradients or lift effects to cards.
- Don't set Instrument Serif in bold, or use it for body text, buttons or labels.
- Don't use pure white for page surfaces.
- Don't use Mist or Clay for small text that readers depend on.
- Don't add a second accent color.
- Don't run article or legal text wider than 575px at any screen size.
