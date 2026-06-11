---
name: skintense-pages
description: Generate on-brand, SEO-optimised, Elementor-ready HTML landing pages for skintense.be — a Belgian Korean skincare webshop. Use when asked to create a new page, landing page, product page, brand page, routine page, or blog-style article for Skintense. Covers design system, content strategy, internal linking, typography, colors, hover states, synced WooCommerce product data (woo-products.json), WordPress media library (media-library.json), routines, blog articles, and SEO keywords.
---

# Skintense — Page Generation Skill

Skintense is a Belgian online skincare store (WordPress + WooCommerce + Elementor) selling professional Korean skincare. Pages are self-contained HTML files that paste directly into Elementor's HTML widget.

## 8 Non-Negotiable Rules

1. **Luxia Display = font-weight 400 ONLY.** Single-weight font — never 500/600/700 on h1–h4. Fake bold breaks the rendering.
2. **Primary green is `#4CAF7C`.** Buttons, h3, step circles, eyebrows, active tags, CTA strip.
3. **Button border-radius is always `3px`.** (Exception: `.sk-hero-v3__btn` uses border-radius 0 — square corners in the hero only.)
4. **All copy is Dutch (Belgian), informal "je/jou".** Never "u". CTAs: "Bekijk", "Ontdek", "Bezoek", "Shop nu".
5. **Every page must link to real Skintense product URLs.** Minimum: 4 product cards, 1 routine CTA, 1 Academy link.
6. **Always use `sk-hero-v3` for the hero section.** The old `div.sk-hero` with background-image is deprecated. See the boilerplate below.
7. **Leaf/frame images are hero decorations only.** `Mask-Group-34/30/32.webp` are botanical cutouts for the hero — NEVER use them as product card thumbnails or content images.
8. **Button hover text must stay readable.** `.sk-btn-outline:hover` and `.sk-hero-v3__btn--secondary:hover` must include `color: #fff`. Never let green text appear on a green background.

---

## Data Sources — Products & Images

Live shop data is synced from WooCommerce/WordPress into `knowledge/*.json`. **Always use synced files over static catalogs or guessed URLs.**

### Source priority

| What you need | Read first | Fallback | Never use |
|---|---|---|---|
| Product name, price, URL, categories | `knowledge/woo-products.json` | `knowledge/product-images-live.json` | Guessed slugs or URLs |
| Product card image (406×406) | `woo-products.json` → `product.image.thumbnail_406` | `product-images-live.json` → `image_url` | Hero leaf images, URL patterns |
| Pick products for a page topic | `woo-products.json` filtered by `categories`, `tags`, `brand` | `knowledge/products-catalog.md` | Random products |
| Hero / UI / brand images | `knowledge/images-dictionary.json` | `knowledge/media-library.json` filtered by `type` | Product thumbnails as hero art |
| Browse all uploaded images | `knowledge/media-library.json` | — | Invented CDN paths |
| Routines / bundle products | `knowledge/routines-catalog.md` + `woo-products.json` (`categories` contains `routines`) | — | — |
| Rich editorial context (ingredients, best_for) | `knowledge/products-catalog.md` / `.json` | `woo-products.json` → `attributes`, `short_description` | — |

### Keeping data fresh

```bash
npm run sync:check     # test credentials + show what will work
npm run sync:products  # pull all WooCommerce products → woo-products.json
npm run sync:media     # pull WordPress media library → media-library.json
npm run sync           # both
```

Files include a `synced_at` timestamp at the top. If products or prices look wrong, ask the user to re-run sync before generating pages.

---

### `knowledge/woo-products.json` — primary product source

Synced from WooCommerce. **This is the source of truth for all product cards.**

**File wrapper:**
```json
{
  "synced_at": "2026-06-11T12:14:53.272Z",
  "source": "https://skintense.be/wp-json/wc/v3/products",
  "total": 99,
  "products": [ /* array below */ ]
}
```

