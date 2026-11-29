# HISTORY

## 2026-11-22 — Project start

- Crawled the Wix site with four agents: static pages (Opus), posts 1–17 and 18–33
  (Sonnet ×2), images (Haiku). Result: 15 pages, 32 of 33 posts, 55 images. Gaps are
  listed in FINDINGS.md (one post 404s on Wix; 21 attachment files have no URL).
- Chose Astro (latest, 7.4) with content collections reading from `content/`.
- Defined the new sitemap: five menu items in three groups (see PLAN.md).
- Homepage, first pass: navy split hero with a serif display face and alternating
  image/text rows. **Rejected by the client** — read as a rearranged old site.
- Client direction during review:
  - keep the brand colours;
  - make it more premium and clearly modern;
  - no serif fonts ("too tacky");
  - everything was too large — reduce scale.
- Homepage, second pass (current): floating pill header, rounded indigo hero stage
  with a fitted three-verb lockup, scroll-lit mission sentence with inline photo
  chips, interactive positions index with a sticky image frame, article reel,
  register, orange contact panel, navy footer. Single typeface: Manrope. Type scale
  and spacing reduced after the "too huge" note.

- Further review notes applied: tighter container (68rem); hero recomposed as two
  columns (copy left, framed photographs right); a "latest announcement" card in the
  hero was tried and removed — the client does not want news in the hero.
- Eyebrows removed everywhere (hero name tag, index label, card category pills) at
  the client's request; meta now sits below titles.
- Coloured panels (hero, positions, contact, footer) and the header now match the
  container width instead of running edge to edge.
- Hero now carries the original copy in full ("Είμαστε η" + wordmark + name + both
  sentences); the fitted three-verb lockup and the separate mission sentence were
  dropped as duplicates. Container widened in two steps to 98rem after 68rem and then 82rem with
  contained panels proved too tight.
- The end client found the old site too bright. Ground went from blush to lilac
  grey, then to dark navy with lighter-navy panels (current).

- Homepage UX pass (review of the second pass):
  - Photographs: the client wants to move away from the Wix images. All homepage
    photos are now free stock of the Acropolis and Greek sites (Unsplash, Pexels),
    in `assets/images/stock/` with sources in `credits.json`. Only the logo comes
    from the old site.
  - Logo: both Wix logo files had the "ε" touching the bitmap edge, so it rendered
    flat (clipped) when scaled. Padded copies live in `assets/images/brand/`; the
    header uses the indigo wordmark without the tagline (unreadable at that size).
  - The article reel and the register were merged into one "Νέα και ανακοινώσεις"
    section: newest post as a text feature card plus five dated rows. Carousel and
    its script removed. Greetings are filtered out (`isGreeting`), and a leading
    pasted domain is dropped from titles in `cleanTitle`.
  - Positions: one photo per statement, no repeats with the hero; on small screens
    a square thumbnail sits beside each statement (page 6,048 → 4,740px at 375px).
  - Hero second button now goes to Ενημέρωση (Οι θέσεις μας is linked just below).
  - Contact panel: the form is the one filled navy button; email and phone are
    plain links; Facebook and Instagram added. Heading reduced to `--step-1`.
- Hero: the client wants no extra photographs in the hero, only the Acropolis made
  visible through a gradual fade. The framed Caryatids and the Sounion inset were
  removed; the Acropolis is now in full colour under a dark `--surface` gradient
  (the dark fade was preferred over fading the photo into indigo). On small screens
  the photo fills the lower half under the copy.

- Inner pages built (phases 4–6) by four parallel agents on a shared system written
  first: `PageHeader`, `SectionNav`, `PostList`, `Prose`, `ContactPanel` (extracted
  from the homepage) and the "Inner pages" rules in DESIGN.md. Pages: Η Ένωση ×3,
  Ο κλάδος ×3, Ενημέρωση (index, three category views, 32 posts, RSS), Πάμε μουσείο,
  Επικοινωνία, Πολιτική απορρήτου, 404.
