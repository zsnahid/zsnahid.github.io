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
  surface: "#FAF9F5"
  surface-container: "#F0EFE9"
  on-surface: "#374557"
  on-surface-muted: "#596577"
  outline: "#F0EFE9"
  error: "#B3261E"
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
  section-gap: 96px
  page-margin: 48px
  page-top: 148px
  container-max: 1248px
  rail-width: 400px
  content-width: 650px
  header-height: 75px
  sm-page-margin: 16px
  sm-page-top: 120px
  sm-section-gap: 48px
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
  field-search:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 20px
    height: 42px
  button-text:
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    height: 44px
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    borderColor: "{colors.outline}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 16px
    height: 42px
  button-outline-hover:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  card-article:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    rounded: "{rounded.none}"
    padding: 24px 0px
  date-badge:
    borderColor: "{colors.outline}"
    textColor: "{colors.on-surface-muted}"
    rounded: "{rounded.sm}"
    width: 50px
    height: 54px
  date-badge-month:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    height: 20px
  input-newsletter:
    textColor: "{colors.on-surface}"
    borderColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 0px 96px 0px 0px
    height: 48px
  button-social:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 44px
  button-share:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.share}"
    size: 44px
  reading-progress:
    backgroundColor: "{colors.primary}"
    height: 2px
---

# Perspective

