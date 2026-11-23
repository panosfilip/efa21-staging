# FINDINGS — audit of the original Wix site

Source: https://elenifilippaiou.wixsite.com/efa21 · crawled 2026-11-22.
Raw extraction lives in `content/` (text) and `assets/` (images); this file is the summary.

## What the site is

ΕΦΑ 21 — Ένωση Φυλάκων Αρχαιοτήτων 2021: an association of antiquities guards
(museum and archaeological-site guards) within the Greek public sector. Greek only.
Contact: tel. 6988176116 · efa21peyfa@gmail.com · Facebook group · Instagram `efa.21`.
No postal address or map anywhere. Copyright line: "© ΕΦΑ21 2021".

## Inventory

| Type | Count | Where |
|---|---|---|
| Static pages | 15 | `content/pages/*.md` (+ `_site.md` for header, footer, popups, fonts) |
| Blog posts | 33 in sitemap, **32 extracted** | `content/posts/*.md` |
| Blog categories | 5 | laws, news, professional-rights, articles, announcements |
| Images | 55 unique originals (48 MB) | `assets/images/original/` + `manifest.json` |
| Documents | 0 downloaded (see gaps) | `assets/documents/` |

### Pages

| Old path | Content | Words | Images |
|---|---|---|---|
| `/` | Hero, 4 statement strips, featured articles (3), news (12), contact form | 272 | 22 |
| `/poioi-eimaste` | "Τι είναι η ΕΦΑ 21;" manifesto | 248 | 4 |
| `/oi-theseis-mas` | Positions, goals, financial aims | 234 | 4 |
| `/o-klados-mas` | History of the branch, 1939 → today | 511 | 4 |
| `/oi-anthrwpoi-mas` | Coordinator bio (Φιλιππαίου Ελένη); candidates: 15 ΠΕΥΦΑ General Council 2024, 1 audit committee, 16 for the 14th ΠΟΕ.ΥΠ.ΠΟ. congress | 453 | 4 |
| `/epaggelmatika-dikaiwmata` | "Η Ιστορία." + 4 linked posts | 250 | 7 |
| `/arthra-nea` | Feed, 3 posts | 37 | 6 |
| `/anakoinwseis` | Feed, 7 posts | 69 | 10 |
| `/dhmosieumata` | Feed, 9 posts + load more | 147 | 12 |
| `/nomothesia` | Feed, 8 posts + load more | 99 | 11 |
| `/blog` | Default Wix feed showing 1 post | 6 | 1 |
| `/gallery` | 10 photos, no captions | 16 | 12 |
| `/pame-mouseio` | 19 museum links | 53 | 3 |
| `/epikoinwnia` | Phone, email, form | 25 | 1 |
| `/privacy` | Terms and cookie text | 1699 | 0 |

### Original navigation

The desktop header shows only Ποιοί είμαστε / Οι θέσεις μας / Επικοινωνία; everything
else hides behind a burger popup:

- Αρχική
- Η ΕΦΑ21 › Ποιοί είμαστε, Οι θέσεις μας, Ο κλάδος μας, Οι άνθρωποί μας
- Επαγγελματικά Δικαιώματα · Άρθρα-Νέα · Ανακοινώσεις · Δημοσιεύματα · Gallery
- Χρήσιμοι Σύνδεσμοι › Πάμε Μουσείο;
- Νομοθεσία · Επικοινωνία

Ten top-level items with no grouping logic; four separate "feed" pages that are
really one blog filtered by category.

### Posts by category

announcements 6 · articles 6 · laws 8 · news 3 · professional-rights 4 (some posts carry
more than one). Dates run from 2021-10-31 to 2024-12-25; 26 of 32 are from late 2021.
Many posts are a single outbound link, an image-only greeting, or a PDF attachment.

## Brand

- Logo: `assets/images/original/140313_0c7a98266d284a07a54b0b07b6222ffb_mv2.png`
  (indigo, with tagline) and `140313_30e992153c984b369f2789837867b0fc_mv2.png` (white).
- Colours: indigo `#3E54A5` and orange `#F04E23` (sampled from the logo), navy `#02024D`,
  blush `#F5EBE9` / `#E8DCDA`, lilac `#D1D1E3`, slate `#4E4E61`. The site CSS uses
  orange `#FF4A0D`.
- Fonts on Wix: Averta (uploaded), Montserrat, DIN Next Light — geometric sans.
- Signature treatments: indigo-tinted photographs of antiquities; the logo's orange
  full stop reused after headings ("Επιλεγμένα άρθρα.").

## Gaps and problems to resolve

1. **The missing post (resolved).** "Ματωμένα αξιοθέατα" 404s on Wix itself (its
   slug ends in a pasted URL and a slash). It was rebuilt from the post data in the
   Άρθρα listing: title, dates, category, cover and the source link, which is all
   the body held.
2. **Attachment URLs (resolved).** Wix fills in attachment links client-side, so the
   crawl had only file names. They were read from the live posts and downloaded:
   18 files (one 8Κ/2018 PDF was embedded twice) in `public/documents/`, listed in
   `assets/documents/manifest.json` with their Wix source.
3. **Categories are incomplete.** Post pages do not expose categories; they were
   recovered from the listing pages. Several posts have `categories: []`, one file
   had a bogus slug (`www-naftemporiki-gr`, fixed), and some labels are English.
   Needs one editorial pass.
4. **Small images.** Several are below 700 px wide (boxers fresco 460 px, Athena relief
   650 px, some post covers 150–300 px). Better originals would help.
5. **Stock photos.** A few gallery/page images are Pexels/Wix stock (office, megaphone,
   laptop), not the union's own.
6. **Source quirks kept verbatim:** typos ("Πολοιτισμού", "ΑΝΑΚΟΙΝΩΣΣΗ"), all-caps
   titles, titles that include a pasted source URL, a leftover "Acerca de" template
   heading on 12 pages (dropped), two broken links on /pame-mouseio.
7. **Dates are UTC.** One post (ΟΕΕΚ, 31 Oct 23:42Z) displays as 1 Nov in Athens.
8. **No alt text** exists on the original; it has to be written.
9. **Forms.** Contact and newsletter forms are Wix-hosted; the new site needs a form
   backend. The newsletter list (if any) lives in Wix.
10. **Domain.** The privacy text refers to `www.efa21.net`; the site runs on a free
    Wix subdomain. Production domain is undecided.
11. Hidden Wix pages `/fullscreen-page` and `/copy-of-αρχική` are not migrated.
