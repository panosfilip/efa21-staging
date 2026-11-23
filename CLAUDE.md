# ΕΦΑ 21 website

Redesign of https://elenifilippaiou.wixsite.com/efa21 (ΕΦΑ 21 — Ένωση Φυλάκων
Αρχαιοτήτων 2021) as a static Astro site. Content language: Greek.

Read first: `PLAN.md` (sitemap, phases), `DESIGN.md` (tokens, components),
`FINDINGS.md` (audit of the old site, known gaps), `HISTORY.md` (decision log).

## Commands

```bash
npm run dev      # http://localhost:4321
npm run build    # static build to dist/
npm run preview
```

Node ≥ 22.

## Layout

- `content/pages/*.md`, `content/posts/*.md` — text migrated verbatim from Wix.
  `content/pages/_site.md` holds the old header/footer/popups. `content/_source/` has
  the crawled URL lists.
- `assets/images/original/` — every image from the old site, Wix file names with `~`
  replaced by `_`; `assets/images/manifest.json` maps each to its source URL and pages.
- `src/content.config.ts` — `posts` and `pages` collections reading from `content/`.
- `src/lib/images.ts` — `localImage(wixUrl)` resolves a frontmatter image URL to the
  local original. `src/lib/posts.ts` — sorting, hrefs, dates, category labels.
- `src/data/nav.ts` — the navigation tree (header + footer). `src/data/site.ts` —
  contact details.
- `src/styles/global.css` — design tokens and base styles. Component styles are
  scoped in each `.astro` file.

## Rules

- **Content is verbatim.** Do not rewrite, reword or translate the Greek copy from
  `content/` without the client asking (typo, accent and spacing fixes are approved). New UI strings are Greek, sentence case.
- **Design constraints from the client:** no serif fonts; keep the brand colours and
  the existing logo; modern, not a rearrangement of the old site; keep type and
  components at a measured scale (nothing oversized) inside a tight container; no
  news items in the hero; no eyebrows (small labels above headings or titles). See `DESIGN.md`.
- Use the tokens in `global.css`; do not introduce new colours or font families.
- Images go through `astro:assets` (`<Picture>` with avif/webp, explicit `sizes`).
  Only the LCP image gets `fetchpriority="high"`; everything below the fold is lazy.
- Photographs: free stock of the Acropolis / Greek archaeological sites (Unsplash,
  Pexels), not the old Wix images; record every new one in
  `assets/images/stock/credits.json`. The logo files are in `assets/images/brand/`.
- Use platform features first (popover, anchor positioning, scroll-driven animations,
  view transitions) with the fallbacks already in place; respect
  `prefers-reduced-motion`. Check the modern-web-guidance skill before new UI work.
- URLs follow the sitemap in `PLAN.md`; every old Wix path needs a redirect at launch.
- Append notable decisions to `HISTORY.md`.

**Browser support:** Baseline widely available is assumed; newer features are used
only as progressive enhancement with the documented fallback.
