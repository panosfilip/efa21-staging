---
title: "Global site chrome — ΕΦΑ21"
source_url: "https://elenifilippaiou.wixsite.com/efa21"
site_name: "ΕΦΑ21"
site_display_name: "ΕΦΑ 21 - Ένωση Φυλάκων Αρχαιοτήτων 2021"
default_meta_description: "Η ιστοσελίδα της Ένωσης Φυλάκων Αρχαιοτήτων 2021"
locale: "el-gr"
timezone: "Europe/Athens"
logo:
  header: "https://static.wixstatic.com/media/140313_0c7a98266d284a07a54b0b07b6222ffb~mv2.png"   # alt "Asset 15.png"; also the site og:image
  burger_menu: "https://static.wixstatic.com/media/140313_34019aaea3754884b22cf1fb4a11f538~mv2.png"   # "Asset 16.png", logo variant inside the burger-menu popup
  hero_white: "https://static.wixstatic.com/media/140313_30e992153c984b369f2789837867b0fc~mv2.png"   # "efa21_wh.png", white logo in home hero
  alt_mark: "https://static.wixstatic.com/media/799034_520a0f83833b4137b741b20b210f7f28~mv2.png"   # "efa21_alt.png", small mark at the end of the about pages
og_image: "https://static.wixstatic.com/media/140313_0c7a98266d284a07a54b0b07b6222ffb~mv2.png"
favicon: "https://www.wix.com/favicon.ico"   # no custom favicon: the site uses the default Wix favicon
---

# Global site chrome

## Header (desktop)

What the header shows (`#SITE_HEADER`, the same on every page):

