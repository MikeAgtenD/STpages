---
name: skintense-pages
description: Generate on-brand, SEO-optimised, Elementor-ready HTML landing pages for skintense.be — a Belgian Korean skincare webshop. Use when asked to create a new page, landing page, product page, brand page, routine page, or blog-style article for Skintense. Covers design system, content strategy, internal linking, typography, colors, hover states, product catalog, routines, blog articles, and SEO keywords.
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

## Repository Map

Read the files below for the specific task at hand. Do not read all files — only what the task requires.

| Task | Read these files |
|---|---|
| New landing page (any topic) | `knowledge/MASTER.md` → `knowledge/layout-sections.md` → `knowledge/products-catalog.md` → `knowledge/seo-strategy.md` |
| Writing Dutch copy | `knowledge/brand-identity.md` → `knowledge/seo-strategy.md` |
| Styling / CSS | `knowledge/typography.md` → `knowledge/color-system.md` → `knowledge/interactive-states.md` |
| Adding products | `knowledge/products-catalog.md` or `knowledge/products-catalog.json` |
| Adding routines | `knowledge/routines-catalog.md` |
| Adding images | `knowledge/images-dictionary.md` |
| Internal links | `knowledge/navigation-links.md` |
| Meta title / description | `knowledge/seo-strategy.md` |
| Blog cross-links | `knowledge/blog-articles.md` |
| Brand pages (ISOV/Corthe/Dermathod) | `knowledge/products-catalog.md` + `knowledge/brand-identity.md` |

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
Product thumbnail: `https://skintense.be/wp-content/uploads/YYYY/MM/[slug]-406x406.jpg`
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
├── MASTER.md              ← Start here — full orientation + boilerplate
├── brand-identity.md      ← Mission, Eline persona, tone, CTA patterns
├── typography.md          ← Fonts, weights, type scale, @font-face snippet
├── color-system.md        ← Every color with use case
├── interactive-states.md  ← Hover/focus/transition specs for all components
├── layout-sections.md     ← All section types with annotated HTML examples
├── navigation-links.md    ← All site URLs + cross-sell strategy
├── seo-strategy.md        ← Keywords, meta patterns, schema, content gaps
├── blog-articles.md       ← All 35 Academy posts with keywords + products
├── products-catalog.md    ← All 84 products by brand/category
├── products-catalog.json  ← Machine-readable product data
├── routines-catalog.md    ← All 14 routines
├── images-dictionary.md   ← All known CDN image URLs
└── images-dictionary.json ← Machine-readable image data
```