**Each product object:**
```json
{
  "id": 6169,
  "name": "Complex AC Bubble Cleanser",
  "slug": "complex-ac-bubble-cleanser",
  "url": "https://skintense.be/product/complex-ac-bubble-cleanser/",
  "brand": "ISOV",
  "type": "simple",
  "status": "publish",
  "price": "51.99",
  "regular_price": "51.99",
  "sale_price": null,
  "on_sale": false,
  "short_description": "Zachte schuimreiniger voor vette en acnegevoelige huid.",
  "categories": [{ "id": 382, "name": "Reinigers", "slug": "reinigers" }],
  "tags": [{ "id": 331, "name": "acne-gevoelig", "slug": "acne-gevoelig" }],
  "skin_types": [],
  "attributes": [{ "name": "Inhoud", "options": ["150ml"] }],
  "rating": "4.79",
  "reviews": 14,
  "image": {
    "id": 7476,
    "url": "https://skintense.be/wp-content/uploads/2026/02/product-full.jpg",
    "thumbnail_406": "https://skintense.be/wp-content/uploads/2026/02/product-406x406.jpg",
    "alt": "Complex AC Bubble Cleanser"
  },
  "all_images": [
    { "id": 7476, "url": "…full.jpg", "thumbnail_406": "…-406x406.jpg", "alt": "…" }
  ]
}
```

**Field guide:**

| Field | Use when building pages |
|---|---|
| `slug` | Internal reference only — always use `url` for links |
| `url` | `href` on product card links and CTAs |
| `name` | Product card title, routine step labels |
| `brand` | `.sk-product-card__brand` span — may be `null` for routines |
| `price` | Display as `€{price}` with comma decimal (Belgian format: `€51,99`) |
| `on_sale` + `sale_price` | Show strikethrough `regular_price` when `on_sale` is true |
| `short_description` | Card subtitle or intro copy — already plain text |
| `categories[].slug` | Filter products: `reinigers`, `toners`, `serums`, `routines`, `zonbescherming`, etc. |
| `tags[].slug` | Filter by concern: `acne-gevoelig`, `droge-huid`, `anti-aging`, etc. |
| `attributes` | Volume (`Inhoud`), full ingredient list (`Ingrediëntenlijst`) |
| `rating` / `reviews` | Optional star display on cards |
| `image.thumbnail_406` | **Always use for `.sk-product-card__image img src`** |
| `image.url` | Full-size only — hero features, not product cards |
| `all_images` | Gallery products with multiple angles |

**How to pick products for a page:**

```
Acne page     → filter tags: acne-gevoelig, reiniging  OR categories: reinigers, serums
Droge huid    → filter tags: droge-huid, hydratatie     OR categories: dag-nachtcreme
ISOV brand    → filter brand: "ISOV"
Routine page  → filter categories slug: "routines"
SPF page      → filter categories slug: "zonbescherming"
```

**Product card HTML — always built from `woo-products.json`:**

```html
<div class="sk-product-card">
  <div class="sk-product-card__image">
    <img src="{product.image.thumbnail_406}" alt="{product.image.alt || product.name}">
  </div>
  <div class="sk-product-card__body">
    <span class="sk-product-card__brand">{product.brand}</span>
    <span class="sk-product-card__name">
      <a href="{product.url}">{product.name}</a>
    </span>
    <div class="sk-product-card__price">
      <span class="current">€{product.price with comma}</span>
    </div>
  </div>
  <div class="sk-product-card__footer">
    <a href="{product.url}" class="sk-btn">Bekijk product</a>
  </div>
</div>
```

**Never:**
- Guess image URLs from slug patterns like `[slug]-406x406.jpg` — filenames are unpredictable
- Use `Mask-Group-34/30/32.webp` or `Group-44.webp` as product thumbnails
- Hardcode prices — always read from sync data

---

### `knowledge/product-images-live.json` — quick image lookup

Flat array, regenerated on every product sync. Use when you only need slug → image + price without loading the full catalog.

```json
{
  "slug": "complex-ac-bubble-cleanser",
  "name": "Complex AC Bubble Cleanser",
  "url": "https://skintense.be/product/complex-ac-bubble-cleanser/",
  "image_url": "https://skintense.be/wp-content/uploads/2026/02/product-406x406.jpg",
  "price_eur": "51.99"
}
```

Prefer `woo-products.json` when you also need categories, brand, or descriptions.

---

### `knowledge/media-library.json` — full image catalog

Synced from the WordPress media library (or built from products + dictionary when API unavailable).

