# Skintense — AI Knowledge Repository Master Index

**Read this file first.** It gives you everything you need to orient yourself before creating a Skintense landing page.

---

## Brand Summary

**Skintense** is a Belgian online skincare store operated by Eline Bleyen, owner of Belleline Beautysalon in Pelt, Belgium. The store specialises in **professional Korean skincare** (K-beauty) and European dermo-cosmetic brands, making salon-grade skincare accessible for home use. The site is built on **WordPress + WooCommerce + Elementor**, serves the Dutch-speaking Belgian market, and sells 4 brands (ISOV, Corthe, Dermathod, Blossco) across 84 individual products and 14 curated routines. All content is written in **Dutch (Belgian)** with a warm, expert, result-focused tone.

---

## 5 Most Important Things to Know

1. **Luxia Display font-weight is ALWAYS 400.** The font file is a single-weight display font. Never write `font-weight: 500/600/700` with Luxia Display — it causes distorted synthetic bold. Use `font-weight: 400` for all h1–h4 headings.
2. **Primary brand green is `#4CAF7C`.** Used for buttons, h3 headings, step circles, tags (active), eyebrow labels, CTA strip backgrounds.
3. **Buttons always have `border-radius: 3px`** (not 4px, not pill, not 0). Primary height is 48px, padding 0 32px.
4. **All content is in Dutch (Belgian).** Use "je/jou" (informal you). Never use "u" (formal). CTAs use verbs like "Bekijk", "Ontdek", "Bezoek", "Lees meer".
5. **Every page must link to products.** Each landing page must include at least 4 product cards with real Skintense product URLs, 1 routine CTA, and 1 Academy (blog) link.

---

## How to Use This Repository

1. **Read MASTER.md** (this file) for orientation
2. **Read `brand-identity.md`** to understand tone, audience, and content style
3. **Read `layout-sections.md`** to know which sections to use and how to build them
4. **Read `products-catalog.md`** or `products-catalog.json` to pick relevant products for the page topic
5. **Read `seo-strategy.md`** to determine which keywords to target and how to write meta tags
6. **Read `typography.md`** and `color-system.md`for exact CSS specs
7. **Read `images-dictionary.md`** for real image URLs to use in the page
8. **Read `navigation-links.md`** to find correct internal links for cross-selling
9. Use `_template.html` and existing `pages/*.html` as starting templates

---

## File Index

| File | Purpose | When to read |
|---|---|---|
| `MASTER.md` | Entry point, quick facts, index | Always, first |
| `brand-identity.md` | Mission, tone, audience, Eline persona | Writing any copy |
| `typography.md` | Font specs, weight warning, type scale | Adding headings or CSS |
| `color-system.md` | Every color with exact use case | Styling any element |
| `interactive-states.md` | Hover/focus/transition specs | Adding buttons, cards, accordions |
| `layout-sections.md` | Section types with annotated HTML | Building page structure |
| `navigation-links.md` | All internal URLs, cross-sell strategy | Adding links |
| `seo-strategy.md` | Keywords, meta patterns, content gaps | Writing titles, metas, content |
| `blog-articles.md` | All 35 blog articles with metadata | Cross-linking to Academy |
| `products-catalog.md` | All 84 products by brand/category | Selecting products for a page |
| `routines-catalog.md` | All 14 routines with included products | Routine pages or cross-selling |
| `images-dictionary.md` | Every known image URL with context | Adding images to a page |
| `products-catalog.json` | Machine-readable product data | Programmatic product selection |
| `images-dictionary.json` | Machine-readable image data | Programmatic image selection |

---

## Task → Files to Read

| Task | Files to read |
|---|---|
| Create a new landing page | MASTER.md → layout-sections.md → products-catalog.md → seo-strategy.md → brand-identity.md |
| Create a brand page (ISOV / Corthe / Dermathod) | products-catalog.md → brand-identity.md → layout-sections.md → navigation-links.md |
| Create a routine/skin concern page | routines-catalog.md → products-catalog.md → layout-sections.md → blog-articles.md → seo-strategy.md |
| Write Dutch copy for a page | brand-identity.md → seo-strategy.md |
| Add product grid to a page | products-catalog.md → images-dictionary.md → layout-sections.md |
| Write meta title + description | seo-strategy.md → brand-identity.md |
| Add internal links | navigation-links.md → blog-articles.md |
| Style any element correctly | typography.md → color-system.md → interactive-states.md |
| Add images | images-dictionary.md → images-dictionary.json |

---

## Boilerplate — Always Paste at Top of Every Page `<style>` Block

```css
/* === SKINTENSE DESIGN SYSTEM === */
/* CRITICAL: Luxia Display font-weight is 400 ONLY — single-weight font */
@font-face {
  font-family: 'Luxia Display';
  src: url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2') format('woff2'),
       url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff') format('woff');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
:root {
  --sk-green:         #4CAF7C;
  --sk-green-hover:   #48A675;
  --sk-green-dark:    #39B54A;
  --sk-green-forest:  #237A4D;
  --sk-black:         #000000;
  --sk-body:          #555555;
  --sk-muted:         #7B7B7B;
  --sk-border:        #E9E9E9;
  --sk-bg-light:      #F5F5F5;
  --sk-bg-lighter:    #FAFAFA;
  --sk-bg-mint:       #EEF8F3;
  --sk-white:         #FFFFFF;
  --sk-font-heading:  'Luxia Display', Georgia, serif;
  --sk-font-body:     'Poppins', -apple-system, sans-serif;
}
```

**Google Fonts `<link>` to include in `<head>` (BEFORE the `<style>` block):**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

---

## Quick Brand Facts

| Fact | Value |
|---|---|
| Site URL | https://skintense.be |
| Market | Belgium (Dutch-speaking) |
| Language | Dutch — informal "je/jou" |
| Owner | Eline Bleyen |
| Salon | Belleline Beautysalon |
| Address | Astridlaan 242, 3900 Pelt, België |
| Phone | +32 471 19 60 73 |
| Email | info@skintense.be |
| Instagram | @skintense_by_belleline |
| Total products | 84 individual + 14 routines |
| Brands | ISOV (57), Corthe (17), Dermathod (5), Blossco (5) |
| CMS | WordPress + WooCommerce + Elementor |
| Primary green | #4CAF7C |
| Heading font | Luxia Display (weight 400 ONLY) |
| Body font | Poppins |
| Button border-radius | 3px |
| Button height | 48px |
