# PT. Wisa Multi Solusi: company landing page

A multilingual (English, Indonesian, Mandarin) static one-page site (HTML, CSS and a little JavaScript).

**Live at https://wisagroup.id**, hosted on Hostinger, which deploys this repository's `main` branch through hPanel's Git deployment. A copy is also served by GitHub Pages; its pages point search engines to wisagroup.id.

- **English (main):** `index.html` at the site root
- **Bahasa Indonesia:** `id/index.html`
- **简体中文 (Mandarin):** `zh/index.html`

## How it's built
All three pages are **generated**. Don't edit `index.html`, `id/index.html` or `zh/index.html` by hand.

| File | What it holds |
|---|---|
| `src/template.html` | Page layout, shared by all three languages |
| `src/strings.json` | All text, in `en`, `id` and `zh`, including the WhatsApp message template |
| `build.py` | Generates the three pages, `sitemap.xml` and `robots.txt` |
| `assets/css/style.css` | Styles (brand colours are CSS variables at the top) |
| `assets/js/main.js` | Mobile menu, project tabs, photo lightbox, scroll animations |
| `assets/js/intro.js`, `assets/css/intro.css` | The 3D intro that opens each page (its text in all three languages is in the `TXT` block at the top of `intro.js`) |
| `archive/index.html` | The catalogue & projects archive, opened by the "See more" buttons |

After any change, run (Python 3, no extra packages needed):

```bash
python3 build.py
```

## The 3D intro
Each language page opens with a 3D showcase (three.js). Scrolling past it slides the full site up over it.
It is skipped, and the page starts with the plain site, on phones held sideways, when WebGL isn't available,
or if the 3D scripts haven't started within 9 seconds. The old `/showcase/` address forwards to the home page.

## Common edits
- **Change text:** edit the `en`, `id` and `zh` entries in `src/strings.json`, then rebuild.
- **Add project photos:** drop `assets/img/projects/<project>-<number>.jpg` (for example `cold-4.jpg`), then rebuild. Galleries pick up new files automatically. The build also makes a small grid copy in `assets/img/projects/thumb/` (needs Pillow: `pip install pillow`); the full photo opens in the lightbox.
- **Seafood catalogue:** product names and descriptions live in the `catalog` list in `src/strings.json` (one list per language). Photos live in `assets/img/catalog/`: `<slug>.jpg` is the 4:3 card image and `<slug>-full.jpg` is the full photo opened on click. The slugs, in order, are in `CATALOG` in `build.py`. To add a product, add an entry to all three `catalog` lists, add its slug to `CATALOG`, add both photos, then rebuild.
- **Add a partner or client logo:** put the image in `assets/img/partners/` or `assets/img/clients/` and add an `<li>` in `src/template.html`.
- **Publish a change:** rebuild, commit and push to `main`. Hostinger pulls it automatically (Auto Deployment webhook) or when you press Deploy in hPanel → Advanced → Git.
- **Change the domain:** change `SITE_URL` in `build.py` and the canonical link in `archive/index.html`, then rebuild.
- **Server settings:** `.htaccess` (Hostinger) hides `.git`, the build script and sources, and sets compression and caching. HTTPS is forced in hPanel, not here.

## SEO included
Per-language title and description, canonical URLs, `hreflang` links between EN and ID, Open Graph and Twitter share cards (`assets/img/og-en.jpg`, `og-id.jpg`), schema.org Organization data (address, phone, email, founding date), `sitemap.xml` and `robots.txt`.

## Credits
- Citicon Tower photo: "Citicon" by musnahterinjak, CC BY-SA 3.0, via Wikimedia Commons (cropped).
- Font: Plus Jakarta Sans (SIL Open Font License), via Google Fonts.
- Client logos are trademarks of their respective owners.