- Nothing rendered may point at Wix (client). `src/lib/remark-clean-wix.mjs` strips
  Wix images/links and crawler notes from migrated markdown at render time (needs
  `@astrojs/markdown-remark`, since Astro 7's default processor takes a different
  plugin shape). Post images come from the local originals; covers are not shown.
  The build is checked for `wix` strings and for broken internal links.
- Ten more stock photographs (credits.json). No free Lion Gate photo exists on
  Unsplash/Pexels; `mycenae.jpg` shows a grave circle and is captioned as such.
  The old Gallery photos are not used; Πάμε μουσείο closes with stock sites instead.
- Client review of the inner pages:
  - Navy-on-navy pages were bland and hard to read → content now sits on a light
    "sheet" (`--paper`), see DESIGN.md. Νομοθεσία became a grid of cards.
  - Layouts were lopsided (each page had its own grid) → one 5fr / 7fr rail + body
    composition everywhere.
  - Dropdowns did not open once the page was scrolled: the submenu popover was
    `position: absolute` under a fixed header. Now `fixed`, with an explicit
    anchor per trigger and a short hover grace period.
- Navigation: "Όλες οι δημοσιεύσεις" added to the Ενημέρωση menu. Redirects from
  every old Wix path (13 pages, 32 posts by `original_slug`) are in `astro.config.mjs`.
- Contact form: no backend yet (`site.formEndpoint` empty) — it opens the visitor's
  mail app with the message; set the endpoint to switch to a real POST.
- Link titles on Πάμε μουσείο were assigned from the domains (the source had bare
  URLs) and need a client check. Post attachments (21 files) show their names with
  "Το αρχείο δεν είναι ακόμη διαθέσιμο" until exported from Wix. Five posts have no
  category and appear only under Όλα.
- Client: inner pages were "too card-like"; make them more like
  epemvaseis.ekapy.gov.gr/drasi/. The rounded sheet, header panel, white cards,
  contact and footer panels were replaced by full-width bands: navy page-header band
  with the photo fading in, white / `--paper` content bands in a centred 76rem
  column, orange contact band, navy footer band. `.card` is now a ruled group, not a
  box; section titles get a short orange accent rule. Νομοθεσία is ruled rows; Ποιοι
  είμαστε is split into three alternating bands. The homepage keeps its panels.

