#!/usr/bin/env python3
"""Build the multilingual site from src/template.html + src/strings.json.

    python3 build.py

Outputs:
  index.html      English (main page)
  id/index.html   Bahasa Indonesia
  zh/index.html   简体中文 (Mandarin, Simplified Chinese)
  sitemap.xml, robots.txt

Change SITE_URL when the site moves to a custom domain, then rebuild.
Project photos are picked up automatically from assets/img/projects/<key>-<n>.jpg
"""
import html, json, re, glob, os, struct, hashlib
from datetime import date
from urllib.parse import quote

SITE_URL = "https://wisagroup.id/"   # must end with "/" (live site on Hostinger)
LANGS = {"en": "", "id": "id/", "zh": "zh/"}   # language -> folder ("" = site root)
HREFLANG = {"en": "en", "id": "id", "zh": "zh-Hans"}   # codes used in hreflang / lang attributes
SWITCH_LABEL = {"en": "EN", "id": "ID", "zh": "中文"}
# extra <head> tags per language (Chinese needs a CJK web font; Latin text keeps Plus Jakarta Sans)
EXTRA_HEAD = {"zh": '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;800;900&display=swap" rel="stylesheet">'}
DEFAULT_LANG = "en"
WA_NUMBER = "6287886287572"
PROJECTS = ["textile", "seafood", "shipping", "vci", "vcl", "cold"]
# Seafood catalogue: one photo per product, in the same order as "catalog" in
# src/strings.json. Each slug needs assets/img/catalog/<slug>.jpg (4:3 card crop)
# and <slug>-full.jpg (the full photo shown when the card is clicked).
# Website & digital marketing service: example projects (same order as "web" in strings.json)
# and the full portfolio. Screenshots live in assets/img/web/<slug>.jpg.
WORK_URL = "https://mementosreap.github.io/work/"
WEB = [("kaya", "https://mementosreap.github.io/Kaya-padel-website/"), ("png", "https://pnglobalindo.com"),
       ("tdm", "https://tdme.pnglobalindo.com"), ("smartdeal", "https://smartdeal.co.id")]
CATALOG = ["cucut-air", "baby-tuna", "tuna-steak", "tongkol-batik", "tongkol-lisong",
           "kue", "cumi-ring", "cumi-tube", "ikan-ayam-ayam"]

HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.path.join(HERE, "src", "strings.json"), encoding="utf-8"))
TEMPLATE = open(os.path.join(HERE, "src", "template.html"), encoding="utf-8").read()

WA_ICON = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>')


def jpeg_size(path):
    """Return (width, height) of a JPEG without third-party libraries."""
    with open(path, "rb") as f:
        f.read(2)
        while True:
            marker, = struct.unpack(">H", f.read(2))
            length, = struct.unpack(">H", f.read(2))
            if marker in (0xFFC0, 0xFFC1, 0xFFC2):
                f.read(1)
                h, w = struct.unpack(">HH", f.read(4))
                return w, h
            f.read(length - 2)


def make_thumb(src, dst, size=640):
    """Create a small grid copy of a project photo (needs Pillow; skipped without it)."""
    try:
        from PIL import Image, ImageOps
    except ImportError:
        return False
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(dst, quality=74, optimize=True, progressive=True)
    return True


def gallery(key, t, root):
    files = sorted(glob.glob(os.path.join(HERE, "assets/img/projects", f"{key}-*.jpg")),
                   key=lambda p: int(re.search(r"-(\d+)\.jpg$", p).group(1)))
    out = []
    for n, p in enumerate(files, 1):
        name = os.path.basename(p)
        thumb = os.path.join(HERE, "assets/img/projects/thumb", name)
        if not os.path.exists(thumb) or os.path.getmtime(thumb) < os.path.getmtime(p):
            make_thumb(p, thumb)
        full = f"{root}assets/img/projects/{name}"
        # small copy for the grid (lighter on phones), full-size photo for the lightbox
        src = f"{root}assets/img/projects/thumb/{name}" if os.path.exists(thumb) else full
        w, h = jpeg_size(thumb if os.path.exists(thumb) else p)
        alt = html.escape(f"{t['alt_' + key]}, {t['photo']} {n}")
        out.append(f'\n            <a href="{full}"><img src="{src}" alt="{alt}" loading="lazy" decoding="async" width="{w}" height="{h}"></a>')
    return "".join(out) + "\n          "


