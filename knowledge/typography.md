# Skintense — Typography System

---

## ⚠️ CRITICAL: Luxia Display Single-Weight Warning

**Luxia Display only exists as a single font file containing weight 400.**

The WordPress CDN hosts exactly one woff2 and one woff file for this font. There is no bold variant, no semibold variant, no light variant — only the regular (400) design.

**What happens if you use font-weight: 500, 600, or 700 with Luxia Display:**
Browsers detect that the requested weight does not exist and synthesise a fake bold by algorithmically thickening the letterforms. This produces distorted, smeared strokes that look nothing like the intended font. The heading will appear heavy and ugly.

**The fix:** Always declare `font-weight: 400` on every element that uses `font-family: 'Luxia Display'`.

The visual "weight" and personality of Luxia Display comes from its high-contrast display letterform design — not from CSS font-weight. It already looks bold at 400.

**Affected elements:** h1, h2, h3, h4, `.sk-step__number`, `.sk-display`, hero headings.

**Safe elements for font-weight > 400:** h5, h6, buttons, labels, captions, body text — these all use Poppins which has full weight range.

---

## Font 1: Luxia Display

- **Role:** Display / headings (h1–h4)
- **Classification:** Serif display — high-contrast, elegant
- **Source:** Self-hosted on WordPress CDN
- **Files:**
  - woff2: `https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2`
  - woff: `https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff`
- **Available weights:** **400 only**
- **Available styles:** normal only
- **font-display:** swap (always include)

### @font-face Declaration (copy-paste ready)

```css
@font-face {
  font-family: 'Luxia Display';
  src: url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff2') format('woff2'),
       url('https://skintense.be/wp-content/uploads/2025/11/luxia-display.woff') format('woff');
  font-weight: 400;   /* ONLY valid value — do not change */
  font-style: normal;
  font-display: swap;
}
```

---

## Font 2: Poppins

- **Role:** Body text, UI elements (h5, h6, buttons, labels, navigation, captions)
- **Classification:** Geometric sans-serif
- **Source:** Google Fonts
- **Available weights:** 300, 400, 500, 600, 700
- **Available styles:** normal (italic not used)

### Google Fonts Link (copy-paste ready)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Note:** Include the Google Fonts `<link>` tags in `<head>` BEFORE any `<style>` block that references `'Poppins'`.

---

## CSS Token Reference

```css
--sk-font-heading:  'Luxia Display', Georgia, serif;   /* h1–h4 only */
--sk-font-body:     'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--sk-fw-heading:    400;   /* ALWAYS use for Luxia Display — never change */
--sk-fw-regular:    400;   /* Poppins regular body */
--sk-fw-medium:     500;   /* Poppins medium labels */
--sk-fw-semibold:   600;   /* Poppins semibold (rare) */
--sk-fw-bold:       700;   /* Poppins bold h5/h6 — NEVER use with Luxia Display */
```

---

## Type Scale (Corrected)

| Role | Element | Size | Line-height | Font | Weight | Color |
|---|---|---|---|---|---|---|
| Hero display | `h1.sk-display` | 56px | 1.15 | Luxia Display | **400** | #FFFFFF (on hero overlay) |
| H1 — page title | `h1` | 48px | 58px | Luxia Display | **400** | #000000 |
| H2 — section title | `h2` | 40px | 55px | Luxia Display | **400** | #000000 |
| H3 — card/step title | `h3` | 24px | 36px | Luxia Display | **400** | #4CAF7C |
| H4 — sub-section | `h4` | 22px | 33px | Luxia Display | **400** | #000000 |
| H5 — small section title | `h5` | 18px | 30px | Poppins | 700 | #000000 |
| H6 | `h6` | 16px | 26px | Poppins | 700 | #000000 |
| Body large | `p.large` | 18px | 1.6 (28.8px) | Poppins | 400 | #555555 |
| Body default | `p` | 16px | 32px | Poppins | 400 | #555555 |
| Small / label | small, `.sk-label` | 14px | 1.4 | Poppins | 400–500 | #555555 |
| Caption | `.sk-caption` | 12px | 1.3 | Poppins | 400 | #7B7B7B |
| Eyebrow label | `.sk-eyebrow` | 13px | — | Poppins | 500 | #4CAF7C |
| Uppercase label | `.sk-label-upper` | 11–13px | — | Poppins | 500 | #4CAF7C / #7B7B7B |
| Step label | `.sk-step__label` | 11px | — | Poppins | 500 | #4CAF7C |
| Button text | `.sk-btn` | 16px | 1 | Poppins | 400 | #FFFFFF |
| Price (current) | `.current` | 14px | — | Poppins | 700 | #4CAF7C |
| Price (original) | `.original` | 12px | — | Poppins | 400 | #C4C4C4 |
| Brand label (card) | `.sk-product-card__brand` | 11px | — | Poppins | 500 | #7B7B7B |

---

## Mobile Type Overrides

At `max-width: 768px`:

| Element | Desktop | Mobile |
|---|---|---|
| `h1` | 48px / 58px | 32px / 42px |
| `h2` | 40px / 55px | 26–28px / 36–38px |
| `h3` | 24px / 36px | 20–22px / 30–32px |
| `h4` | 22px / 33px | 18–20px / 28–30px |
| Hero display | 56px / 1.15 | 34–36px / 1.2 |
| Body | 16px / 32px | 15–16px / 28px |

---

## Letter Spacing

| Token | Value | Usage |
|---|---|---|
| `--sk-ls-wide` | 2px | Uppercase eyebrow labels, step labels |
| `--sk-ls-normal` | 0 | All other text |

---

## Correct CSS Examples

```css
/* ✓ CORRECT — Luxia Display h1 */
h1 {
  font-family: var(--sk-font-heading);
  font-weight: 400;
  font-size: 48px;
  line-height: 58px;
}

/* ✗ WRONG — do not use font-weight 700 with Luxia Display */
h1 {
  font-family: var(--sk-font-heading);
  font-weight: 700;   /* WRONG — causes synthetic bold distortion */
}

/* ✓ CORRECT — Poppins h5 can use weight 700 */
h5 {
  font-family: var(--sk-font-body);
  font-weight: 700;
}

/* ✓ CORRECT — step number circle uses Luxia Display but must be 400 */
.sk-step__number {
  font-family: var(--sk-font-heading);
  font-weight: 400;   /* Not 700 — single-weight font */
}
```

---

## Font Smoothing

Always include on the root wrapper to ensure clean rendering:

```css
.sk {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```