Derived from the live [Perspective Framer template](https://perspective-template.framer.website/), observed December 2026. The first values came from its published CSS and rendered styles. The blog has since moved away from it in places: where this file says "this blog's choice" or "this blog's addition", the template differs. Everything else describes the blog as it is.

## Overview

Perspective is a one-author blog that feels like a well-set printed page: personal, calm and unhurried. On a wide screen, what the page is about stays on the left and the reading scrolls on the right.

Four things carry the identity:

1. **Warm paper, not white.** Everything sits on one off-white background.
2. **Serif for voice, sans for information.** Oranienbaum speaks; Geist does the work.
3. **One blue.** It marks actions, active states and the way to the next article.
4. **Thin lines, not shadows.** Structure comes from thin warm borders and generous space.

Any other color comes from photos: the lead image on All articles, and pictures inside articles. When a rule is missing, choose the quieter option.

## Colors

The palette is warm neutrals, cool navy-slate text and one saturated accent. The site has a single light theme.

- **Electric Blue (`primary`, #0B4FFF):** Subscribe, the one bright part of a category figure, the current category and article section, next-article titles, links and the quote line in article text, focus borders and outlines, the newsletter form's flourish, the skip link, the reading progress bar and the end mark. `primary-hover` (#336DFF) is the template's hover fill for blue buttons, which this blog doesn't use at the moment.
- **Slate (`on-surface`, #374557):** Headlines, article titles, card titles, category links, article text and metadata, the tagline, typed input, and social and share icons. (This blog's choice: the template sets headlines in a darker navy.)
- **Mist (`on-surface-muted`, #596577):** Intros, summaries, excerpts, bylines, placeholders, the category icons, dates and reading times in the article list, footer text and links, the newsletter form's line, the outlines of category figures, outline button labels and text link hover. (This blog's choice: the template's Mist is a lighter #748296.)
- **Paper (`surface`, #FAF9F5):** Page, header, cards and search results.
- **Linen (`surface-container`, #F0EFE9):** Search pill, social and share buttons, the avatar's circle, the date badge's month strip, code in articles, the 404 page's button, outline button hover and the active search result. The same value is the `outline` for borders, horizontal rules and the column divider. (This blog's choice: the template uses a darker #E9E7DD for borders and hover, and a grey column divider.)
- **Error red (`error`, #B3261E):** Form errors only.

### Contrast

| Pair | Ratio | WCAG AA, normal text |
| --- | --- | --- |
| Slate on Paper | 9.3:1 | Pass |
| Blue on Paper | 5.6:1 | Pass |
| Paper on Blue | 5.6:1 | Pass |
| White (`on-primary`) on Blue | 5.7:1 | Pass |
| White on hover blue | 4.3:1 | Fail |
| Mist on Paper | 5.6:1 | Pass |
| Mist on Linen | 5.1:1 | Pass |
| Error red on Paper | 6.2:1 | Pass |

Mist is used at 12–16px, where the template's #748296 fails AA (3.7:1 on Paper). That is why this blog darkens it.

## Typography

- **Oranienbaum (400):** The wordmark (34px), page headlines, article titles, section headings, the titles of the featured and next articles, the newsletter form's headline, the portrait's initials and the 404 numeral. Never bold; size supplies the emphasis. (This blog's choice: the template uses Instrument Serif, which is narrower. Oranienbaum has a single weight.)
- **Geist (400, 500, 600, with italics):** Category links, cards, body text, subheadings within articles, labels and buttons. 500 is for card and row titles and Subscribe; 600 is for subheadings, bold article text, and the outline's heading and current section. (This blog's choice: the template uses Inter Display for subheadings.)
- **JetBrains Mono (400, 700, with italics):** Code blocks and inline code. Bold and italic come from syntax highlighting.

| Token | Use |
| --- | --- |
| `headline-lg` | The page headline or article title (`h1`), and the featured article title. On Home and category pages, where the featured article leads, the page headline is 28px instead |
| `headline-md` | Section headings, next-article title, empty state headline |
| `title-md` | Article card title, "Meanwhile, in other categories" |
| `article-heading` / `article-body` | Long-form reading only. Headings step down by level: 22px for `h2`, 20px for `h3`, 18px below that |
| `code-block` | Code blocks in articles. Inline code is 85% of the text around it |
| `body-md` | Intros, article summaries, the newsletter form |
| `body-sm` | Category links, excerpts, bylines, metadata, dates and reading times, search, outline buttons, form messages, the article outline, footer text |
| `caption` | Tagline, copyright and legal links, the figure's read-out, the search result count |

Desktop values are the default; `md` and `sm` hold tablet and mobile overrides. On All articles and legal pages, the page headline is largest on tablet (54px), where it has the full page width, and drops to 48px in the narrow desktop rail. On Home and category pages it is 28px at every size, like the newsletter form's headline.

The 404 numeral is an oversized one-off, so `display-404` leaves its size open. It is 200px on desktop, and 40% of the window's width below that, between 180px and 360px.

## Layout

### Desktop, 1200px and up

A centered container (1248px maximum) holds two columns split by a 1px vertical line:

- **Left rail, 400px, sticky:** The portrait, lead image or category figure, then the headline and a short text. On articles it holds only the article outline. It stays 148px from the top as the right column scrolls. In windows under 700px tall it scrolls with the page instead (under 540px on articles), so nothing is cut off.
- **Right column, 650px (600px at the narrowest):** Sections, cards and the footer. The footer belongs to this column and does not span the page.

The line sits midway in the gap between columns, which is 198px and shrinks in narrower windows, and runs from the header to the bottom of the page. It is in the same place on every page, articles included. On tablet and mobile, article text fills the page between its margins.

### Tablet, 810–1199px, and mobile, below 810px

- The layout becomes one column and a horizontal rule, running from one screen edge to the other, replaces the vertical line. Articles and the 404 page have no such rule.
- Page margins are 48px on tablet and 16px on mobile.
- Articles run in one column: title, summary, metadata, text, share buttons, next article. The article outline and the rule above the text are hidden.
- The 404 page shows only the header, numeral, message and one button, centered, without the article list or footer.

### Rhythm

- 8px between title and excerpt, or between a field and its button
- 16px between a section heading and its first card
- No space between cards: one line separates neighbours. 24px above and below the content of an article card, 32px in the featured article, 20px in an article row, and none at the sides
- 96px between major sections and above the footer, or 48px on mobile

## Elevation & Depth

The interface is flat. Cards share the page color and are separated only by 1px Linen lines. Depth comes from tone: Paper, then Linen. The search field sits one step darker than the header behind it.

There is one exception:

- **Search results:** Paper, Linen border, 16px radius, `0 20px 40px rgba(0, 0, 0, 0.12)` shadow. The page behind stays as it is.

## Shapes

Except on cards, corners are soft, and the radius follows the size and role of the element.

Photos, the skip link and the share buttons use squircle corners (`corner-shape: squircle`). A squircle cuts less off a corner than a circle does, so its radius is larger to look equally soft. Browsers without support get the round radius.

| Squircle | Round fallback | Use |
| --- | --- | --- |
| 7px | 4px | Article share buttons |
| 18px | 10px | The skip link |
| 20px | 12px | Photos |

Article cards and article rows have sharp corners. These parts keep ordinary round corners:

| Radius | Use |
| --- | --- |
| 4px | Inline code |
| 8px | Date badge |
| 10px | The active search result |
| 12px | Code blocks |
| 16px | The search results |
| Full | The search field, outline buttons, the circular social buttons and portrait |

Interface icons are [Codicons](https://github.com/microsoft/vscode-codicons): thin outlines with soft corners, drawn on a 16px grid. Use them at 16px in buttons and the article list. Brand logos are [Simple Icons](https://simpleicons.org) at 16px.

## Motion & Micro-interaction

Motion is quiet and brief: parts rise a short way into place as they fade in, one after another. Values were measured from the template's published code and its running pages. Springs are given as stiffness/damping with a mass of 1, and are written in CSS as sampled `linear()` curves in `src/styles/motion.css`.

- **Page transition:** The old page drops 60px and fades out over 800ms, cleared by a soft wipe from top to bottom. The new page fades in over 600ms behind the same wipe. The header doesn't move. Going back or forward plays the entry again.
- **Entry:** Parts rise 20px (images and the 404 numeral 40px) while fading in, on a 300/60 spring that settles in about 1.1s. The left rail goes first: image at 0s, headline at 0.1s (0.2s under a lead image), intro 0.1s later. The content column follows: section heading or category links at 0.65s, first card at 0.75s, then a card every 0.09s.
- **Article entry:** Title, summary, metadata, rule (desktop only) and text, 0.1s apart, with the article outline at 0.2s.
- **Category figure:** Plays its tour once after the entry, about ten seconds, then moves only under the pointer. Under `prefers-reduced-motion` it doesn't play, and answers the pointer without moving in between.
- **Column divider:** Does not animate.
- **Header:** Does not animate when a page opens.
- **Scroll into view:** Articles after the eighth in a list fade in over 800ms the first time they enter the window. Opacity only, and it doesn't repeat.
- **Hover:** Links turn Mist over 200ms, or Slate if they already rest in Mist. Links in article text stay Blue and their underline thickens to 2px. Subscribe turns Slate. Outline buttons fill with Linen on a 400ms spring with a slight bounce, and their labels turn Slate. The search field and the social and share buttons are already Linen, so their icons and text turn Mist instead. Pointing at a date badge swaps the month and day for the year. Article rows open over 400ms, without a bounce, to show the excerpt; so do rows reached with the keyboard. Touch screens keep them closed. The featured article's title turns Mist. Article cards have no hover effect of their own.
- **Search field:** Widens to the left over 400ms without a bounce, and narrows the same way. Results fade in over 200ms, and their height eases to fit new ones.
- **Focus:** Links and buttons get a 2px Blue outline when reached with the keyboard, around the whole card or row for an article. The search field gains a 1px Blue border over 300ms, and the newsletter form's line turns Blue and 2px thick.
- **Flourish (this blog's addition):** Once the address in the newsletter form is complete, a Blue pen goes over the line in 1.1s and signs it with a loop. It waits for an ending such as ".com" and a short pause in the typing, and never holds up sending. Under `prefers-reduced-motion` the signed line just appears.
- **Reading progress:** On articles, a thin blue line along the header's lower edge tracks scroll position, trailing slightly behind it. It is full once the end of the text is well in view, before the footnotes, share buttons and footer.
- **End mark (this blog's addition):** The first time a reader gets to the end of an article, the reading progress bar runs together above the last line (620ms) and drips like ink: a drop swells and hangs by a thinning neck (780ms), then falls, stretching, for about 0.6s. It lands after the last word with a small uneven splash and a few specks, which draw back into a 9px Blue dot while a pale stain dries (1.7s in all). The bar draws itself again from the left as the drop lands. It happens once per article in each browser; from then on the mark is simply there. After a list, table or code block the mark has a line of its own. Under `prefers-reduced-motion` it appears without the fall.

Under `prefers-reduced-motion`, in print and without JavaScript, content is simply visible. The reading progress bar is also left out under `prefers-reduced-motion`. Browsers without cross-document view transitions (Firefox) load the next page directly, then play the entry.

## Voice & Content Strategy

- **Tone:** Friendly, direct and lightly playful, in the first person. "Hey! I'm … I write things down here." and "My latest articles aren't missing" set the level. Avoid corporate phrasing.
- **Headlines:** Short and conversational: "Everything so far, newest first." Category and legal pages just use their name.
- **Capitalization:** Sentence case for page headlines, descriptions, buttons, links and section headings. Title Case for article titles only.
- **Terminology:** Posts are "articles" in headings and counts ("8 articles").
- **Actions:** One to three plain words: "Subscribe", "All articles", "Back home".
- **Reassurance:** Put a brief note with sign-up forms: "You can unsubscribe at any time."
- **Metadata:** `Category / 2 min read` on cards and `Date / Category / 2 min read` on articles, separated by pale slashes. No author name, since the blog has one writer. Cards split dates into month and day; the article list shortens them ("Jun 29, 2026"); articles write them out ("June 29, 2026"), with an "Updated" line below when there is one.
- **Emoji:** Keep them out of navigation, cards and buttons.

## Components

### Header

A sticky Paper bar, 75px tall (65px on mobile), with a thin line below. The wordmark and the tagline, which is hidden on mobile, sit left; the Search pill sits right. There are no links or menu: the wordmark leads Home, and the rest are in the footer. On desktop both ends line up with the outer edges of the two columns.

### Section heading

A plain `headline-md` title, with no bullet. Used on All articles and the 404 page.

### Article card

Used on All articles and the 404 page. The date badge, then the text. No image (this blog's choice). The title and excerpt are each cut off after two lines; on mobile the excerpt gets three. The byline sits at the bottom. The whole card is one link. Cards in a list are joined: a single line separates neighbours, the outside of the group has no border, and every corner is sharp. The content runs the full width of the column, with no side padding.

### Article list (this blog's addition)

Home and category pages. Home shows the ten newest articles, with an "All articles" outline button below when there are more; category pages show all of theirs. Category links in `body-sm` sit on a Linen line, 24px apart (16px on mobile); the current one is Blue with a 2px Blue bar over the line. The articles below are joined like cards, newest first:

- **Featured article:** The newest one, set apart by size alone. Over the full width of the column: the title in `headline-lg`, up to three lines of excerpt in `body-md`, then the date, category and reading time in Mist, separated by pale slashes. It has no label.
- **Article row:** A 16px category icon and the date, both in Mist, a 16px medium-weight title and the reading time. Pointing at the row opens it to show a two-line excerpt. Dates take 150px, so titles line up. On mobile the title goes below the date and reading time.

### Empty state (this blog's addition)

Holds the first article's place in a list that has none, on Home, All articles and category pages, in the article rows' columns: the category icon and "No date yet" in Mist, then a `headline-md` headline, a `body-sm` note in Mist and an outline button to the RSS feed. It has no illustration. On category pages, a Linen line, a `title-md` heading and up to three article rows from the other categories follow, so the page still leads somewhere.

### Category figure (this blog's addition)

An isometric line drawing that leads the rail of each category page, up to 400px wide on desktop and 340px below that. On mobile it is centered; above that its drawing lines up with the headline. Outlines are Mist, inner lines are paler tints of it, solids are filled with Paper, and one part at a time is Blue. The read-out, empty until something is under the pointer, sits at its top right in `caption`. Each has one gesture: the notepad's sheets peel back, the ball climbs the stairs, the gears turn together and coast to a stop, and a book slides off the shelf.

### Date badge

A 50×54px outlined tile with the month on a Linen strip and the day below. Under the pointer it shows the year.

### Buttons

- **Text:** Blue 500-weight text without a box, turning Slate on hover: Subscribe. (This blog's choice: the template has a solid blue button.)
- **Outline:** Paper pill with a Linen border and Mist label, for secondary actions: "All articles" and "RSS feed". "Back home" on the 404 page is the same pill already filled with Linen, with a Slate label.
- **Social:** 44px Linen circles with Slate icons: GitHub, X, LinkedIn and RSS.
- **Share:** 44px Linen squircles with Slate icons, under "Share this article": X, LinkedIn, Facebook and copy link, which confirms in Mist text beside it.

### Forms

- **Newsletter (this blog's choice):** A 28px Oranienbaum headline, a sentence in Mist that includes the opt-out note, and a line to write on, with Subscribe at its right end. The line is 1px Mist. 400px wide at the top of the footer.
- **Errors (this blog's addition):** Error and success states were not observed on the site. The line under an invalid address turns #B3261E and 2px thick, with a short message in the same color below it. Form status is plain Slate text under the line.

### Article

No main picture (this blog's choice). On desktop, the article outline stays in the left rail: "In this article" in semibold Slate, then a link to each main heading in Mist, along a 2px Linen line. The section being read is Blue and semibold, and its part of the line is Blue. The mark rolls like a notched wheel: it springs from link to link with a slight bounce (420/29) and lights up every section it passes, at most 24 a second. A very long outline scrolls. Articles without main headings have no outline. On the right come the Slate title, Mist summary, metadata, rule and text. Share buttons follow, then the next article between two Linen lines: "Next article" in Mist and its title in Blue `headline-md`. It is the next older one, and the oldest leads back to the newest. On tablet and mobile, there is no outline.

In the text, links are Blue and underlined, quotes have a 2px Blue line at the left, code sits on Linen, and table rows are separated by Linen lines.

### Search field

A 110px Linen pill with an icon and the word "Search". Clicking it widens it in place: to 360px on tablet and desktop, and across the header, over the wordmark, on mobile. It then has a Blue border and a close button. Results drop down just below the header at the same width, showing the number of articles found, then each one's title, category and description, with the active row in Linen. A click outside, Esc or the close button narrows it again and clears it. (This blog's choice: the template opens a dialog over a darkened page.)

### Footer

Ends at the bottom of the window when a page is too short to fill it, and follows the content otherwise. The newsletter form, "Find me here" above the social buttons, a column of links (Home and All articles), then a rule with copyright and legal links.

## Do's and Don'ts

- Do keep Paper as the background, and use Linen to add tone.
- Do reserve blue for the uses listed under Colors, not for icons or other titles.
- Do keep the left rail focused on one picture, one headline and one short text, or on the outline alone.
- Do let photos supply any extra color.
- Don't add shadows, gradients or lift effects to cards.
- Don't set Oranienbaum in bold, or use it for body text, buttons or labels.
- Don't use pure white for page surfaces.
- Don't use the template's lighter Mist (#748296) for small text that readers depend on.
- Don't add a second accent color.
- Don't run article text wider than 650px on desktop, or legal text wider than 575px.
