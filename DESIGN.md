# DESIGN — ΕΦΑ 21

Premium, modern, institutional. The brand is already there — an indigo wordmark with
an orange full stop — so the design extends it rather than decorating around it.

## Principles

1. **One system on every page.** Full-width bands: a navy (`--surface`) header
   band, then white / `--paper` content bands, navy `.panel` bands where needed.
   Orange is an accent only (primary button, heading rule, icons, the dot) — never
   a ground. The footer is the only rounded card.
2. **One sans family, medium weight, tight tracking.** No serif faces anywhere
   (client decision). Hierarchy comes from size and space.
3. **Measured scale.** Headlines are firm but never billboard-sized; the client
   rejected an edge-to-edge type treatment as too huge.
4. **Photographs carry the subject.** The Acropolis and Greek archaeological sites,
   full colour in rounded frames; the faded Acropolis is reserved for the hero. Stock from Unsplash/Pexels (`assets/images/stock/credits.json`), not the
   old Wix images.
5. **Motion answers the reader.** One entrance in the hero, a sentence that lights up
   as it is read, an image that follows the pointer. Nothing else moves by itself.

## Tokens (`src/styles/global.css`)

| Token | Value | Use |
|---|---|---|
| `--navy` | `#02024D` | Page ground; text on orange and on white |
| `--surface` | navy mixed 30% towards indigo | Panels on the ground (positions, footer, tiles) |
| `--indigo` | `#3E54A5` | Logo blue, hero panel |
| `--orange` | `#F04E23` | The dot, primary button, contact panel |
| `--white` | `#FFFFFF` | Headings, header bar, logo tiles |
| `--lilac` | `#D1D1E3` | Body text |
| `--sky` | `#A2B6EC` | Small labels on dark (from the old site's palette) |
| `--blush` | `#F5EBE9` | Not used as a ground — too bright (client) |

The site is dark: the end client found the old site too bright, and a lilac-grey
ground was tried and passed over for navy.

Contrast: lilac and white on navy and on `--surface` pass 4.5:1. Orange carries navy
text (not white) so buttons and the contact panel pass too.

**Type** — Manrope variable (300–800), Greek + Latin, self-hosted through Astro's
fonts API. Headings weight 500, letter-spacing −0.035em, line-height ~1.05–1.2.

| Step | Size | Use |
|---|---|---|
| `--step-display` | 2 → 3.5rem | Contact headline |
| `--step-1` | 1.625 → 2.375rem | Section headings |
| `--step-2` | 1.25 → 1.5625rem | Sub-headings, hero tail |
| `--step-3` | 1.0625 → 1.1875rem | Lead text, list titles |
| `--step-body` | 1rem | Body |
| `--step-small` | 0.875rem | Meta, labels |

Labels are sentence case. **No eyebrows**: nothing small sits above a heading or
title — no tags, kickers, category pills or dates on top (client decision). Meta goes
below the title.

**Shape and space** — `--r-lg` (1.25–2rem) for section panels, `--r-md` for images,
pills for buttons and the header. Coloured panels are as wide as the container (`--panel-inline`), never full-bleed
(client decision); on small screens they keep a thin `--edge` margin. The hero panel
starts below the floating header, which is the same width.
Content width `--page` 98rem, with the coloured panels contained in it (68rem and
82rem were both tried and rejected as too tight); section rhythm `--section` 3.5–6.5rem.

## Components

- **Header** — a floating translucent pill with blur. One nav tree: inline when it
  fits, a popover menu when it does not (measured, no breakpoint). Groups open a
  full-width navy mega panel (native popover): name + description, numbered
  links, a photo card that follows the hovered link. Narrow: plain disclosure
  lists. Επικοινωνία is the single filled action.
- **Hero** — a full-width `--surface` band under the header, like `PageHeader` (the photographs on the right 68%, clipped so the scroll drift stays inside the fade). Below 60rem the photograph fills the top of the hero (and of the inner `PageHeader`) and fades down into solid `--surface` behind the copy, through eased (smoothstep) gradient stops; breadcrumbs then sit just above the title. The Acropolis photograph, in full colour,
  comes through a dark gradient: solid behind the copy (left on wide screens, top on
  small ones), clear on the far side. Copy: "Είμαστε η" + the white wordmark + the
  union's name, the two mission sentences, two buttons. Four photographs crossfade
  (`HeroSlides`, 6 s, paused off-screen, hidden tabs and under reduced motion); no
  news (client decisions).
- **Positions index** — navy panel; four statements as rows; a sticky picture frame
  on the right swaps to the image of the hovered or focused row. On small screens each
  row shows a square thumbnail beside its text.
- **News** — "Νέα και ανακοινώσεις": the four newest posts as image tiles, the same
  `PostList layout="grid"` as Ενημέρωση (placeholder frames on `--surface` here).
  Greetings are left off the homepage.
- **Contact band** — homepage only: a full-width navy band (white heading with
  the orange rule, lilac text); email and phone as white pill buttons with orange
  icons (orange on hover), social icons below. The footer card follows on the
  same navy. There is no contact form anywhere on the site.
- **Social links** — Facebook and Instagram are always icons, never words:
  `SocialLinks.astro` (2.75rem discs, `aria-label` names; colours via
  `--social-bg/-fg` and the `-hover` pair). Used in the contact panel, the footer
  and Επικοινωνία.
- **Back to top** — `BackToTop.astro`, on every page via `Base`: a 3rem navy glass disc (like the scrolled header bar) fixed bottom right on the container edge, hidden until the page is scrolled (container scroll-state query on `html`, IntersectionObserver fallback), orange on hover. A plain link to `#top`.
- **Footer** — compact navy rounded card on every page; on inner pages the last light band's colour runs on behind it (white, `--paper`, or navy after a `.panel`): small wordmark + name beside
  the link columns in one row, then a subfooter with the copyright and the legal pages
  (Όροι χρήσης, Πολιτική απορρήτου, Προσβασιμότητα).
- **The dot** — `.dot` puts the logo's orange full stop after page titles (h1)
  only; section h2s get the orange rule instead, never both.
- **Shared band patterns** (`global.css`) — `.split` (5fr rail / 7fr body, with
  `.rail`, `.sticky`), `.stack`, `.lead`, `.rows` / `.rows--lead`, `.band-head`,
  `.icon-disc`. Headings, `strong` and list markers inside bands have defaults;
  pages must not restyle them. Use the tokens `--step-text`, `--step-ui`,
  `--track`, `--track-tight`, `--split-gap`, `--sticky-top` instead of literals.

## Accessibility and platform

Greek `lang="el"`; skip link; visible focus ring; `prefers-reduced-motion` removes all
animation; forced-colors fallbacks; fluid type stays within 2.5× so 200% zoom works;
no horizontal scroll at 320px. Dark scheme only — the palette is the brand.

## Inner pages

Every page other than the homepage is built from the same parts, so the site reads
as one system. Shared files: `src/components/{PageHeader,Breadcrumbs,HeroSlides,SectionNav,PostList,Prose,LegalPage}.astro`
and the `.section`, `.panel`, `.card`, `.meta` classes in `global.css`.

**Skeleton**

```astro
<Base title="…" description="…">
  <PageHeader title="…" lead="…" images={[{ src, alt, position }, …]} />  <!-- breadcrumbs built in; no buttons -->
  <div class="wrap section"> … page content … </div>   <!-- a full-width light band; repeat for more bands -->
</Base>
```

**Rules**

- One `h1`, in `PageHeader` (`--step-display`). Sections: `h2` at `--step-1`, then
  `h3` at `--step-2`; list and card titles `--step-3`. Never skip a level.
- No eyebrows. Breadcrumbs (client request) sit at the top of the page-header band,
  well apart from the title, derived from `nav.ts` (posts pass `parents`), with a
  BreadcrumbList JSON-LD. No buttons or pills in the page header (client); the only
  `SectionNav` left is the category row at the top of Ενημέρωση's first band.
- No contact band on inner pages (client): the orange "Στείλτε μας μήνυμα" panel is
  on the homepage only. A `.panel` on an inner page is a full-width navy band. Meta (`.meta`, `--sky`) goes below titles.
- **Bands, not boxes.** Inner pages run edge to edge, after the client's reference
  (epemvaseis.ekapy.gov.gr/drasi/): the `PageHeader` is a full-width `--surface` band
  under the fixed header; content sits in full-width light bands (`.wrap.section`),
  white, with consecutive bands alternating to `--paper`; the contact panel becomes
  a full-width band too (`body:has(.page-head)`; the homepage keeps its rounded
  panels). The footer is the exception: the same rounded card as on the homepage,
  sitting on the last band's colour (a page-header card was tried and rejected). Copy sits in a centred column of `--band` (76rem) via
  `--band-inline`. Inside the bands the role tokens are remapped (`--ink`, `--text`,
  `--rule`, `--sky`, `--surface`), so write component colours with those roles,
  never `--white` / `--lilac` directly. Split a page into several bands when it has
  distinct parts and no sticky rail (e.g. Ποιοι είμαστε).
- **No cards.** `.card` is a group, not a box: a 2px `--ink` rule above and open
  space. No rounded tinted panels inside the bands; lists are ruled rows. A section's
  first `h2` gets a short orange accent rule (2.5rem × 3px) under it.
- **One composition.** On ≥ 60rem two-column content is a 5fr / 7fr grid: a left
  rail (section heading, in-page index, a post's way back and attachments —
  sticky where useful) and the body on the right. The body stays first in the source
  (`order: -1` on the rail). Reading text sits in `Prose` (max 44rem). Card grids and
  link directories span the full sheet. Below 60rem everything is one column, text
  first. 60rem is the only layout breakpoint.
- Rows are separated by `--rule` lines; a list opens with an `--ink` line. No
  shadows, no new colours, no gradients except the photo fades. No orange panel on
  inner pages.
- Lists of posts are ruled rows (`PostList`). Ενημέρωση and its category pages use
  `layout="grid"` instead: one grid of image-first tiles (no boxes), newest first,
  no year grouping. The featured image is 3:2 in a `--r-md` frame;
  posts with no cover, or a cover that is a logo, an icon (< 400px) or a text banner
  (wider than 2.2:1), get the placeholder: the white logo on transparent
  (`assets/images/brand/post-default.png`, via `postCover()`) over a `--navy` frame
  (`--surface` on the dark homepage). Reference texts
  (Νομοθεσία) are ruled rows in two columns, without the upload date. Post titles use `PageHeader compact`.
- Photographs are stock (`assets/images/stock/`), through `<Picture>`. Every page
  header takes three that crossfade (`images`), the first being the LCP image: the
  page's own subject where it has one, otherwise a set from `src/data/photos.ts`. Nothing rendered
  may point at Wix (`wixstatic.com`, `wixsite.com`): images that belong to a post's
  content come from the local originals via `localImage()`.
- Interaction: every target ≥ 2.75rem tall; links inside text are underlined; whole
  rows/cards are single links with a visible hover (title turns `--sky` or the card
  lightens) and the global focus ring. External links say where they go (host name
  visible), carry `rel="noopener"` and an ↗ icon, and open in the same tab.
- Motion: hover/focus transitions only (0.25–0.3s, `--ease`). Nothing animates by
  itself on inner pages.
- States: empty lists show a sentence, not a blank; forms show inline errors tied to
  their fields, and a status message in an `aria-live` region.
- Copy from `content/` is verbatim. New UI strings are Greek, sentence case.
