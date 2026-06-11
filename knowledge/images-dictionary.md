# Skintense — Images Dictionary

Complete reference for all known images hosted on the Skintense WordPress CDN.

---

## ⚠️ Critical: Hero Image Roles

The hero slider (`sk-hero-v3`) uses images in very specific roles. **Do not reuse decorative leaf/frame images as content images** — they are transparent PNG/WebP cutouts designed to float over the hero, not square product thumbnails.

| Image | Role | NEVER use as |
|---|---|---|
| `Mask-Group-34.webp` | Top decorative leaf frame | Card thumbnail, section image |
| `Mask-Group-30.webp` | Bottom-left decorative leaf | Card thumbnail, section image |
| `Mask-Group-32.webp` | Bottom-right decorative leaf | Card thumbnail, section image |
| `Mask-Group-28.webp` | Hero slide 1 — product/routine lifestyle shot | Decorative element |
| `Group-44.webp` | Hero slide 2 — serum product group | Decorative element |
| `Mask-Group-36.webp` | Hero slide 2 — full-bleed background photo | Slide 1 background |
| `mobile-second.webp` | Hero slide 2 — mobile background | Desktop backgrounds |

---

## Brand Assets

### Logo

```
https://skintense.be/wp-content/uploads/2025/10/skintense-logo-by-belleline-var-1-scaled-e1780488262967.png
```

| Field | Value |
|---|---|
| Description | Full wordmark "skintense by belleline" — dark text on transparent background |
| Format | PNG (transparency) |
| Used on | Header, footer, all pages |
| Notes | Use on white/light backgrounds |

---

### Favicon

```
https://skintense.be/wp-content/uploads/2025/10/cropped-icon-32x32.png
```

| Field | Value |
|---|---|
| Description | Brand icon mark, 32×32px |
| Format | PNG |

---

## Hero Slider — `sk-hero-v3` Images

All images below are used **exclusively** in the hero slider. Do not repurpose them as product card images or content thumbnails.

### Decorative Leaf Frame — Top

```
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp
```

| Field | Value |
|---|---|
| Description | Semi-transparent botanical leaf cutout — positioned top-center of the hero (`.sk-hero-v3__leaf--top`). Creates a natural framing effect. Width: 566px, Height: 162px in the HTML. |
| Format | WebP (transparent/semi-transparent) |
| Position in hero | `top:0, left:48%` |
| CSS class | `.sk-hero-v3__leaf--top` |
| Role | Decorative only — always `aria-hidden="true"`, empty `alt=""` |

---

### Decorative Leaf Frame — Bottom Left

```
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-30.webp
```

| Field | Value |
|---|---|
| Description | Botanical leaf cutout — positioned bottom-left of the hero (`.sk-hero-v3__leaf--left`). Width: 233px, Height: 208px. |
| Format | WebP (transparent/semi-transparent) |
| Position in hero | `left:0, bottom:0` |
| CSS class | `.sk-hero-v3__leaf--left` |
| Role | Decorative only — always `aria-hidden="true"`, empty `alt=""` |

---

### Decorative Leaf Frame — Bottom Right

```
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-32.webp
```

| Field | Value |
|---|---|
| Description | Botanical leaf cutout — positioned bottom-right of the hero (`.sk-hero-v3__leaf--right`). Width: 337px, Height: 557px, opacity: 0.82. |
| Format | WebP (transparent/semi-transparent) |
| Position in hero | `right:0, bottom:0` |
| CSS class | `.sk-hero-v3__leaf--right` |
| Role | Decorative only — always `aria-hidden="true"`, empty `alt=""` |

---

### Hero Slide 1 — Product/Routine Lifestyle Image

```
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-28.webp
```

| Field | Value |
|---|---|
| Description | Lifestyle shot of skincare routine products — positioned bottom-right of slide 1, floating over the hero. Width: 791px, Height: 399px. This is the "product showcase" image for the primary slide. |
| Format | WebP |
| Position in hero | `.sk-hero-v3__product--1` — right:0, bottom:0 |
| Load priority | `loading="eager" fetchpriority="high"` — LCP element |
| Role | Slide 1 product visual — always `aria-hidden="true"`, empty `alt=""` |

---

### Hero Slide 2 — Serum Group Product Image

```
https://skintense.be/wp-content/uploads/2026/06/Group-44.webp
```

| Field | Value |
|---|---|
| Description | Group of ISOV serum/booster product bottles — positioned right side of slide 2. Width: 677px, Height: 459px. |
| Format | WebP |
| Position in hero | `.sk-hero-v3__product--2` — right inset, bottom |
| Load priority | `loading="lazy" data-src="..."` — lazy loaded by slider JS |
| Role | Slide 2 product visual — always `aria-hidden="true"`, empty `alt=""` |

---