**File wrapper:**
```json
{
  "synced_at": "2026-06-11T12:15:01.370Z",
  "source": "https://skintense.be/wp-json/wp/v2/media",
  "total": 558,
  "images": [ /* array below */ ]
}
```

**Each image object:**
```json
{
  "id": 8654,
  "filename": "skintense-routine-bc1f60d2.png",
  "url": "https://skintense.be/wp-content/uploads/2026/06/skintense-routine-….png",
  "alt": "Intense Anti-Aging 30, 50",
  "caption": "",
  "title": "skintense-routine-bc1f60d2.png",
  "mime_type": "image/png",
  "width": 2048,
  "height": 2048,
  "upload_date": "2026-06",
  "type": "product-image",
  "product_post_id": 8284,
  "product_slug": "hormonaal-breakout-basisroutine",
  "product_name": "Hormonaal Breakout Basisroutine",
  "thumbnail_406": "https://skintense.be/wp-content/uploads/2026/06/…-406x406.png",
  "sizes": { "woocommerce_thumbnail": { "url": "…", "width": 406, "height": 406 } }
}
```

**Image `type` values — where each may be used:**

| `type` | Use on page | Never use for |
|---|---|---|
| `product-image` | Product cards (prefer `woo-products.json` instead) | Hero, backgrounds |
| `product-thumbnail` | Product cards | Hero decorations |
| `hero` | Hero slide backgrounds (CSS `background-image`) | Product cards |
| `hero-mobile` | Hero at `@media (max-width: 768px)` | Product cards |
| `hero-decoration` | `.sk-hero-v3__leaf--top/left/right` only, `aria-hidden` | Product cards, content |
| `hero-product-image` | `.sk-hero-v3__product--1` or `--2` in hero slider | Product cards |
| `logo` | Header, footer | Anything else |
| `favicon` | `<link rel="icon">` | Anything else |
| `cta-background` | CTA strip `background-image` with dark overlay | Product cards |
| `content-image` | Split sections, lifestyle blocks | Product cards |
| `font` | `@font-face src` only | `<img>` tags |
| `uncategorized` | Inspect `alt`/`filename` before using | Assume nothing |

**How to find the right image:**
1. Product card → `woo-products.json` (not media-library)
2. Hero leaves/frames → `images-dictionary.json` entries with `type: hero-decoration`
3. Lifestyle/section background → `media-library.json` filtered by `type: content-image`, check `alt`
4. Unknown image → search `media-library.json` by `product_slug`, `alt`, or `filename`

---

### `knowledge/images-dictionary.json` — curated UI reference

Human- and AI-readable catalog of **site UI images** (hero, logo, fonts) plus synced product thumbnails. Entries have an `id` string (not numeric).

```json
{
  "id": "hero-leaf-top",
  "url": "https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp",
  "description": "Decorative botanical leaf — top-center hero frame. ONLY .sk-hero-v3__leaf--top.",
  "type": "hero-decoration",
  "format": "webp",
  "dimensions": "566x162",
  "used_on": [".sk-hero-v3__leaf--top (all pages)"],
  "css_token": null,
  "notes": "aria-hidden=true, alt='' always. Decorative only."
}
```

Synced product entries use `id: "wp-media-{id}"` and include `product_slug` + `thumbnail_406`.

For hero/UI work, read `images-dictionary.json`. For product work, read `woo-products.json`.

---

### Legacy sources (secondary)

| File | Status | When to use |
|---|---|---|
| `knowledge/products-catalog.json` | Static, may be stale | `best_for`, `key_ingredients`, `used_in_routines` not in woo sync |
| `knowledge/products-catalog.md` | Static, human-readable | Editorial context, ingredient stories |
| `knowledge/images-dictionary.md` | Static reference | Image usage rules in prose |
| `knowledge/routines-catalog.md` | Static | Routine step descriptions, bundle slugs |

Cross-reference legacy files with `woo-products.json` for current prices and image URLs.

---

## Repository Map

Read the files below for the specific task at hand. Do not read all files — only what the task requires.

