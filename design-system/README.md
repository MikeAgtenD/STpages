# Skintense Design System

Quick reference for creating HTML landing pages that match skintense.be exactly.
All HTML files are self-contained and paste-ready into Elementor's HTML widget.

---

## File Structure

```
design-system/
├── tokens.css      ← CSS custom properties (colors, spacing, fonts)
├── base.css        ← @font-face, body, h1–h6, links, utilities
├── components.css  ← all UI components
└── README.md       ← this file

pages/              ← ready-to-paste Elementor HTML pages
_template.html      ← master template with all sections
knowledge/          ← comprehensive AI-readable knowledge repository
```

---

## Colors

| Token | Hex | Usage |
|---|---|---|
| `--sk-green` | `#4CAF7C` | Primary brand — buttons, accents, h3, step circles |
| `--sk-green-hover` | `#48A675` | Button/link hover |
| `--sk-green-light` | `#52C462` | Light green variant, tag borders |
| `--sk-green-dark` | `#39B54A` | Dark green, btn-white hover text |
| `--sk-green-forest` | `#237A4D` | Hero overlay base color only |
| `--sk-black` | `#000000` | Headings (h1, h2, h4, h5, h6) |
| `--sk-body` | `#555555` | Paragraph text |
| `--sk-muted` | `#7B7B7B` | Secondary/muted text, captions |
| `--sk-gray` | `#B7B8BA` | Disabled, placeholders |
| `--sk-border` | `#E9E9E9` | Borders & dividers |
| `--sk-border-heavy` | `#D9D9D9` | WooCommerce-style borders |
| `--sk-bg-light` | `#F5F5F5` | Light section backgrounds, inputs |
| `--sk-bg-lighter` | `#FAFAFA` | Accordion open content background |
| `--sk-bg-mint` | `#EEF8F3` | Brand mint tint — badge bg, tag bg, icon bg, info box |
| `--sk-sale-bg` | `#FFCED4` | Sale badge background |
| `--sk-sale-text` | `#C2151D` | Sale badge text |
| `--sk-featured-bg` | `#C8ECC6` | Featured badge background |
| `--sk-featured-text` | `#006E00` | Featured badge text |
| `--sk-warm-accent` | `#C4743F` | Warm orange — back-to-top only, avoid in new pages |
| `--sk-star` | `#F5A623` | Star rating yellow |

---

## Typography

> **CRITICAL — Luxia Display weight limitation:**
> Luxia Display exists as a single font file containing only **weight 400**.
> Declaring `font-weight: 500`, `600`, or `700` on a Luxia Display element causes
> browsers to synthesise fake bold, which renders the font incorrectly (distorted strokes).
> **Always use `font-weight: 400` for all h1–h4 headings.**
> Visual weight comes from the font's display letterform design — not CSS weight.

### Fonts

- **Headings (h1–h4):** `Luxia Display` — self-hosted on WordPress CDN
  - woff2: `https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2`
  - woff: `https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff`
  - **font-weight: 400 ONLY**
- **Body / UI (h5+, buttons, labels):** `Poppins` — Google Fonts

### Always include in `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### @font-face snippet (include in every `<style>` block):

```css
@font-face {
  font-family: 'Luxia Display';
  src: url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2') format('woff2'),
       url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff') format('woff');
  font-weight: 400;   /* ONLY value — single-weight font */
  font-style: normal;
  font-display: swap;
}
```

### Type Scale

| Role | Size | Line-height | Font | **Weight** | Color |
|---|---|---|---|---|---|
| Hero display | 56px | 1.15 | Luxia Display | **400** | #fff (on hero) |
| H1 | 48px | 58px | Luxia Display | **400** | #000 |
| H2 | 40px | 55px | Luxia Display | **400** | #000 |
| H3 | 24px | 36px | Luxia Display | **400** | #4CAF7C |
| H4 | 22px | 33px | Luxia Display | **400** | #000 |
| H5 | 18px | 30px | Poppins | 700 | #000 |
| Body large | 18px | 1.6 | Poppins | 400 | #555 |
| Body default | 16px | 32px | Poppins | 400 | #555 |
| Small / label | 14px | 1.4 | Poppins | 400–500 | #555 |
| Caption | 12px | 1.3 | Poppins | 400 | #7B7B7B |
| Eyebrow label | 13px | — | Poppins | 500 | #4CAF7C |
| Uppercase label | 18px | — | Poppins | 500 | #4CAF7C |
| Button text | 16px | 1 | Poppins | 400 | #fff |

