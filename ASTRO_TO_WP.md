# ΕΦΑ 21 — Astro + headless WordPress

Plan for letting the client edit the site's text and posts in WordPress while the
design stays in this Astro project, edited from Claude Code. No GitHub in the loop.

Status: **plan, not started.** Decisions so far are logged in `HISTORY.md`.

---

## 1. Who edits what

| | Where it lives | Who changes it | How it reaches the site |
|---|---|---|---|
| **Design**: layout, components, styles, tokens, icons, stock photos, navigation | This repo | You, via Claude Code | Build + deploy to Hostinger from Claude Code |
| **Content**: page copy, posts, categories, post images, PDFs, contact details | WordPress database on `cms.efa21.net` | The client, in WP admin | Live within seconds of saving (no rebuild) |
| **Form definitions** (which fields each page has) | This repo (`wordpress/efa21-core/`) | You, via Claude Code | Deployed with the design, in the same commit |

A design deploy replaces only the Astro app. It never touches the WordPress
database, so the client's edits survive every redesign. The client cannot change
layout, styles or field definitions: the WordPress forms only accept text, images
and files in the slots the design provides.

---

## 2. Architecture

```
 client ──► cms.efa21.net/wp-admin      (WordPress, headless: admin + REST API only)
                    │  REST API (JSON)
                    ▼
 visitor ──► efa21.net                  (Astro, server mode, Node.js app on Hostinger)
                    ▲
 you ── Claude Code ┘ build + deploy
```

- **WordPress** runs on the same Hostinger plan at `cms.efa21.net`. Its front end is
  switched off: any non-admin, non-API request redirects to `efa21.net`, and it is
  `noindex`. Visitors never load a WordPress page.
- **Astro** switches from static output to `output: 'server'` with
  `@astrojs/node` (standalone) and runs as a Node.js app on `efa21.net`.
- **Speed:** Astro keeps fetched content in an in-memory cache. On every save,
  WordPress calls `efa21.net/api/revalidate` (shared secret) and Astro drops the
  cached entries for that page or post. Pages are fast and edits show at once.
  If WordPress is down, the cache keeps serving the last good content.
- **Static parts stay static:** stock photos, icons, fonts and CSS are still built
  by `astro:assets` at build time.

Fallback if Phase 0 shows the plan cannot run a Node.js app: keep the static build
and rebuild from Claude Code when the client asks. Everything else in this plan
stays the same; only "live within seconds" becomes "live after the next deploy".

---

## 3. Plugins: one

| Plugin | Why | Notes |
|---|---|---|
| **Secure Custom Fields (SCF)** | Per-page forms: text, rich text, image, file, link, select, **repeater** | Free, WordPress.org fork of ACF. Do not install ACF alongside it (SCF deactivates it). |
| `efa21-core` (our code, in this repo) | Field definitions, headless lock-down, editor clean-up, revalidate webhook | Not a third-party plugin. Installed as a must-use plugin so the client cannot switch it off. |

Not installed: page builders, SEO plugins (Astro renders all meta), caching plugins
(WordPress serves only the API), security suites, form plugins (no contact form,
client decision). Remove the four plugins Hostinger pre-installs on a new WordPress
(checked 2026-11-29 on the test site): Hostinger AI, Hostinger Hub, Hostinger Reach
and Hostinger Tools. None is needed for a headless CMS; `efa21-core` covers what
Hostinger Tools would do (XML-RPC off, HTTPS). Reach only comes back into question
if the client picks Hostinger Reach for the newsletter.

**Verify in Phase 0** before building on it: SCF's Repeater and Options Page work
without a paid add-on. If the Options Page is not free, site-wide details become a
normal page called «Ρυθμίσεις ιστοσελίδας» with the same fields; still no extra plugin.

---

## 4. Content model

### 4.1 Posts (Ενημέρωση) — native WordPress posts

| Field | WordPress | Today (`content/posts/*.md`) |
|---|---|---|
| Τίτλος, Ημερομηνία, Κείμενο | core title, date, block editor | `title`, `date`, body |
| Κατηγορία | core categories (slugs kept) | `categories` |
| Εικόνα εξώφυλλου | core featured image (alt text required) | `cover` |
| Συνημμένα | SCF repeater: file + label | `documents` |
| Πηγή (εξωτερικός σύνδεσμος) | SCF URL | `external_source` |

Post URLs stay `/enimerosi/<slug>/`. The rules in `src/lib/posts.ts` (sorting,
cover filtering for logo-like images, category labels) keep running in Astro.

### 4.2 Pages — native WordPress pages, one field group each

