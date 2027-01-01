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
| **Home** | `/` | Introduction, then the article list with the ten newest articles from every category |
| **All articles** | `/blog/` | Every article, newest first |
| **Category page** | `/categories/notes/` | The article list with one category |
| **Article page** | `/blog/first-post/` | One article, open for reading |
| **Legal pages** | `/legal/…/` | Privacy policy and terms of service |
| **404** | any wrong address | "Page not found" |

## Screen sizes

| Name | Width | Layout |
| --- | --- | --- |
| **Mobile** | below 810px | One column |
| **Tablet** | 810–1199px | One column, wider margins |
| **Desktop** | 1200px and up | Two columns |

## Page layout

| Name | What it is | File |
| --- | --- | --- |
| **Header** | The bar that stays at the top | `Header.astro` |
| **Left rail** | On desktop, the left column that stays in place while you scroll. On smaller screens, the top of the page, except on article pages, where it is hidden | `Rail.astro`; on article pages, `ArticleOutline.astro`; on 404, `404.astro` |
| **Content column** | On desktop, the right column that scrolls | `Page.astro` |
| **Column divider** | The line between the left rail and the content column: vertical on desktop, from the header to the bottom of the page; horizontal on smaller screens, from edge to edge. Article pages and 404 only have it on desktop | `Page.astro` |
| **Section** | A section heading with its content, such as "All articles" | `Section.astro` |
| **Footer** | Everything from the newsletter form down. On 404 it only shows on desktop | `Footer.astro` |

## Parts

### Header and search

| Name | What it is |
| --- | --- |
| **Wordmark** | The blog title drawn as a logo. |
| **Tagline** | "/ Personal Blog" beside the wordmark; hidden on mobile |
| **Search field** | The pill in the header. Clicking it makes it wider, ready for typing |
| **Search results** | The box of matching articles that drops down below the search field |
| **Reading progress bar** | The thin blue line under the header on article pages. Full where the article's text ends |

### Left rail

| Name | What it is |
| --- | --- |
| **Portrait** | The round author picture, or initials, on Home |
| **Lead image** | The large picture at the top of the rail on All articles |
| **Category figure** | The line drawing above the page headline on category pages: the **notepad** (Notes), **stairs** (Tutorials), **gears** (Projects) and **bookshelf** (Reading). It plays its **tour** once, then answers the pointer |
| **Read-out** | The small grey words at the figure's top right, such as "sheet 07" or "step 3", naming what is under the pointer |
| **Page headline** | The headline in the left rail, in the headline font. Small on Home and category pages, where the featured article leads; the page's largest text elsewhere |
| **Intro** | The short grey text under the page headline |

### Lists

| Name | What it is |
| --- | --- |
| **Section heading** | The title above a list, on All articles and 404 |
| **Article card** | One article in the lists on All articles and 404. Contains the **date badge**, **card title**, **excerpt** and **byline** |
| **Article list** | On Home and category pages: the category links, the featured article and the article rows (`ArticleList.astro`) |
| **Category links** | All, Notes, Tutorials and so on, above the article list. The **current category** is blue with a blue bar under it |
| **Featured article** | The newest article in the list, shown much larger and over the full width of the column, with an excerpt and a line of **metadata** below. It has no label |
| **Article row** | Any other article in the list, on one line: **category icon**, date, title and reading time. It **expands** to show the excerpt under the pointer |
| **Empty state** | What a list shows when it has no articles: "No date yet", a headline, a short note and an RSS button, laid out in the columns of the article rows (`EmptyState.astro`). On category pages, up to three article rows follow, under "Meanwhile, in other categories" |
| **Byline** | "Category / 2 min read", at the bottom of an article card |
| **Joined cards** | How article cards, and the articles in the article list, sit together: no gap, one thin line between neighbors, no border around the group, no padding at the outer sides, sharp corners |

### Article page