**Mobile overrides:** h1 → 32px/42px | h2 → 26–28px/36–38px | h3 → 20–22px

---

## Buttons

```html
<!-- Primary (green) -->
<a href="#" class="sk-btn">Bezoek de winkel</a>

<!-- Outline (green border) -->
<a href="#" class="sk-btn-outline">Ontdek routines</a>

<!-- White solid (use on green/dark backgrounds) -->
<a href="#" class="sk-btn-white">Meer info</a>

<!-- White outline (use on green/dark backgrounds) -->
<a href="#" class="sk-btn-outline-white">Ontdek meer</a>

<!-- Small -->
<a href="#" class="sk-btn sk-btn--sm">In winkelmandje</a>

<!-- Button group -->
<div class="sk-btn-group">
  <a href="#" class="sk-btn">Primary</a>
  <a href="#" class="sk-btn-outline">Secondary</a>
</div>
```

**Button specs:**
- Height: 48px (via line-height)
- Padding: 0 32px
- Border-radius: 3px
- Border: 1.5px solid (matching bg color)
- Font: Poppins 16px weight 400
- Transition: all 0.4s ease

---

## Hover States

| Element | Base state | Hover state |
|---|---|---|
| `.sk-btn` | bg `#4CAF7C`, border `#4CAF7C` | bg `#48A675`, border `#48A675` |
| `.sk-btn` (active) | — | bg `#39B54A` |
| `.sk-btn-outline` | bg transparent, border `#4CAF7C`, color `#4CAF7C` | bg `#4CAF7C`, color `#fff` |
| `.sk-btn-white` | bg `#fff`, color `#000` | box-shadow `0 6px 24px rgba(0,0,0,0.14)`, color `#39B54A` |
| `.sk-btn-outline-white` | bg transparent, border `#fff`, color `#fff` | bg `#fff`, color `#4CAF7C` |
| `.sk-product-card` | shadow `0 2px 12px rgba(0,0,0,0.08)` | shadow `0 6px 24px rgba(0,0,0,0.14)`, translateY(-2px) |
| `.sk-product-card img` | scale 1 | scale(1.04), transition 0.4s |
| `.sk-product-card__name a` | color inherit | color `#4CAF7C` |
| `a` | color `#000` | color `#4CAF7C` |
| `.sk-tag` | bg `#EEF8F3`, border `#52C462` | bg `#4CAF7C`, color `#fff`, border `#4CAF7C` |
| `.sk-accordion label` | bg white | bg `#F5F5F5`, color `#4CAF7C` |
| `.sk-accordion :checked + label` | — | bg `#EEF8F3`, color `#4CAF7C`, `+` → `−` |
| `.sk-accordion__content` | max-height 0 | max-height 600px, transition 0.35s ease |

**Transition values:**
- Buttons, links, cards: `0.4s ease`
- Small icons, nav links: `0.3s`
- Nav dropdowns: `0.35s`
- Product image zoom: `0.2s ease-out`
- Accordions: `0.35s ease`

**Box-shadows:**
- Card resting: `0 2px 12px rgba(0,0,0,0.08)`
- Card hover lift: `0 6px 24px rgba(0,0,0,0.14)`
- Sticky header: `0 3px 15px rgba(0,0,0,0.06)`
- Dropdown menus: `0 4px 24px rgba(0,0,0,0.06)`

---

## Layout