- Logo, top left: `![Asset 15.png](https://static.wixstatic.com/media/140313_0c7a98266d284a07a54b0b07b6222ffb~mv2.png)` → links to `/` (home)
- Visible text buttons:
  - [Ποιοί είμαστε](https://elenifilippaiou.wixsite.com/efa21/poioi-eimaste)
  - [ Οι θέσεις μας](https://elenifilippaiou.wixsite.com/efa21/oi-theseis-mas) (the label has a leading space in the source)
  - [Επικοινωνία](https://elenifilippaiou.wixsite.com/efa21/epikoinwnia)
- Burger icon `![burger.png](https://static.wixstatic.com/media/140313_225da12bbe3d4515ab69ad754740884e~mv2.png)` opens the full-screen **"burger menu"** popup (lightbox id `xykha`). That popup holds the real site navigation.

## Main navigation tree ("Custom Main Menu", inside the burger-menu popup)

Taken from the popup's page JSON (`comp-kvpvuhsr`). Items with no link are dropdown parents that only open their submenu.

- [Αρχική](https://elenifilippaiou.wixsite.com/efa21)
- **Η ΕΦΑ21** (no link; submenu)
  - [Ποιοί είμαστε](https://elenifilippaiou.wixsite.com/efa21/poioi-eimaste)
  - [Οι θέσεις μας](https://elenifilippaiou.wixsite.com/efa21/oi-theseis-mas)
  - [Ο κλάδος μας](https://elenifilippaiou.wixsite.com/efa21/o-klados-mas)
  - [Οι άνθρωποί μας](https://elenifilippaiou.wixsite.com/efa21/oi-anthrwpoi-mas)
- [Επαγγελματικά Δικαιώματα](https://elenifilippaiou.wixsite.com/efa21/epaggelmatika-dikaiwmata)
- [Άρθρα-Νέα](https://elenifilippaiou.wixsite.com/efa21/arthra-nea)
- [Ανακοινώσεις](https://elenifilippaiou.wixsite.com/efa21/anakoinwseis)
- [Δημοσιεύματα](https://elenifilippaiou.wixsite.com/efa21/dhmosieumata)
- [Gallery](https://elenifilippaiou.wixsite.com/efa21/gallery)
- **Χρήσιμοι Σύνδεσμοι** (no link; submenu)
  - [Πάμε Μουσείο;](https://elenifilippaiou.wixsite.com/efa21/pame-mouseio)
- [Νομοθεσία](https://elenifilippaiou.wixsite.com/efa21/nomothesia)
- [Επικοινωνία](https://elenifilippaiou.wixsite.com/efa21/epikoinwnia)

Other contents of the burger-menu popup:
- Logo `![Asset 16.png](https://static.wixstatic.com/media/140313_34019aaea3754884b22cf1fb4a11f538~mv2.png)`
- Phone icon `![phone.png](https://static.wixstatic.com/media/140313_ac751ee3792d493d9366e65c4c472ea9~mv2.png)` → `tel:6988176116`
- Mail icon `![mail.png](https://static.wixstatic.com/media/140313_6f8628f123014ba2b91ee3eb0bc45f9f~mv2.png)` → `mailto:efa21peyfa@gmail.com`

Pages in the site's page registry that are **not** in any menu:
- `/blog` "Blog": the Wix Blog feed page
- `/post/...` "Post": the blog post template
- `/privacy` "Cookies & Privacy Policy": linked only from the footer
- `/fullscreen-page` "Fullscreen Page": an empty page holding one iframe. Leftover, not content.
- `/copy-of-αρχική`: a route to the home page id (an alias left over from duplicating the home page)
- Popups: `popup-xykha` "burger menu" and `popup-xykhb` "contact lightbox". Visiting their URLs directly returns a 404 page.

## Contact lightbox (popup `xykhb`, "contact lightbox")

On every inner page, the "Επικοινωνία" button in the bottom "Στείλτε μας μήνυμα." strip opens this lightbox. It contains:

> ## Επικοινωνήστε μαζί μας!
>
> Στείλτε μας απευθείας ένα μήνυμα εδώ και θα επικοινωνήσουμε το συντομότερο μαζί σας.
>
> Τηλ: 6988176116
>
> Mail: efa21peyfa[at]gmail.com

The form is the same as on the contact page (see below). Its success message is "Ευχαριστουμε πολύ!".

## Footer (`#SITE_FOOTER`, identical on all pages)

<!-- section: comp-jtedgluv -->

## Κάντε εγγραφή
## για να μαθαίνετε
## τα νέα μας!

Newsletter sign-up form (Wix form `comp-jtedkd0r`):
- `email` field: type email, placeholder "Email*", required
- Checkbox, required: "Δηλώνω ότι συμφωνώ με την Πολιτική Απορρήτου της ιστοσελίδας"
- Button: "Υποβολή"
- Success message: "Ευχαριστούμε πολύ!"

Links / contact column:
- [Facebook](https://www.facebook.com/groups/207118994790586)
- [Instagram](https://www.instagram.com/efa.21/)
- **Τηλ**: [6988176116](tel:6988176116)
- **Mail**: [efa21peyfa[at]gmail.com](mailto:efa21peyfa@gmail.com)

© ΕΦΑ21 2021

[Privacy Policy](https://elenifilippaiou.wixsite.com/efa21/privacy)

The footer has no postal address.

## Recurring per-page strip ("Στείλτε μας μήνυμα.")

Almost every inner page ends with the same strip. It is part of each page, not the master footer, so it is also kept in each page file:

> ## Στείλτε μας μήνυμα.
> Επικοινωνήστε μαζί μας για να μάθετε περισσότερα για τους στόχους μας.
> [Επικοινωνία] → opens contact lightbox `xykhb`
> Social bar: Facebook (icon `https://static.wixstatic.com/media/0fdef751204647a3bbd7eaa2827ed4f9.png`) → https://www.facebook.com/groups/207118994790586 ; Instagram (icon `https://static.wixstatic.com/media/01c3aff52f2a4dffa526d7a9843d46ea.png`) → https://www.instagram.com/efa.21/

The home page has its own version instead: "Στείλτε μας ένα μήνυμα." with an inline contact form.

## Contact details (consolidated)

- Phone: 6988176116
- Email: efa21peyfa@gmail.com (shown on the site as "efa21peyfa[at]gmail.com")
- Facebook group: https://www.facebook.com/groups/207118994790586
- Instagram: https://www.instagram.com/efa.21/ (@efa.21)
- Postal address: **none anywhere on the site**
- Map: **none**. No map widget or iframe exists on any page, including /epikoinwnia.
- Domain mentioned in the privacy text: www.efa21.net

## Contact page form fields (`/epikoinwnia`; the home page and the contact lightbox use the same form)

| Field | Type | Placeholder | Required |
|---|---|---|---|
| ονοματεπώνυμο | text | Ονοματεπώνυμο | no |
| email | email | Email | yes |
| (message) | textarea | Το μήνυμά σας... | no |
| consent | checkbox | "Δηλώνω ότι συμφωνώ με την Πολιτική Απορρήτου της ιστοσελίδας" | yes |

- Submit button: "Υποβολή"
- Success message: "Ευχαριστουμε πολύ!" (spelled without the accent, as in the source)

## Visual design (derived from CSS)

### Colour palette
The colours actually used in the page CSS, by frequency:
- **Navy `#02024D`** (rgb 2,2,77): the dominant brand colour, used for text, buttons and backgrounds. Also theme colours 15/37/45/46.
- **White `#FFFFFF`**: backgrounds and text on navy
- **Lavender grey `#D1D1E3`** (rgb 209,209,227) and `#9595AB` (149,149,171): secondary text and borders
- **Slate `#4E4E61`** (rgb 78,78,97): secondary dark
- **Orange-red accent `#FF4A0D`** (rgb 255,74,13), with darker shades `#AA3109` and `#551904` and tints `#E8B9A9` and `#F5EBE9`: the accent / hover colour in the theme
- Semi-transparent overlays: `rgba(2,2,77,0.6)` and `rgba(78,78,97,0.6)` over images
- Other theme ramps exist but are hardly used: blue `#0A3FC7`/`#728FDA`, cyan `#19B5D4`, red `#D12300`/`#E08370`

Wix theme colours 0–5 (base): `#FFFFFF, #FFFFFF, #000000, #ED1C24, #0088CB, #FFCB05` are Wix defaults and do not show visually.

### Fonts
The theme fonts (Wix `--font_0 … --font_10`):
- **Averta** (custom upload), the main typeface:
  - Averta Bold (`orig_averta_bold`): headings font_0 (75px), font_2 (28px), font_3 (42px). File: `https://static.wixstatic.com/ufonts/577f23_98a95f845333439e8c6ad2e8581fe5e7/woff2/file.woff2`
  - Averta Regular (`orig_averta`): font_4 (35px), font_5 (22px bold), font_7 (18px, body paragraphs). File: `https://static.wixstatic.com/ufonts/a1ab99_8c5cbc23dccf48a4991e3a956dd3c888/woff2/file.woff2`
  - Averta Light (`orig_averta_light`): font_8 (16px), font_9 (14px). File: `https://static.wixstatic.com/ufonts/7f49b9_5156f63d430945c0ab4c8c7d64266df5/woff2/file.woff2`
  - (`/woff/file.woff` and `/ttf/file.ttf` variants exist for each)
- **Montserrat**: font_6 (16px bold). It is also the most frequent inline font-family, used for buttons and menu labels.
- **DIN Next W01 Light**: font_1 (16px) and font_10 (12px)
- Minor inline uses: Helvetica W01 Roman, Avenir LT 35 Light / 85 Heavy, Proxima Nova (only on the leftover "Acerca de" heading)

## Oddities

- Every inner page contains a leftover Spanish template heading, "Acerca de", in black at the top of the page container. It sits under the banner strip and is probably not visible. It is not content.
- The site still runs on the free Wix subdomain (elenifilippaiou.wixsite.com/efa21), while the privacy policy refers to www.efa21.net.