| Name | What it is |
| --- | --- |
| **Article title** | The headline |
| **Summary** | The grey text under it. The same text is the excerpt on an article card |
| **Metadata** | Date / category / reading time, with an "Updated" line below if the article has one |
| **Prose** | The article's own text, including its headings, code blocks and images |
| **End mark** | The blue dot after the article's last word. The reading progress bar drips it there the first time a reader reaches the end, and it stays for later visits |
| **Share buttons** | The soft-cornered square buttons under "Share this article": X, LinkedIn, Facebook and copy link |
| **Article outline** | On desktop, the list of the article's main headings in the left rail. The **current section** is bold and blue, with a blue bar beside it |
| **Next article** | The link to another article near the end |

### Forms and buttons

| Name | What it is |
| --- | --- |
| **Newsletter form** | The small headline at the top of the footer, with a line to write an email address on and Subscribe as blue text at its end. Hidden for now by `SHOW_NEWSLETTER_FORM` in `src/consts.ts` |
| **Flourish** | The loop drawn into the newsletter form's line after clicking Subscribe with a valid address |
| **Field** | Any text box |
| **Text button** | Blue text without a box: Subscribe |
| **Outline button** | Pill with a thin border: "All articles", "RSS feed", and "Back home", which is filled |
| **Social buttons** | The round GitHub, X, LinkedIn and RSS buttons |

## Colors

Say the name, not the hex. Each is a variable in `src/styles/global.css`.

| Name | Color | Used for | Variable |
| --- | --- | --- | --- |
| **Electric Blue** | `#0B4FFF` | Subscribe, the current category and section, next-article titles, links and the quote line in article text, focus borders and outlines, the flourish, the reading progress bar, the end mark, the bright part of a category figure | `--primary` |
| **Slate** | `#374557` | Headlines, article titles, card titles, category links, article text, metadata, social and share icons | `--slate` |
| **Mist** | `#596577` | Intros, summaries, excerpts, bylines, dates and icons in the article list, footer text, other quiet text, link hover | `--mist` |
| **Paper** | `#FAF9F5` | Page and card background | `--surface` |
| **Linen** | `#F0EFE9` | Search field, social and share buttons, the portrait's circle, date badges, code, borders, the column divider, "Back home", outline button hover | `--linen`, `--outline` |

## Type

| Name | Font | Used for |
| --- | --- | --- |
| **Headline font** | Oranienbaum | Wordmark, page headlines, article titles, section headings, featured and next article titles, the newsletter form's headline, the 404 numeral |
| **Text font** | Geist | Everything else, including headings inside prose |
| **Code font** | JetBrains Mono | Code blocks and inline code |

## Shape, space and motion

| Name | What it means here |
| --- | --- |
| **Squircle** | A corner that curves more gradually than a round one: images, share buttons. Browsers that can't draw it show round corners |
| **Pill** | Fully rounded ends: search field, outline buttons |
| **Circle** | Social buttons, portrait |
| **Radius** | How large a corner's curve is |
| **Thin line** | Any other 1px line or border, such as the one under the header or around a card |
| **Page margin** | Space between the content and the screen edge |
| **Section gap** | Vertical space between sections |
| **Padding** / **gap** | Space inside a part / space between parts |
| **Page transition** | The old page dropping and fading away while the new one appears, after clicking a link |
| **Entry** | Parts rising and fading in one after another when a page opens |
| **Scroll fade** | Articles after the eighth in a list fading in the first time they enter the window |
| **Hover** / **focus** | How a part looks under the pointer / when reached with the keyboard |

## Content

| Name | What it means here |
| --- | --- |
| **Article** | A blog post. Some files and code say "post" or "blog" |
| **Frontmatter** | The settings between `---` lines at the top of a post: title, description, date, category and so on |
| **Category** | Every article has exactly one. Defined in `src/lib/categories.ts` |
| **Site details** | Title, tagline, author, social links and the newsletter form's address, all in `src/consts.ts` |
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
| "The title" | Wordmark, page headline, card title or article title | The exact name |
| "The buttons" | Text, outline, social or share buttons | The kind of button |
| "The grey" | Mist, which is text, or Linen, which is for backgrounds and lines | The color name |