```html
<!-- Standard section -->
<section class="sk-section">
  <div class="sk-container">
    <!-- content -->
  </div>
</section>

<!-- Light gray background -->
<section class="sk-section sk-section--gray">

<!-- Green background -->
<section class="sk-section sk-section--green">

<!-- Smaller padding -->
<section class="sk-section sk-section--sm">
```

**Container:** max-width 1200px, padding 0 24px
**Section vertical padding:** 64px desktop / 40px mobile

---

## Grid

```html
<!-- 3 columns -->
<div class="sk-grid sk-grid--3">
  <div>...</div>
  <div>...</div>
  <div>...</div>
</div>

<!-- 4 columns (becomes 2 on tablet, 1 on mobile) -->
<div class="sk-grid sk-grid--4">
```

---

## Hero

```html
<div class="sk-hero" style="background-image: url('IMAGE_URL');">
  <div class="sk-hero__overlay"></div>
  <div class="sk-hero__content">
    <div class="sk-hero__inner">
      <span class="sk-eyebrow">Dagelijkse verzorging</span>
      <h1>Routines die uw huid<br>doen stralen.</h1>
      <p>Korte beschrijving van de routine of categorie.</p>
      <div class="sk-btn-group">
        <a href="/shop/" class="sk-btn">Bezoek de winkel</a>
        <a href="/product-category/routines/" class="sk-btn-outline-white">Ontdek routines</a>
      </div>
    </div>
  </div>
</div>
```

**Overlay variants:**
- `.sk-hero__overlay` — dark green `rgba(35,122,77,0.72)`
- `.sk-hero__overlay--light` — dark `rgba(0,0,0,0.35)`
- `.sk-hero__overlay--gradient` — left-to-right green fade

---

## Product Card

```html
<div class="sk-product-card">
  <div class="sk-product-card__image">
    <div class="sk-product-card__badges">
      <span class="sk-badge sk-badge--green">Uitgelicht</span>
    </div>
    <img src="PRODUCT_IMG_URL" alt="Product naam">
  </div>
  <div class="sk-product-card__body">
    <span class="sk-product-card__brand">ISOV</span>
    <p class="sk-product-card__name">
      <a href="https://skintense.be/product/naam/">Complex AC Bubble Cleanser</a>
    </p>
    <div class="sk-product-card__price">
      <span class="current">€ 51,99</span>
    </div>
  </div>
  <div class="sk-product-card__footer">
    <a href="https://skintense.be/product/naam/" class="sk-btn sk-btn--sm">In winkelmandje</a>
  </div>
</div>
```

**Image URL pattern:** `https://skintense.be/wp-content/uploads/YYYY/MM/[product-slug]-406x406.jpg`

---

## Routine Steps

```html
<div class="sk-steps">
  <div class="sk-step">
    <div class="sk-step__number">1</div>
    <div class="sk-step__body">
      <span class="sk-step__label">Stap 1 — Ochtend & Avond</span>
      <h3>Double Cleansing</h3>
      <p>Begin met een cleansing oil om make-up en SPF te verwijderen, gevolgd door een water-based cleanser.</p>
    </div>
  </div>
  <!-- repeat per step -->
</div>
```

---

## FAQ Accordion (no JavaScript)

```html
<div class="sk-accordion">
  <div class="sk-accordion__item">
    <input type="checkbox" id="faq-1" class="sk-accordion__toggle">
    <label for="faq-1" class="sk-accordion__label">Wat is Korean skincare?</label>
    <div class="sk-accordion__content">
      <div class="sk-accordion__content-inner">
        <p>Korean skincare richt zich op...</p>
      </div>
    </div>
  </div>
</div>
```

---

## CTA Strip

```html
<div class="sk-cta-strip">
  <div class="sk-cta-strip__inner">
    <span class="sk-eyebrow">Skintense Academy</span>
    <h2>Meer weten over je huid?</h2>
    <p>Ontdek onze gratis skincare guides, routines en tips.</p>
    <a href="https://skintense.be/skintense-academy/" class="sk-btn-white">Bezoek de Academy</a>
  </div>
</div>
```

---

## Badges & Tags