def web(t, root):
    assert len(t["web"]) == len(WEB), "strings.json web must match WEB in build.py"
    out = []
    for (slug, url), item in zip(WEB, t["web"]):
        img = f"assets/img/web/{slug}.jpg"
        w, h = jpeg_size(os.path.join(HERE, img))
        out.append(f"""
              <li><a href="{url}" target="_blank" rel="noopener"><img src="{root}{img}" alt="" loading="lazy" width="{w}" height="{h}"><span><strong>{html.escape(item["name"])}</strong><small>{html.escape(item["desc"])}</small></span></a></li>""")
    return "".join(out) + "\n            "


def catalog(t, root):
    assert len(t["catalog"]) == len(CATALOG), "strings.json catalog must match CATALOG in build.py"
    out = []
    for n, (slug, item) in enumerate(zip(CATALOG, t["catalog"]), 1):
        thumb = f"assets/img/catalog/{slug}.jpg"
        w, h = jpeg_size(os.path.join(HERE, thumb))
        name, desc = html.escape(item["name"]), html.escape(item["desc"])
        out.append(f"""
          <li class="product reveal">
            <a class="product-img" href="{root}assets/img/catalog/{slug}-full.jpg" aria-label="{html.escape(t['catalog_zoom'])}: {name}">
              <img src="{root}{thumb}" alt="{name}, {desc}" loading="lazy" width="{w}" height="{h}">
              <span class="product-no" aria-hidden="true">{n:02d}</span>
            </a>
            <div class="product-body">
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
          </li>""")
    return "".join(out) + "\n        "


def page_url(lang):
    return SITE_URL + LANGS[lang]