The main editor box is hidden on these pages; the client sees only the fields the
design uses. Each field has a Greek label and a short hint. Repeaters cover every
list, so the client can add, remove and reorder lines.

| Page (URL) | Source today | Editable fields (first pass) |
|---|---|---|
| Αρχική `/` | `src/pages/index.astro` | hero heading/lead, «Τι πρεσβεύουμε» items (repeater), news block heading, contact block heading |
| Ποιοι είμαστε `/enosi/poioi-eimaste/` | `enosi/poioi-eimaste.astro` | intro, lines with icon (repeater), «Ίδια…» lines (repeater), beliefs (repeater) — **pilot page** |
| Οι θέσεις μας `/enosi/theseis/` | `enosi/theseis.astro` | intro, positions (repeater: heading + text) |
| Οι άνθρωποί μας `/enosi/anthropoi/` | `enosi/anthropoi.astro` | intro, people (repeater: name, role, photo) |
| Ο κλάδος μας `/klados/` | `klados/index.astro` | intro, sections (repeater) |
| Επαγγελματικά δικαιώματα | `klados/epaggelmatika-dikaiomata.astro` | intro, body (rich text) |
| Νομοθεσία | `klados/nomothesia.astro` | intro, laws (repeater: title, link/file) |
| Πάμε μουσείο; `/pame-mouseio/` | `pame-mouseio.astro` | intro, sites (repeater) |
| Επικοινωνία `/epikoinonia/` | `epikoinonia.astro` | intro (contact details come from 4.3) |
| Ενημέρωση section titles | `src/lib/sections.ts` | title + description per view |
| Όροι χρήσης, Πολιτική απορρήτου, Προσβασιμότητα | `oroi-xrisis`, `politiki-aporritou`, `prosvasimotita` | body (rich text) |

Field lists are a first pass: Phase 3 settles each one against the page's markup.
Every page also gets **Τίτλος** and **Περιγραφή** (meta description).
Not editable: `/v2/` (proposal page, stays in code) and the 404 page.

### 4.3 Site-wide details — SCF Options Page «Ρυθμίσεις ιστοσελίδας»

Phone, email, social links, copyright line: today `src/data/site.ts`, plus the
old header/footer text in `content/pages/_site.md` where the design uses it.

### 4.4 Stays in code (design)

Navigation tree (`src/data/nav.ts`), page photos and their crops, icons and
layout. Reason: these shape the design, and a free-form menu
or photo picker is the easiest way for the design to break. Any of them can move to
WordPress later as a field if the client needs it.

---

## 5. Changing the design without breaking content

The contract between the two sides is the **field names**. Rules:

1. **Fields are defined in code**, in `wordpress/efa21-core/fields/*.php`
   (`acf_add_local_field_group`). The SCF field editor is hidden in WP admin, so
   nobody changes a form by hand and the definitions are versioned with the design.
2. **Astro validates what it reads** with zod schemas in `src/lib/cms.ts`, one per
   page. A missing or empty field falls back to a sensible default and logs a
   warning; it never crashes the page.
3. **Adding a field:** optional, with a fallback, so the page renders before the
   client fills it in.
4. **Renaming or removing a field:** a migration step copies existing content to the
   new field in the same deploy. Never just delete a field the client has filled.
5. **Every design change:**
   1. Change it here.
   2. Run `npm run dev` against the **live** CMS (read-only API key), so it uses
      the client's real text.
   3. Deploy to the preview address on Hostinger and check the changed pages.
   4. Switch `efa21.net` to the new version.
   5. Tag the release in git. Rollback = redeploy the previous tag (about a minute).

---

## 6. Astro changes

- `astro.config.mjs`: `output: 'server'`, `adapter: node({ mode: 'standalone' })`.
  The old Wix redirects (`pageRedirects`, `postRedirects`) are removed: the Wix
  site no longer exists, so nothing links to those paths.
- `src/lib/cms.ts`: typed client for the WP REST API (`/wp-json/wp/v2/...`, SCF
  fields exposed with `show_in_rest`), zod schemas, in-memory cache, request
  timeout, stale-on-error.
- `src/pages/api/revalidate.ts`: POST with secret → clear cache for one URL or all.
- Pages read their copy from `cms.ts` instead of constants in the `.astro` files.
  Markup and CSS stay as they are.
- Post body: WordPress HTML is sanitised and rendered through the existing
  `Prose.astro` styles. Block editor output is limited (see 7) so it matches.
- Images uploaded by the client: WordPress generates the sizes (WebP output turned
  on in `efa21-core`); Astro builds `srcset`/`sizes` from them. No image processing
  on the Node server at request time.