```html
<!-- Badges -->
<span class="sk-badge sk-badge--green">Uitgelicht</span>
<span class="sk-badge sk-badge--sale">-10%</span>
<span class="sk-badge sk-badge--brand">ISOV</span>

<!-- Category tags -->
<div class="sk-tag-group">
  <span class="sk-tag sk-tag--active">Korean Skincare</span>
  <span class="sk-tag">Anti-aging</span>
  <span class="sk-tag">Gevoelige huid</span>
</div>
```

---

## Key Image URLs (WordPress CDN)

```
Logo:
https://skintense.be/wp-content/uploads/2025/10/skintense-logo-by-belleline-var-1-scaled-e1780488262967.png

Favicon:
https://skintense.be/wp-content/uploads/2025/10/cropped-icon-32x32.png

Hero desktop:
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-36.webp

Hero mobile:
https://skintense.be/wp-content/uploads/2026/06/mobile-second.webp

Section images:
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp   (split section — model)
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-30.webp   (split section)
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-32.webp   (split section)
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-28.webp   (split section)

Academy / blog background:
https://skintense.be/wp-content/uploads/2026/02/ChatGPT-Image-13-feb-2026-17_40_47.png

Luxia Display font:
https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2
https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff
```

---

## Internal URL Reference

| Page | URL |
|---|---|
| Full shop | `https://skintense.be/shop/` |
| Reinigers | `https://skintense.be/product-category/huidverzorging/reinigers/` |
| Toners | `https://skintense.be/product-category/huidverzorging/toners/` |
| Serums | `https://skintense.be/product-category/huidverzorging/serums/` |
| Boosters & Ampoules | `https://skintense.be/product-category/huidverzorging/boosters-ampoules/` |
| Maskers | `https://skintense.be/product-category/huidverzorging/maskers/` |
| Peelings & Exfolianten | `https://skintense.be/product-category/huidverzorging/peelings-exfolianten/` |
| Dag- & Nachtcrème | `https://skintense.be/product-category/huidverzorging/dag-nachtcreme/` |
| Zonbescherming | `https://skintense.be/product-category/huidverzorging/zonbescherming/` |
| Oogverzorging | `https://skintense.be/product-category/oogverzorging/` |
| Routines | `https://skintense.be/product-category/routines/` |
| ISOV brand | `https://skintense.be/merk/isov/` |
| Corthe brand | `https://skintense.be/merk/corthe/` |
| Dermathod brand | `https://skintense.be/merk/dermathod/` |
| Blossco brand | `https://skintense.be/merk/blossco/` |
| Academy (blog) | `https://skintense.be/skintense-academy/` |
| Contact | `https://skintense.be/contacteer-ons/` |
| FAQ | `https://skintense.be/veelgestelde-vragen/` |
| Sale | `https://skintense.be/on-sale-product/` |

---

## Elementor Paste Instructions

1. In Elementor, add a **"HTML" widget** to a full-width section
2. Paste the entire contents of the `.html` file
3. The CSS `<style>` block at the top is included — Elementor renders it inline
4. Remove the outer `<html>`, `<head>`, `<body>` tags if Elementor complains — keep everything from `<style>` down to the last `</div>`
5. For full-page replacement: use Elementor's **Custom HTML** page template

---

## Brands Available at Skintense

| Brand | Focus | Products |
|---|---|---|
| **ISOV** | Professional Korean skincare, salon-grade | 57 products |
| **Corthe** | Dermo-cosmetic, sensitive/acne skin | 17 products |
| **Dermathod** | Medical-grade skincare, targeted treatments | 5 products |
| **Blossco** | Wimpers & make-up | 5 products |

---

## Contact Info (for footer sections)

- Phone: +32 471 19 60 73
- Email: info@skintense.be
- Address: Astridlaan 242, 3900 Pelt, België
- Instagram: @skintense_by_belleline
- Facebook: facebook.com/profile.php?id=61587591755487
- Hours (online): Doorlopend bereikbaar
- Hours (store): Enkel op afspraak