def jsonld(lang, t):
    data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": SITE_URL + "#organization",
                "name": "PT. Wisa Multi Solusi",
                "alternateName": "WISA Multi Solusi",
                "url": SITE_URL,
                "logo": SITE_URL + "assets/img/brand/logo-512.png",
                "image": SITE_URL + "assets/img/og-en.jpg",
                "description": t["meta_desc"],
                "foundingDate": "2024-05-15",
                "email": "wisamultisolusi@gmail.com",
                "telephone": "+62-878-8628-7572",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Citicon Tower Lt. 10, Jl. Letjen S. Parman Kav. 72, RT.4/RW.3, Slipi, Kec. Palmerah",
                    "addressLocality": "Jakarta Barat",
                    "addressRegion": "DKI Jakarta",
                    "postalCode": "11410",
                    "addressCountry": "ID",
                },
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": t["catalog_kicker"],
                    "itemListElement": [
                        {"@type": "Offer", "itemOffered": {
                            "@type": "Product", "name": i["name"], "description": i["desc"],
                            "image": SITE_URL + f"assets/img/catalog/{slug}.jpg"}}
                        for slug, i in zip(CATALOG, t["catalog"])],
                },
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+62-878-8628-7572",
                    "email": "wisamultisolusi@gmail.com",
                    "contactType": "customer service",
                    "availableLanguage": ["Indonesian", "English"],
                },
            },
            {
                "@type": "WebSite",
                "@id": SITE_URL + "#website",
                "url": SITE_URL,
                "name": "PT. Wisa Multi Solusi",
                "publisher": {"@id": SITE_URL + "#organization"},
                "inLanguage": [HREFLANG[l] for l in LANGS],
            },
            {
                "@type": "WebPage",
                "url": page_url(lang),
                "name": t["meta_title"],
                "description": t["meta_desc"],
                "inLanguage": HREFLANG[lang],
                "isPartOf": {"@id": SITE_URL + "#website"},
                "about": {"@id": SITE_URL + "#organization"},
            },
        ],
    }
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def build(lang):
    t = T[lang]
    root = "../" * LANGS[lang].count("/")
    other = [l for l in LANGS if l != lang]
    hreflang = "\n  ".join(
        [f'<link rel="alternate" hreflang="{HREFLANG[l]}" href="{page_url(l)}">' for l in LANGS]
        + [f'<link rel="alternate" hreflang="x-default" href="{page_url(DEFAULT_LANG)}">'])
    switch = "".join(
        f'<a href="{(root + LANGS[l]) or "./"}" hreflang="{HREFLANG[l]}" lang="{HREFLANG[l]}"'
        + (' aria-current="true"' if l == lang else "") + f">{SWITCH_LABEL[l]}</a>"
        for l in LANGS)
    special = {
        "@root": root,
        "@url": page_url(lang),
        "@hreflang": hreflang,
        "@og_image": SITE_URL + "assets/img/" + (f"og-{lang}.jpg" if os.path.exists(os.path.join(HERE, "assets/img", f"og-{lang}.jpg")) else f"og-{DEFAULT_LANG}.jpg"),
        "@og_locale_alt": "\n  ".join(f'<meta property="og:locale:alternate" content="{T[l]["og_locale"]}">' for l in other),
        "@extra_head": EXTRA_HEAD.get(lang, ""),
        "@lang_q": "" if lang == DEFAULT_LANG else f"?lang={lang}",
        "@lang": lang,
        # version stamp for CSS/JS links: changes whenever any of those files change, so browsers
        # (and Hostinger's one-day cache for scripts and styles) pick up new versions straight away
        "@v": hashlib.md5(b"".join(open(os.path.join(HERE, f), "rb").read() for f in sorted(
            glob.glob(os.path.join(HERE, "assets/css/*.css")) + glob.glob(os.path.join(HERE, "assets/js/*.js"))))).hexdigest()[:8],
        "@lang_switch": switch,
        "@wa": f"https://wa.me/{WA_NUMBER}?text={quote(t['wa_text'])}",
        "@wa_catalog": f"https://wa.me/{WA_NUMBER}?text={quote(t['wa_catalog_text'])}",
        "@wa_icon": WA_ICON,
        "@catalog": catalog(t, root),
        "@web": web(t, root),
        "@work_url": WORK_URL + ("" if lang == "id" else "?lang=en"),
        "@jsonld": jsonld(lang, t),
        **{f"@gallery_{k}": gallery(k, t, root) for k in PROJECTS},
    }

    def sub(m):
        key = m.group(1)
        if key.startswith("@"):
            return special[key]
        return html.escape(t[key])

    out = re.sub(r"\{\{([@\w]+)\}\}", sub, TEMPLATE)
    path = os.path.join(HERE, LANGS[lang], "index.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8").write(out)
    print("wrote", os.path.relpath(path, HERE))


def sitemap():
    today = date.today().isoformat()
    alts = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{HREFLANG[l]}" href="{page_url(l)}"/>' for l in LANGS)
    alts += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{page_url(DEFAULT_LANG)}"/>'
    urls = "".join(f"""
  <url>
    <loc>{page_url(l)}</loc>
    <lastmod>{today}</lastmod>{alts}
  </url>""" for l in LANGS)
    urls += f"""
  <url>
    <loc>{SITE_URL}archive/</loc>
    <lastmod>{today}</lastmod>
  </url>"""
    xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">{urls}
</urlset>
"""
    open(os.path.join(HERE, "sitemap.xml"), "w").write(xml)
    open(os.path.join(HERE, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}sitemap.xml\n")
    print("wrote sitemap.xml, robots.txt")


if __name__ == "__main__":
    for lang in LANGS:
        build(lang)
    sitemap()