- Client, 2026-11-22:
  - No buttons in inner page headers: the section pills are gone (the header menus
    carry the siblings); Ενημέρωση keeps its category row at the top of its first band;
    the 404 links stay in its "Ενότητες" list.
  - Breadcrumbs on every inner page (`Breadcrumbs.astro`, from `nav.ts`, plus
    BreadcrumbList JSON-LD), at the top of the page-header band. Replaces the old
    "no breadcrumbs" rule.
  - More photographs with a fade: `HeroSlides.astro` crossfades the homepage hero (4)
    and the page headers that had a photo (3 each); 6 s, only to decoded images,
    paused off-screen / hidden tab / reduced motion. Reverses "one photo in the hero".
  - The navy dossier box on Επαγγελματικά δικαιώματα had no space around it: on inner
    pages `.panel` is now a full-width band with `--section` padding.
  - "Στείλτε μας μήνυμα" contact band removed from every page except the homepage.
  - Footer made compact (≈290px instead of ≈700px on desktop): small wordmark + name
    in the link row, subfooter with copyright and the legal pages.
  - Legal pages in the subfooter: the old /privacy text was really terms of use +
    cookies policy, so it is split verbatim into `/oroi-xrisis/` (content/pages/terms.md)
    and `/politiki-aporritou/` (cookies). `/prosvasimotita/` is new copy, a draft for the
    client to confirm. A proper GDPR privacy notice is still missing.
  - Every inner page header now has photographs: the pages without a subject of
    their own (Ενημέρωση + posts, Νομοθεσία, Επικοινωνία, legal pages, 404) take a
    crossfading set from `src/data/photos.ts`.
  - Ενημέρωση and its category pages were "too bland": the client wants the posts'
    featured images. `PostList covers` leads each row with the cover (local original,
    3:2 thumbnail); missing or tiny covers (< 400px, all pasted logos) fall back to a
    new placeholder, the white logo on navy (`assets/images/brand/post-default.png`).
    Reverses "no cover thumbnails" in DESIGN.md.
  - The client found the year-grouped list (sticky year in the rail) "a weird
    chronological page": Ενημέρωση and its category pages are now one full-width grid
    of image-first tiles, newest first, no year headings (`PostList layout="grid"`).
  - No post count ("32 δημοσιεύσεις") under the Ενημέρωση titles. The old ΕΦΑ 21 logo
    used as a cover (indigo on transparent, showed cropped blue-on-navy) and wide text
    banners (> 2.2:1) now get the placeholder too: 12 of 32 posts.
  - Homepage news "too bland": the text feature card + five rows became the four
    newest posts as image tiles (same grid as Ενημέρωση). A version with an image on
    the feature card and indigo placeholders looked patchy and was dropped. The
    placeholder PNG is now transparent so each page sets the frame colour.
  - No contact form (client decision). `/epikoinonia/` is now the channels only
    (phone, email, Facebook, Instagram) in the rail/body grid; `site.formEndpoint`
    and the form script are gone. The homepage contact panel lost its "Φόρμα
    επικοινωνίας" button; after "the orange is too much / keep it orange, but
    friendlier" it is a compact orange panel with email and phone as white pill
    buttons with icons.
  - Facebook and Instagram are icons everywhere (client): new `SocialLinks.astro`
    in the contact panel, the footer and Επικοινωνία.
  - Post URLs cleaned (client): the import had cut file names at 50 characters
    (`…-schediou-p`, `…-ton-mni`), kept pasted domains (`www-naftemporiki-gr`) and
    list numbers (`3-`, `4-`). The post files in `content/posts/` were renamed to
    full, readable transliterated slugs; the URL is still the file name without
    the date. Old Wix `/post/…` redirects follow automatically (`original_slug`).
  - Copy proofread (client asked for typos and spacing to be fixed everywhere):
    the "content is verbatim" rule now means no rewording, but spelling, accents,
    elision apostrophes (’), «» for ¨…¨, stray/double spaces, space before
    punctuation, letter-spaced words ("Γ ρ ά φ ο υ ν") and broken markdown emphasis
    are corrected in `content/` and the UI strings.
  - Excerpts come from the post body (`postExcerpt()` in `src/lib/posts.ts`), not
    the crawled `excerpt` field, which was cut mid-word and ran list lines together
    ("…Χώρων Κάντε…"). Used by Νομοθεσία, Επαγγελματικά δικαιώματα, the post meta
    description and the RSS feed; cut at a word boundary with "…".
  - Mobile menu is fullscreen (client), with a Κλείσιμο button where the menu
    button sits and the page scroll locked while open.
  - Post attachments fetched from the live Wix posts (the download buttons resolve
    `ugd/…` files only in the browser): 18 files in `public/documents/`, named after
    the post slug, linked from each post's `documents` and recorded in
    `assets/documents/manifest.json`. Each downloads under its original Greek name
    and shows type and size ("PDF · 1,4 MB").
  - Attachments show a file icon: a page with its type on a tag (PDF orange, DOCX
    sky, others navy), and the whole row is the download link.
  - The 33rd post, "Ματωμένα αξιοθέατα", recovered from the Wix Άρθρα listing data
    (its own Wix page is a 404); the old `/post/…` path redirects to it.
  - Header is a full-width bar like the ekapy reference (client): clear at the
    top, solid navy with a hairline and shadow after ~4rem of scroll (CSS
    scroll-driven animation; a scroll listener toggles `.is-scrolled` where
    `animation-timeline` is missing). Replaces the floating white pill; white
    logo, white links, white Επικοινωνία/Μενού pills; the fullscreen menu is navy.
    One bar on every page, on the band column (`--band-inline`); the logo is
    larger (6–7.5rem wide). On scroll the bar turns to frosted navy glass
    (80% + blur), the logo settles to 84%, and a 2px orange line on the bottom
    stroke fills with reading progress. The browser scrollbar is orange on navy
    (`scrollbar-color`, WebKit pseudo-elements for older Safari).
  - Footer is a rounded card on inner pages too, like the homepage's (client).
    The last light band's colour continues behind it (white or `--paper`; navy
    when the page ends on a `.panel`), and its copy lines up with the bands'
    column. Making the page header and navy panels cards as well was tried and
    rejected as awkward: inner pages otherwise stay full-width bands.
  - Heroes on mobile (< 60rem) were "awkward" (client): navy text block, a long
    muddy fade, then a photo strip with a hard edge. Now the photograph fills the
    top of the hero / page header and fades down into solid `--surface` where
    the copy starts (breadcrumbs move down beside the title), so the band ends on
    navy. The fades use eased smoothstep stops ("better fade"), with a soft
    scrim under the header bar on inner pages. Desktop unchanged.
  - Back to top button on every page (client): `BackToTop.astro` in `Base`, a
    3rem navy glass disc fixed bottom right (orange on hover), hidden at the top
    of the page. Shown by a container scroll-state query on `html`; elsewhere an
    IntersectionObserver sentinel sets `html.is-scrolled`. It links to `#top`
    (the body), so it works without JS and resets the keyboard start point;
    in-page links scroll smoothly unless reduced motion is set.
  - Homepage hero larger (client): tried full-bleed, but it clashed with the inset
    cards below, so it stays a card. On wide screens it now fills the first screen
    under the header bar (cap 52rem, was 40rem) with more padding; on small
    screens the photograph band is taller.
  - **One system everywhere (client: the site looked "mix & grill").** The
    homepage now uses the inner-page band system: the hero is a full-width
    `--surface` band under the header (like `PageHeader`), Τι πρεσβεύουμε a white
    band on the 5/7 split (heading and sticky picture in the rail, statement rows
    in the body), Νέα a `--paper` band identical to Ενημέρωση, and the contact a
    full-width navy band. The footer is the only rounded card on any page; it is
    always `--navy`, and after a dark band its ground is `--surface` so no
    second navy strip appears. An orange contact band (and orange behind the
    footer) was tried and rejected as "too orange": orange is an accent only
    (buttons, heading rule, icons, the dot).
  - Shared band vocabulary in `global.css`, so pages stop restyling the same
    things: default `h2`/`h3`/`strong`/list markers in bands (zero specificity
    via `:where`), `.split` (+ `.rail`, `.sticky`), `.stack`, `.lead`, `.rows`
    / `.rows--lead`, `.band-head`, `.icon-disc`; tokens `--step-text`,
    `--step-ui`, `--track`, `--track-tight`, `--split-gap`, `--sticky-top`.
    One accent per heading level: h1 closes with the orange dot, section h2s
    get the orange rule (dots removed from h2s). List openings are all 1px ink.
    Ποιοι είμαστε now follows the 5/7 rail/body order like every other page.
  - Statements read "too tight" (client, mobile and desktop): `.lead` and
    `.rows--lead` go from line-height 1.25 to 1.35, `.rows` to 1.45, the
    measure from 28–34ch to 40ch, and `text-wrap: pretty` instead of `balance`
    (balance left short, ragged lines). Row padding is a little more generous.
  - Epidaurus photo "too low res" (client): it was a 1600×734 panorama shown in
    the 4:5 frame of Τι πρεσβεύουμε, so the crop was upscaled. Replaced with the
    same Pexels photo at 3600×1651 (from the 4724px original), and the frame and
    row thumbnails now request crops in their own shape (`fit="cover"`, 4:5 up
    to 1080×1350, square 320) instead of full-width resizes, so no statement
    photo is upscaled whatever its proportions.

