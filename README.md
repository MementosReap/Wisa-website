# PT. Wisa Multi Solusi: company landing page

A multilingual (English, Indonesian, Mandarin) static one-page site (HTML, CSS and a little JavaScript), published with GitHub Pages.

- **English (main):** `index.html` at the site root
- **Bahasa Indonesia:** `id/index.html`
- **简体中文 (Mandarin):** `zh/index.html`

## How it's built
All three pages are **generated**. Don't edit `index.html`, `id/index.html` or `zh/index.html` by hand.

| File | What it holds |
|---|---|
| `src/template.html` | Page layout, shared by both languages |
| `src/strings.json` | All text, in `en`, `id` and `zh`, including the WhatsApp message template |
| `build.py` | Generates both pages, `sitemap.xml` and `robots.txt` |
| `assets/css/style.css` | Styles (brand colours are CSS variables at the top) |
| `assets/js/main.js` | Mobile menu, project tabs, photo lightbox, scroll animations |

After any change, run (Python 3, no extra packages needed):

```bash
python3 build.py
```

## Common edits
- **Change text:** edit the `en`, `id` and `zh` entries in `src/strings.json`, then rebuild.
- **Add project photos:** drop `assets/img/projects/<project>-<number>.jpg` (for example `cold-4.jpg`), then rebuild. Galleries pick up new files automatically. The build also makes a small grid copy in `assets/img/projects/thumb/` (needs Pillow: `pip install pillow`); the full photo opens in the lightbox.
- **Seafood catalogue:** product names and descriptions live in the `catalog` list in `src/strings.json` (one list per language). Photos live in `assets/img/catalog/`: `<slug>.jpg` is the 4:3 card image and `<slug>-full.jpg` is the full photo opened on click. The slugs, in order, are in `CATALOG` in `build.py`. To add a product, add an entry to all three `catalog` lists, add its slug to `CATALOG`, add both photos, then rebuild.
- **Add a partner or client logo:** put the image in `assets/img/partners/` or `assets/img/clients/` and add an `<li>` in `src/template.html`.
- **Move to a custom domain:** change `SITE_URL` in `build.py`, add a `CNAME` file, then rebuild.

## SEO included
Per-language title and description, canonical URLs, `hreflang` links between EN and ID, Open Graph and Twitter share cards (`assets/img/og-en.jpg`, `og-id.jpg`), schema.org Organization data (address, phone, email, founding date), `sitemap.xml` and `robots.txt`.

## Credits
- Citicon Tower photo: "Citicon" by musnahterinjak, CC BY-SA 3.0, via Wikimedia Commons (cropped).
- Font: Plus Jakarta Sans (SIL Open Font License), via Google Fonts.
- Client logos are trademarks of their respective owners.
