# Glossary

Shared names for the parts of this blog, so feedback can be short and exact. `DESIGN.md` holds the full design rules; this file only says what things are called and where they live.

## Giving feedback

Name the **page**, the **part**, the **screen size** if it matters, and the **change**:

> Home, article card, mobile: make the excerpt two lines.

- A part named without a page means **everywhere it appears**. "Article card" changes every list; "article card on the 404 page" changes one.
- A change with no screen size applies to **all sizes**.

## Pages

| Name | Address | What it is |
| --- | --- | --- |
| **Home** | `/` | Introduction, featured articles, recent articles, categories |
| **All articles** | `/blog/` | Every article, newest first |
| **Featured** | `/featured/` | Articles marked `featured: true` |
| **Categories** | `/categories/` | All category cards, with article counts |
| **Category page** | `/categories/notes/` | The articles in one category |
| **Article page** | `/blog/first-post/` | One article, open for reading |
| **About**, **Contact** | `/about/`, `/contact/` | |
| **Legal pages** | `/legal/…/` | Privacy policy and terms of service |
| **404** | any wrong address | "Page not found" |

## Screen sizes

| Name | Width | Layout |
| --- | --- | --- |
| **Mobile** | below 810px | One column, menu button |
| **Tablet** | 810–1199px | One column, menu button, wider margins |
| **Desktop** | 1200px and up | Two columns, links in the header |

## Page layout

| Name | What it is | File |
| --- | --- | --- |
| **Header** | The bar that stays at the top | `Header.astro` |
| **Left rail** | On desktop, the left column that stays in place while you scroll. On smaller screens, the top of the page | `Rail.astro`; on article pages, `Story.astro` |
| **Content column** | On desktop, the right column that scrolls | `Page.astro` |
| **Column divider** | The line between the left rail and the content column: vertical on desktop, from the header to the bottom of the page; horizontal on smaller screens, from edge to edge | `Page.astro` |
| **Section** | A section heading with its content, such as "Recent Stories" | `Section.astro` |
| **Footer** | Everything from the footer wordmark down | `Footer.astro` |

## Parts

### Header and search

| Name | What it is |
| --- | --- |
| **Wordmark** | The blog title drawn as a logo. The **footer wordmark** is the huge, half-blurred one |
| **Tagline** | "/ Personal Blog" beside the wordmark; hidden on mobile |
| **Nav links** | Home, About, Categories, Contact. The **current link** is blue |
| **Search field** | The pill in the header. Clicking it makes it wider, ready for typing |
| **Search results** | The box of matching articles that drops down below the search field |
| **Menu button** | The round blue button on mobile and tablet |
| **Mobile menu** | The large links it opens, on tablet too |
| **Reading progress bar** | The thin blue line under the header on article pages |

### Left rail

| Name | What it is |
| --- | --- |
| **Portrait** | The round author picture, or initials |
| **Lead image** | The large picture at the top of the rail on All articles, Featured, Categories, About and Contact |
| **Page headline** | The page's largest text, in the headline font |
| **Intro** | The short grey text under the page headline |
| **Rail newsletter form** | The email field and Subscribe button at the bottom of the rail; desktop only |

### Lists

| Name | What it is |
| --- | --- |
| **Section heading** | The title above a list |
| **Article card** | One article in a list. Contains the **date badge**, **card title**, **excerpt**, **byline** and **thumbnail** |
| **Byline** | "Category / 2 min read", at the bottom of an article card |
| **Joined cards** | How cards sit in a list: no gap, one thin line between neighbors, no border around the group, no padding at the outer sides, sharp corners |
| **Category card** | One category: **category icon**, name, description and, on the Categories page, the **article count** |

### Article page

| Name | What it is |
| --- | --- |
| **Article title** | The blue headline |
| **Summary** | The grey text under it. The same text is the excerpt on an article card |
| **Metadata** | Date / category / reading time |
| **Hero image** | The article's main picture, with an optional **caption** over it. The same picture is the thumbnail on an article card |
| **Prose** | The article's own text, including its headings, code blocks and images |
| **Share buttons** | The square buttons under "Share this story" |
| **Article outline** | On desktop, the list of the article's main headings under the hero image. The **current section** is bold and blue, with a blue bar beside it |
| **Next article** | The link to another article near the end |

### Forms and buttons