## 2026-11-22 — Mega menu

- The three nav groups (Η Ένωση, Ο κλάδος, Ενημέρωση) open a full-width mega
  panel instead of a small white dropdown, modelled on the Chesapeake example
  in navbar.gallery's mega-menu set: group name and a one-line description on
  the left (new `description` field in `nav.ts`), numbered links in the middle,
  and a 3:2 photo card on the right that follows the link under the pointer or
  focus (`menuPhotos` in `photos.ts`, one stock photo per link, place as the
  caption). Navy ground; the bar turns solid navy while a panel is open so the
  two read as one sheet. The panel is fixed to the bar's measured bottom edge
  (`--header-h`), so the JS anchor fallback for the old dropdown is gone.
  Same nav tree, popover and hover-preview logic as before; the narrow layout
  is unchanged (plain disclosure lists, no photos).

## 2026-11-22 — /v2/ homepage proposal (after mnbaq.org)

- A separate homepage at `/v2/` (noindex), built only from new components in
  `src/components/v2/` (Layout, Header, Footer); it shares tokens, data and
  verbatim copy with v1, no v1 components. Modelled on mnbaq.org: a saturated
  blue band (`--v2-blue` #2b45d4, a stronger brand indigo), a full-bleed
  Acropolis hero with the motto very large and the wordmark as a huge graphic
  run off the edges, a staggered four-frame wall for Τι πρεσβεύουμε whose ground
  darkens to navy on scroll, a light news band, a split feature with the photo
  bled to the edge, a link grid, a large contact band and a footer led by the
  wordmark. Full-screen popover menu at every width.
- The client rules are relaxed here on purpose (agreed in chat): a second,
  condensed display face (Fira Sans Extra Condensed, Greek) and display sizes
  well above `--step-display`. A first pass at v1's measured scale read as
  "bland", then all-caps display headings read as "too aggressive": display
  headings are now sentence case; small bold capitals stay for labels and
  buttons only.
- Intro → Τι πρεσβεύουμε read as awkward at 1920 (client screenshot): the
  wordmark was sliced by a hard photo edge, the scroll-darkened wall left a
  seam against the intro, and its heading floated right over empty space.
  Now the hero photo fades into the blue at its foot (wordmark capped at
  58rem), intro and wall share one `.field` that darkens as a whole, and the
  wall's heading sits on the left above the first frame with the tall second
  frame rising beside both.

## 2026-11-23 — Featured post in the homepage news

- The homepage news band now leads with the newest post (greetings left out)
  as a featured item: photo at 7/12 beside its title, date and category, a
  four-line summary (`postExcerpt`) and a "Διαβάστε περισσότερα" cue, all one
  link; stacks on narrow screens. The next three posts follow as the usual
  image tiles, three across.

## 2026-11-23 — Icons on inner pages; no repeated photographs

- Inner pages read as bland walls of text (client, on Επαγγελματικά
  δικαιώματα). Added `Icon.astro`: a small set of line pictograms (24px grid,
  1.5 stroke, currentColor, always `aria-hidden`), shown in `.icon-badge`, an
  orange ring (line only, fills orange on hover inside links).
- Where: the dossier on Επαγγελματικά δικαιώματα is now a sequence
  (`PostList steps`) with one icon per step on a joining line; Νομοθεσία cards
  lead with a document badge; Οι θέσεις μας puts badges on Θεσμικά /
  Οικονομικά, the fund card and the closing proposal; Ποιοι είμαστε gives the
  three "Επενδύσαμε / Επιστρέψαμε / Εμπλουτίσαμε" lines an icon each.
- Client rule: **a stock photograph is used once on the site**. All 14
  existing photos were already in use, so six new Unsplash photos were added
  (credits.json) and each placed once with `RailPhoto.astro`, a picture under a
  rail heading (portrait beside long text, `shape="landscape"` beside short):
  Στοά Αττάλου and Κόρινθος on Επαγγελματικά δικαιώματα, Αφαία on Ποιοι
  είμαστε, Ρωμαϊκή Αγορά on Επικοινωνία. A rail photo beside one or two short
  paragraphs left a hole and pushed the next part down (client, Ο κλάδος μας):
  there the θέατρο Δελφών is one wide photo between the intro and the history
  instead. Rule: a rail photo only beside text at least as tall as the photo.
  `olympieion-athens.jpg` is in stock but unused. Rejected: the Odeon of Herodes Atticus (crowded, a van on the
  stage) and an aerial of Dodona (mostly fields and roads).
- Still without photos: Οι θέσεις μας and Οι άνθρωποί μας (the rail is the
  in-page index), Νομοθεσία (no rail). No free museum interiors were found.

## 2026-11-23 — Favicon from the logo

- The placeholder `favicon.svg` is replaced by icons cut from the client's
  `efa21_alt (1).png` (trimmed, centred on a square): `favicon.ico` (16/32/48),
  `icon-192.png`, `icon-512.png`, and `apple-touch-icon.png` on white. Linked
  from `Base.astro` and the /v2/ layout.

## 2026-11-23 — More sites in the «Πάμε μουσείο;» gallery

- Six new Unsplash photographs, none used elsewhere on the site: Heraklion
  Archaeological Museum (sculpture hall, Phaistos Disc), the theatre of Dodona,
  Mystras, Philippi and the ancient agora of Kos. Gallery now 2 wide + 9 narrow
  frames; sources in `credits.json`.
- Header logo enlarged to `clamp(8rem, 7rem + 2vw, 10rem)`; footer copyright
  now «© ΕΦΑ21 2021–2026».
- Default post cover (`assets/images/brand/post-default.png`) now reads: white
  logo, short orange rule, «ΑΝΑΚΟΙΝΩΣΗ» (client request; logo kept).
- Homepage news: newest post on the left (photo above text), the next four as
  thumbnail rows on the right; stacked below 60rem.
- Homepage contact band + footer ground: the Olympieion photo (`olympieion-athens.jpg`,
  previously unused) behind both, in a --surface → --navy gradient with an indigo
  glow, blended by luminosity and faded at every edge; it runs on behind the footer
  card's top. Via a new `backdrop` slot on ContactPanel; homepage only.
- Tried and removed at the client's request: `bg.svg` as a pattern on white bands,
  and `bg-home.svg` (perspective grid) in the homepage white band.
- Homepage white band instead gets a soft brand glow: indigo from the top
  right, lilac from the bottom left (radial gradients over white, no pattern).
- Staging on GitHub Pages: repo `panosfilip/efa21-staging` (public), deployed by
  `.github/workflows/pages.yml` on every push to `main`, at
  https://panosfilip.github.io/efa21-staging/. The build sets `SITE` and
  `BASE_PATH`; `scripts/rebase.mjs` then prefixes hand-written root links
  (`/enimerosi/` → `/efa21-staging/enimerosi/`). Local dev and production are
  unaffected.

## 2026-11-29 — Production domain efa21.net on Hostinger

- Production domain is `efa21.net` (registered at SiteGround until 2027-11-10);
  `astro.config.mjs` now defaults `site` to `https://efa21.net`.
- Hosting: Hostinger web hosting plan shared with the client account. The site
  is deployed as a static archive (`npm run build`, zip `dist/`); `public/.htaccess` sets
  `ErrorDocument 404 /404.html` for Apache.
- Nameservers moved from SiteGround to Hostinger (`helios.dns-parking.com`,
  `aster.dns-parking.com`). No @efa21.net mailboxes exist yet; the old
  SiteGround MX records are gone with the switch.

## 2026-11-29 — CMS: headless WordPress with Secure Custom Fields

- The client edits page copy and posts in WordPress at `cms.efa21.net`; the design
  stays in this Astro project, edited from Claude Code. No GitHub in the loop
  (rules out Pages CMS, Decap, Tina, Keystatic).
- Astro moves to server mode on Hostinger (Node.js) and reads content from the WP
  REST API, with a cache cleared by a webhook on save.
- One third-party plugin: Secure Custom Fields (free fork of ACF). Free ACF lacks
  the Repeater and Options Page (ACF PRO features). Field groups are defined in
  code in our own must-use plugin, so forms and design change together.
- Full plan: `ASTRO_TO_WP.md`. Not started; Phase 0 verifies Node.js on the plan
  and that SCF's Repeater/Options Page are free.

## Next

Client check of the items above; export attachments and the missing post from Wix;
Open Graph images and sitemap.xml; email on efa21.net if needed.
