# PLAN — ΕΦΑ 21 website redesign

Goal: replace the Wix site with a premium, modern, institutional site that keeps all
existing content, the logo, the brand colours and the existing photographs, under a
coherent sitemap. Stack: Astro (latest), static output.

## Sitemap

The old site had ten ungrouped menu items. The new one has five, in three groups:

| New path | Title | Source | Old path (redirect) |
|---|---|---|---|
| `/` | Αρχική | home | `/` |
| `/enosi/poioi-eimaste/` | Ποιοι είμαστε | poioi-eimaste | `/poioi-eimaste` |
| `/enosi/anthropoi/` | Οι άνθρωποί μας | oi-anthrwpoi-mas | `/oi-anthrwpoi-mas` |
| `/enosi/theseis/` | Οι θέσεις μας | oi-theseis-mas | `/oi-theseis-mas` |
| `/klados/` | Ο κλάδος μας | o-klados-mas | `/o-klados-mas` |
| `/klados/epaggelmatika-dikaiomata/` | Επαγγελματικά δικαιώματα | epaggelmatika-dikaiwmata + its posts | `/epaggelmatika-dikaiwmata` |
| `/klados/nomothesia/` | Νομοθεσία | nomothesia + `laws` posts | `/nomothesia` |
| `/enimerosi/` | Ενημέρωση (all posts, filter by category) | blog | `/blog` |
| `/enimerosi/anakoinoseis/` | Ανακοινώσεις | `announcements` + `news` | `/anakoinwseis` |
| `/enimerosi/arthra-nea/` | Άρθρα και νέα | `articles` | `/arthra-nea` |
| `/enimerosi/dimosieumata/` | Δημοσιεύματα | dhmosieumata | `/dhmosieumata` |
| `/enimerosi/[slug]/` | Post | 33 posts | `/post/…` |
| `/pame-mouseio/` | Πάμε μουσείο (19 links + the 10 gallery photos) | pame-mouseio + gallery | `/pame-mouseio`, `/gallery` |
| `/epikoinonia/` | Επικοινωνία | epikoinwnia | `/epikoinwnia` |
| `/politiki-aporritou/` | Πολιτική απορρήτου (cookies section of the old page) | privacy | `/privacy` |
| `/oroi-xrisis/` | Όροι χρήσης (first section of the old privacy page) | terms | — |
| `/prosvasimotita/` | Προσβασιμότητα (new copy, client to confirm) | — | — |

Header: Η Ένωση ▾ · Ο κλάδος ▾ · Ενημέρωση ▾ · Πάμε μουσείο · Επικοινωνία.
Navigation data lives in `src/data/nav.ts` and feeds header and footer. The three
legal pages are linked only from the subfooter.

Decisions taken: Gallery merges into Πάμε μουσείο (it has no captions and no content
of its own); the four feed pages become category views of one blog; Νομοθεσία moves
under Ο κλάδος because its posts are reference law, not news.

## Phases

1. **Audit and extraction — done.** See FINDINGS.md.
2. **Foundation — done.** Astro project, tokens, fonts, layout, header, footer.
3. **Homepage — built, in review.** `src/pages/index.astro`.
4. **Inner page templates — built, in review.**
   - Article page (long text + side image): Ποιοι είμαστε, Οι θέσεις μας, Ο κλάδος μας
     (timeline 1939 → today), Πολιτική απορρήτου.
   - People page: coordinator profile + the three candidate lists.
   - Επαγγελματικά δικαιώματα: history + numbered dossier of its 4 posts.
5. **Ενημέρωση — built, in review.** Index with category filter, category pages, post template
   (handles link-only, image-only and attachment posts), RSS.
6. **Πάμε μουσείο** (link directory + stock photographs) and **Επικοινωνία** (phone, email, social; no form) — built, in review.
7. **Content clean-up** — the editorial items in FINDINGS (categories, missing post,
   attachments, alt text).
8. **Launch.** Redirect map from old Wix paths, sitemap.xml, Open Graph images,
   analytics choice, cookie notice only if needed, domain + hosting.

## Open questions for the client

- ~~Production domain and hosting~~ — decided: `efa21.net` on Hostinger (see HISTORY.md).
- Newsletter: where subscribers currently live and whether to keep it (the client
  decided against a contact form).
- Can someone export the 21 attached PDFs/DOCX and the one unreachable post from Wix?
- Are the stock photos to stay, or will the union supply its own?
- Should all-caps titles and typos from the original be corrected in migration?