| Task | Read these files |
|---|---|
| New landing page (any topic) | `knowledge/MASTER.md` → `knowledge/layout-sections.md` → `knowledge/woo-products.json` → `knowledge/seo-strategy.md` |
| Writing Dutch copy | `knowledge/brand-identity.md` → `knowledge/seo-strategy.md` |
| Styling / CSS | `knowledge/typography.md` → `knowledge/color-system.md` → `knowledge/interactive-states.md` |
| Adding products (verified data) | `knowledge/woo-products.json` |
| Adding products (rich context) | `knowledge/products-catalog.md` |
| Adding routines | `knowledge/routines-catalog.md` |
| Adding images | `knowledge/images-dictionary.json` (hero/UI) + `knowledge/woo-products.json` (product images) |
| Finding a specific image | `knowledge/media-library.json` |
| Internal links | `knowledge/navigation-links.md` |
| Meta title / description | `knowledge/seo-strategy.md` |
| Blog cross-links | `knowledge/blog-articles.md` |
| Brand pages (ISOV/Corthe/Dermathod) | `knowledge/woo-products.json` filtered by `brand` + `knowledge/brand-identity.md` |

---

## Required CSS Boilerplate

Paste at the top of every page's `<style>` block:

```css
@font-face {
  font-family: 'Luxia Display';
  src: url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2') format('woff2'),
       url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff') format('woff');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
:root {
  --sk-green:#4CAF7C; --sk-green-hover:#48A675; --sk-green-dark:#39B54A;
  --sk-green-forest:#237A4D; --sk-black:#000; --sk-body:#555;
  --sk-muted:#7B7B7B; --sk-border:#E9E9E9; --sk-bg-light:#F5F5F5;
  --sk-bg-lighter:#FAFAFA; --sk-bg-mint:#EEF8F3; --sk-white:#fff;
  --sk-font-heading:'Luxia Display',Georgia,serif;
  --sk-font-body:'Poppins',-apple-system,sans-serif;
}
```

Add this `<link>` in `<head>` before the style block:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

---

## Hero Section (sk-hero-v3) — Copy This Exactly

The hero is a 2-slide slider. Only change: slide 1 eyebrow/H1/text/buttons, slide 2 eyebrow/H2/text/buttons. All images and all CSS/JS stay identical across every page.

```html
<!-- SLIDE 1 content area — customise per page -->
<p class="sk-hero-v3__eyebrow">EYEBROW TEKST</p>
<h1 class="sk-hero-v3__title">H1 Paginatitel hier.</h1>
<p class="sk-hero-v3__text">2 zinnen — voordeel voor de bezoeker.</p>
<div class="sk-hero-v3__buttons">
  <a class="sk-hero-v3__btn sk-hero-v3__btn--primary" href="/product/[slug]/">Primaire CTA</a>
  <a class="sk-hero-v3__btn sk-hero-v3__btn--secondary" href="/product-category/[cat]/">Secundaire CTA</a>
</div>

<!-- SLIDE 2 content area — customise per page -->
<p class="sk-hero-v3__eyebrow">EYEBROW SLIDE 2</p>
<h2 class="sk-hero-v3__title">H2 Slide 2 titel.</h2>
<p class="sk-hero-v3__text">2 zinnen over het tweede product/thema.</p>
<div class="sk-hero-v3__buttons">
  <a class="sk-hero-v3__btn sk-hero-v3__btn--primary" href="/shop/">Bezoek de shop</a>
  <a class="sk-hero-v3__btn sk-hero-v3__btn--secondary" href="/product-category/[cat]/">Ontdek categorie</a>
</div>
```

For the complete hero HTML+CSS+JS, see `knowledge/layout-sections.md` → Section 1.

**Hero image cheat sheet:**
- Leaf top: `Mask-Group-34.webp` (decorative, aria-hidden)
- Leaf left: `Mask-Group-30.webp` (decorative, aria-hidden)
- Leaf right: `Mask-Group-32.webp` (decorative, aria-hidden)
- Slide 1 product: `Mask-Group-28.webp` — `loading="eager" fetchpriority="high"`
- Slide 2 product: `Group-44.webp` — use `data-src` (lazy via JS)
- Slide 2 bg: `Mask-Group-36.webp` + `mobile-second.webp` — referenced in hero CSS only

---

## Page Structure (Recommended Order)