- Drafts: «Προεπισκόπηση» in WP admin opens `efa21.net/preview/...` with a signed
  token, so the client sees a draft in the real design before publishing.
- `content/` stays in the repo as the migration source and archive; the
  `content.config.ts` collections are removed once nothing reads them.

---

## 7. WordPress set-up (`efa21-core`)

Headless and safe:
- Redirect every front-end request to `efa21.net`; `noindex` header.
- Comments, pingbacks, XML-RPC and the REST `users` endpoint off.
- Application Passwords (core) for the migration script and draft previews only.
- Auto-updates on for core and SCF. Hostinger daily backups on.

Editor experience:
- Admin language Greek. Editors get the **Editor** role, not Administrator.
- Admin menu trimmed to Άρθρα, Σελίδες, Πολυμέσα, Ρυθμίσεις ιστοσελίδας.
- Block editor limited to paragraph, heading (H2–H3), list, quote, image, file,
  link, separator; no colours, font sizes or custom HTML.
- Alt text required on upload; very large uploads resized on save.
- On save/publish/delete: call the revalidate endpoint.

Admin accounts: you keep the only Administrator account. The client gets Editor
accounts per person.

---

## 8. Hosting and deploy (Hostinger, no GitHub)

| | Domain | Type |
|---|---|---|
| Public site | `efa21.net` (+ `www`) | Node.js app (Astro server) |
| CMS | `cms.efa21.net` | WordPress (reuse or replace the test site `hidden-darkgreen-pelican-73.hostingersite.com`) |
| Preview | Hostinger temporary domain | Node.js app, same CMS |

- Environment variables on Hostinger: `CMS_URL`, `CMS_API_TOKEN`,
  `REVALIDATE_SECRET`, `PREVIEW_SECRET`. Never in the repo.
- Deploy from Claude Code: build locally → upload archive → Hostinger Node.js
  build/restart (the `hosting-deploy-nodejs-app` skill). Same steps for preview.
- `efa21-core` is deployed by uploading `wordpress/efa21-core/` to
  `wp-content/mu-plugins/` on the CMS.
- Today's static deploy on `efa21.net` keeps running until the launch step (Phase 5).

---

## 9. Content migration

`scripts/migrate-to-wp.mjs`, run once per phase from Claude Code with an
Application Password:

- Posts: all 33 from `content/posts/` with dates, categories,
  cover image and attached PDFs (from `public/documents/`). Text is copied
  **verbatim**. No Wix data (`source_url`, `original_slug`) is carried over.
- Pages: field values taken from today's `.astro` copy, character for character.
- Idempotent: re-running updates instead of duplicating (matched by slug).
- Check: build the old static site and the new one, extract the visible text of
  every page and diff it. The diff must be empty before launch.

---

## 10. Phases

| # | Phase | Done when |
|---|---|---|
| 0 | **Verify the ground**: Node.js app runs on this plan (hello-world on a temporary domain); install WordPress on `cms.efa21.net`; install SCF and confirm Repeater + Options Page are free; remove Hostinger's pre-installed plugins | All four confirmed, or fallbacks chosen |
| 1 | **Pilot: Ποιοι είμαστε** end to end: field group, migration, `cms.ts`, server mode, revalidate, preview deploy | The client edits a line in WP and sees it on the preview within seconds; layout unchanged |
| 2 | **Posts**: model, migration of 33 posts + PDFs + covers, list/category/RSS/post pages from the CMS, draft preview | Text diff empty |
| 3 | **Remaining pages + section titles + site details** | Text diff empty for every page |
| 4 | **Editor polish and hardening** (section 7) and a short Greek guide for the client (how to edit a page, add a post, upload a PDF) | Client tries it on the preview and signs off |
| 5 | **Launch**: point `efa21.net` at the Node.js app; static deploy retired; SSL checked | Live site serves from the CMS; rollback tested once |
| 6 | **Handover**: Editor accounts, backup check, `HISTORY.md` and `CLAUDE.md` updated (content now lives in WordPress) | — |

Phase 1 is deliberately small: it proves every moving part (WordPress, SCF, Node.js
on Hostinger, cache, deploy, preview) on one page before the rest is built.

---

## 11. Open questions

- Node.js app limits on this Hostinger plan (memory, number of apps). Answered in Phase 0.
- Reuse the existing WordPress test site, or a fresh install on `cms.efa21.net`?
- How many people edit, and do they need draft previews from day one?
- Should page photos become editable later, or stay part of the design?
- Email on `efa21.net` (separate from this plan, but needed by the client).
- `CLAUDE.md` says "Content is verbatim" for `content/`. After launch, WordPress is
  the source of content and `content/` becomes an archive; update the rule then.