| Name | What it is |
| --- | --- |
| **Newsletter panel** | The large tinted block above the footer. Separate from the rail newsletter form |
| **Contact panel** | The tinted block holding the contact form |
| **Field** | Any text box, dropdown or message box |
| **Primary button** | Solid blue: Subscribe, Send message |
| **Outline button** | Pill with a thin border: "View all", "All stories" |
| **Social buttons** | The round GitHub, X, LinkedIn and RSS buttons |

## Colors

Say the name, not the hex. Each is a variable in `src/styles/global.css`.

| Name | Color | Used for | Variable |
| --- | --- | --- | --- |
| **Electric Blue** | `#0B4FFF` | Primary buttons, icons, article titles, hover borders | `--primary` |
| **Midnight Ink** | `#041626` | Headlines, card titles | `--ink` |
| **Slate** | `#374557` | Article text, labels | `--slate` |
| **Mist** | `#596577` | Excerpts, bylines, other quiet text | `--mist` |
| **Clay** | `#A18A6F` | Link hover | `--clay` |
| **Paper** | `#FAF9F5` | Page and card background | `--surface` |
| **Linen** | `#F0EFE9` | Panels, search field, social buttons | `--linen` |
| **Sand** | `#E9E7DD` | Borders, and fields inside panels | `--outline`, `--sand` |

## Type

| Name | Font | Used for |
| --- | --- | --- |
| **Headline font** | Oranienbaum | Wordmark, page headlines, section headings, category names |
| **Text font** | Geist | Everything else, including headings inside prose |
| **Code font** | JetBrains Mono | Code blocks and inline code |

## Shape, space and motion

| Name | What it means here |
| --- | --- |
| **Squircle** | A corner that curves more gradually than a round one: images, fields, Subscribe, share buttons. Safari and Firefox show round corners |
| **Pill** | Fully rounded ends: Search, outline buttons, Send message |
| **Circle** | Menu button, social buttons, portrait |
| **Radius** | How large a corner's curve is |
| **Thin line** | Any other 1px line or border, such as the one under the header or around a card |
| **Page margin** | Space between the content and the screen edge |
| **Section gap** | Vertical space between sections |
| **Padding** / **gap** | Space inside a part / space between parts |
| **Page transition** | The old page dropping and fading away while the new one appears, after clicking a link |
| **Entry** | Parts rising and fading in one after another when a page opens |
| **Scroll fade** | Parts further down the page fading in the first time they enter the window |
| **Hover** / **focus** | How a part looks under the pointer / when reached with the keyboard |

## Content

| Name | What it means here |
| --- | --- |
| **Article** | A blog post. Most of the site's own text still says "story"; files and code say "post", "blog" or "story" |
| **Frontmatter** | The settings between `---` lines at the top of a post: title, description, date, category and so on |
| **Category** | Every article has exactly one. Defined in `src/lib/categories.ts` |
| **Site details** | Title, tagline, author, social links and form addresses, all in `src/consts.ts` |
| **Placeholder** | Stand-in content still to be replaced, such as "Untitled" and "Your Name" |

## Working on the site

| Name | What it means here |
| --- | --- |
| **Reference** | Screenshots of the Framer template the design is based on, in `reference/`. Only on this computer |
| **Spec** | `DESIGN.md`, the design rules |
| **Token** | A named design value, such as a color or radius, kept in one place |
| **Codicons**, **Simple Icons** | The sources of the interface icons and the brand logos |
| **Hairline** | The tool that makes interactive line figures: `/hairline-create`, `/hairline-adopt` |
| **Checks** | The type check and browser tests that must pass before a deploy |
| **Commit** | Save a change to the project's history on this computer |
| **Push** | Send commits to GitHub. Pushing to `main` starts a deploy |
| **Deploy** | Publish to https://zsnahid.github.io |

## Easily confused

| If you say | It could mean | Say instead |
| --- | --- | --- |
| "The title" | Blog title, page headline, card title or article title | The exact name |
| "The image" | Lead image, hero image, thumbnail or gallery photo | The exact name |
| "The newsletter" | Rail newsletter form or newsletter panel | The exact name, or "both newsletter forms" |
| "The card" | Article card or category card | The exact name, or "all cards" |
| "The panel" | Newsletter panel or contact panel | The exact name, or "both panels" |
| "The buttons" | Primary, outline, menu, social or share buttons | The kind of button |
| "The grey" | Mist, which is text, or Linen or Sand, which are backgrounds | The color name |