### Hero Slide 2 — Desktop Background Photo

```
https://skintense.be/wp-content/uploads/2026/06/Mask-Group-36.webp
```

| Field | Value |
|---|---|
| Description | Full-bleed lifestyle/botanical photography — used as the background image that fades in when slide 2 becomes active (`.sk-hero-v3__bg`). |
| Format | WebP |
| Used in | CSS: `.sk-hero-v3[data-current-slide="2"] .sk-hero-v3__bg { background-image: url(...) }` |
| Role | Slide 2 background only |

---

### Hero Slide 2 — Mobile Background Photo

```
https://skintense.be/wp-content/uploads/2026/06/mobile-second.webp
```

| Field | Value |
|---|---|
| Description | Portrait-oriented mobile version of the slide 2 background |
| Format | WebP |
| Used in | CSS: `@media (max-width: 767px)` override for slide 2 background |
| Role | Slide 2 mobile background only |

---

## Blog / Academy Background

```
https://skintense.be/wp-content/uploads/2026/02/ChatGPT-Image-13-feb-2026-17_40_47.png
```

| Field | Value |
|---|---|
| Description | Lifestyle skincare image — used as the `.sk-cta-strip` background with a dark green rgba overlay |
| Format | PNG |
| Used on | CTA strip sections across landing pages |
| Notes | Always apply `background:rgba(35,122,77,.87)` overlay over it for text readability |

---

## WooCommerce Product Images

### Product Thumbnail URL Pattern

```
https://skintense.be/wp-content/uploads/YYYY/MM/[product-slug]-406x406.jpg
```

- **406×406** is the WooCommerce thumbnail crop size used by skintense.be
- Replace `YYYY/MM` with the actual upload date (found by inspecting the live product page)
- Replace `[product-slug]` with the product's URL slug

### Known Product Images (confirmed upload path: `2025/11`)

| Product slug | Confirmed thumbnail URL |
|---|---|
| `complex-ac-bubble-cleanser` | `https://skintense.be/wp-content/uploads/2025/11/complex-ac-bubble-cleanser-406x406.jpg` |
| `lha-pads` | `https://skintense.be/wp-content/uploads/2025/11/lha-pads-406x406.jpg` |
| `salicylic-acid-ampoule` | `https://skintense.be/wp-content/uploads/2025/11/salicylic-acid-ampoule-406x406.jpg` |
| `ac-serum` | `https://skintense.be/wp-content/uploads/2025/11/ac-serum-406x406.jpg` |
| `niacinamide-serum` | `https://skintense.be/wp-content/uploads/2025/11/niacinamide-serum-406x406.jpg` |
| `ac-moisturizer` | `https://skintense.be/wp-content/uploads/2025/11/ac-moisturizer-406x406.jpg` |
| `ac-healing-mask` | `https://skintense.be/wp-content/uploads/2025/11/ac-healing-mask-406x406.jpg` |
| `gel-nettoyant-purifiant` | `https://skintense.be/wp-content/uploads/2025/11/gel-nettoyant-purifiant-406x406.jpg` |
| `azulene-care-mist` | `https://skintense.be/wp-content/uploads/2025/11/azulene-care-mist-406x406.jpg` |

Routine bundle thumbnails use `skintense-routine-*.png` paths — see `knowledge/product-images-live.json`.

> **For AI agents:** Use `knowledge/product-images-live.json` (101 live WooCommerce products with verified `image_url` + `slug`). The slug pattern `[product-slug]-406x406.jpg` in `products-catalog.json` is often wrong — always verify against the live shop. Never reuse `Group-44.webp` or hero leaf images (`Mask-Group-*.webp`) as product thumbnails.

---

## Font Files (CDN)

### Luxia Display WOFF2

```
https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2
```

### Luxia Display WOFF (fallback)

```
https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff
```

> `font-weight: 400` ONLY. Single-weight font — never 500/600/700.

---

## Summary: What to Use Where

| Context | Image to use |
|---|---|
| Hero slider leaf decoration (top) | `Mask-Group-34.webp` |
| Hero slider leaf decoration (bottom left) | `Mask-Group-30.webp` |
| Hero slider leaf decoration (bottom right) | `Mask-Group-32.webp` |
| Hero slide 1 product visual | `Mask-Group-28.webp` |
| Hero slide 2 product visual | `Group-44.webp` |
| Hero slide 2 background | `Mask-Group-36.webp` (desktop) + `mobile-second.webp` (mobile) |
| CTA strip background | Academy bg (`ChatGPT-Image-...png`) with green overlay |
| Product card thumbnail | WooCommerce pattern `/wp-content/uploads/YYYY/MM/[slug]-406x406.jpg` |
| Hub cards / content cards | Use actual product thumbnails — do NOT reuse hero leaf images |