1. **Hero (sk-hero-v3)** — 2-slide slider, H1, 2 CTAs per slide
2. **Tag strip** (optional) — category navigation pills
3. **Intro** — 2–3 sentence lead paragraph, max-width 720px centered
4. **Benefit grid** — 3 USPs, gray background
5. **Routine steps** — numbered, with product links per step
6. **Product grid** — 4–8 products with real URLs
7. **Split section** — brand story or expert quote, gray bg
8. **Testimonials** — 3 quotes, gray bg
9. **CTA strip** — full-width green background
10. **FAQ accordion** — 4–6 questions (CSS-only, no JS)
11. **Footer nav** — internal links

Background alternation: white → gray → white → gray → green → white. Never two greens in a row.

---

## Key URLs

```
Shop:       https://skintense.be/shop/
Routines:   https://skintense.be/product-category/routines/
ISOV:       https://skintense.be/merk/isov/
Corthe:     https://skintense.be/merk/corthe/
Dermathod:  https://skintense.be/merk/dermathod/
Academy:    https://skintense.be/skintense-academy/
Contact:    https://skintense.be/contacteer-ons/
Product:    https://skintense.be/product/[slug]/
```

Hero leaf top:    `https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp`
Hero leaf left:   `https://skintense.be/wp-content/uploads/2026/06/Mask-Group-30.webp`
Hero leaf right:  `https://skintense.be/wp-content/uploads/2026/06/Mask-Group-32.webp`
Hero slide 1 img: `https://skintense.be/wp-content/uploads/2026/06/Mask-Group-28.webp`
Hero slide 2 img: `https://skintense.be/wp-content/uploads/2026/06/Group-44.webp`
Hero slide 2 bg:  `https://skintense.be/wp-content/uploads/2026/06/Mask-Group-36.webp`
Hero slide 2 mob: `https://skintense.be/wp-content/uploads/2026/06/mobile-second.webp`
Product thumbnail: read `thumbnail_406` from `woo-products.json` — never guess from slug
CTA strip bg:     `https://skintense.be/wp-content/uploads/2026/02/ChatGPT-Image-13-feb-2026-17_40_47.png`

---

## Existing Pages (Use as Templates)

The `pages/` directory contains 10 completed pages. Use them as working templates:

- `pages/korean-skincare-routine.html` — routine page template
- `pages/acne-routine.html` — skin concern page
- `pages/isov-belgie.html` — brand page template
- `pages/beste-korean-skincare-producten.html` — overview/list page

The `_template.html` file contains all section types in one master file.

---

## Contact (for footers)

```
+32 471 19 60 73 | info@skintense.be | Astridlaan 242, 3900 Pelt
Instagram: @skintense_by_belleline
```

---

## Knowledge Files Reference

```
knowledge/
├── MASTER.md                  ← Start here — full orientation + boilerplate
├── brand-identity.md          ← Mission, Eline persona, tone, CTA patterns
├── typography.md              ← Fonts, weights, type scale, @font-face snippet
├── color-system.md            ← Every color with use case
├── interactive-states.md      ← Hover/focus/transition specs for all components
├── layout-sections.md         ← All section types with annotated HTML examples
├── navigation-links.md        ← All site URLs + cross-sell strategy
├── seo-strategy.md            ← Keywords, meta patterns, schema, content gaps
├── blog-articles.md           ← All 35 Academy posts with keywords + products
│
│  ── Synced from WooCommerce/WordPress (run npm run sync) ──
├── woo-products.json          ← ★ PRIMARY — all products, prices, verified images
├── product-images-live.json   ← Quick slug → image_url + price lookup
├── media-library.json         ← All WordPress media with type classification
├── images-dictionary.json     ← Curated UI images + synced product thumbnails
│
│  ── Static / editorial (secondary) ──
├── products-catalog.md        ← Product stories, ingredients, best_for
├── products-catalog.json      ← Legacy machine-readable catalog (may be stale)
├── routines-catalog.md        ← All 14 routines with step descriptions
└── images-dictionary.md       ← Image usage rules in prose
```

**Sync scripts** (project root):

```
sync-woocommerce.js   → woo-products.json + product-images-live.json
sync-media.js         → media-library.json + images-dictionary.json
sync-check.js         → credential + connectivity diagnostics
```
