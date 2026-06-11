# Skintense — Color System

Complete reference for every color used in the Skintense design system. Each color includes its hex value, CSS token, and every specific UI context where it appears.

---

## Primary Brand Colors

### `#4CAF7C` — Brand Green (Primary)
**CSS token:** `--sk-green`

Used for:
- Primary button background (`sk-btn`)
- Primary button border
- H3 heading text color (always — this is the brand signature for card/step titles)
- Step number circles (`.sk-step__number`) background
- Eyebrow label text (`.sk-eyebrow`)
- Uppercase step labels (`.sk-step__label`)
- Tag pills in active state (`.sk-tag--active`) background
- Accordion `:checked` label text and toggle icon color
- CTA strip section background (`.sk-cta-strip`)
- Info box left border accent (`.sk-info-box`)
- Icon backgrounds in benefit cards
- Outline button (`.sk-btn-outline`) border and text
- `.sk-product-card__price .current` text color
- Link hover color (`a:hover`)
- `.sk-btn-text` color

---

### `#48A675` — Brand Green Hover
**CSS token:** `--sk-green-hover`

Used for:
- Primary button background on hover (`.sk-btn:hover`)
- Primary button border on hover
- Text link color on hover for `.sk-btn-text:hover`

**Never used as a base color** — only as the hover state of `#4CAF7C`.

---

### `#52C462` — Light Green Variant
**CSS token:** `--sk-green-light`

Used for:
- Tag border color (`.sk-tag` default border)
- Subtle badge borders
- Rarely as a standalone accent

---

### `#39B54A` — Dark Green
**CSS token:** `--sk-green-dark`

Used for:
- Primary button background on active/pressed state
- `.sk-btn-white:hover` text color (white button on green bg gets dark green text on hover)

---

### `#237A4D` — Forest Green (Overlay Only)
**CSS token:** `--sk-green-forest`

Used for:
- Hero section overlay as RGBA at 72–92% opacity (`rgba(35,122,77,0.72)` to `rgba(35,122,77,0.92)`)
- **Never used as a solid element color** — only for semi-transparent overlays
- The base color of the gradient hero overlay variant

---

## Neutral Colors

### `#000000` — Black
**CSS token:** `--sk-black`

Used for:
- All h1, h2, h4, h5, h6 text color
- Default link color (`a` base state)
- `.sk-btn-white` text color
- Icon/arrow colors on white backgrounds

---

### `#555555` — Body Text
**CSS token:** `--sk-body`

Used for:
- All paragraph text
- List items
- General body copy
- Intro lead text

---

### `#7B7B7B` — Muted / Secondary
**CSS token:** `--sk-muted`

Used for:
- Captions and fine print
- Product brand labels in cards (`.sk-product-card__brand`)
- Secondary meta information
- Footer text (lighter items)

---

### `#B7B8BA` — Disabled / Placeholder
**CSS token:** `--sk-gray`

Used for:
- Disabled button states
- Placeholder text in form inputs
- Inactive/disabled visual states

---

### `#404040` — Secondary Dark
**CSS token:** `--sk-secondary`

Used for:
- Rare secondary dark text elements
- Not commonly used — prefer `#000000` or `#555555`

---

## Border & Background Colors

### `#E9E9E9` — Border Standard
**CSS token:** `--sk-border`

Used for:
- All card borders
- Accordion item borders
- Section `<hr>` dividers
- Horizontal rules between items

---

### `#D9D9D9` — Border Heavy
**CSS token:** `--sk-border-heavy`

Used for:
- WooCommerce-style elements that need slightly heavier borders
- Input field borders

---

### `#F5F5F5` — Light Background
**CSS token:** `--sk-bg-light`

Used for:
- Alternate section backgrounds (`.sk-section--gray`)
- Form input backgrounds
- Accordion label hover background
- Very subtle background differentiation

---

### `#FAFAFA` — Extra Light Background
**CSS token:** `--sk-bg-lighter`

Used for:
- Accordion open content panel background
- Slightly lighter than `#F5F5F5` for subtle distinction

---

### `#EEF8F3` — Mint Brand Tint
**CSS token:** `--sk-bg-mint`

Used for:
- Badge backgrounds (`.sk-badge--green` background)
- Tag default background (`.sk-tag` unselected)
- Benefit card icon container background
- Info box background (`.sk-info-box`)
- Accordion `:checked` label background
- Any element that needs a gentle "on-brand" green tint without being overwhelming

**Note:** This is the "brand tint" color — lighter, friendlier version of the primary green. Use it whenever you need a green accent that doesn't compete with buttons or headings.

---

### `#FFFFFF` — White
**CSS token:** `--sk-white`

Used for:
- Button text on colored backgrounds (`.sk-btn`, `.sk-btn-outline:hover`)
- `.sk-btn-white` background
- `.sk-btn-outline-white` hover background
- Card backgrounds
- Main page background
- Text on hero overlays

---

## Status / Badge Colors

### `#FFCED4` — Sale Badge Background
**CSS token:** `--sk-sale-bg`

Used for:
- Sale/discount badge pill background only

---

### `#C2151D` — Sale Badge Text
**CSS token:** `--sk-sale-text`

Used for:
- Sale badge text color only

---

### `#C8ECC6` — Featured Badge Background
**CSS token:** `--sk-featured-bg`

Used for:
- "Uitgelicht" / featured badge background

---

### `#006E00` — Featured Badge Text
**CSS token:** `--sk-featured-text`

Used for:
- Featured badge text color only

---

### `#C4C4C4` — Strikethrough Price
**CSS token:** `--sk-strike`

Used for:
- Original/crossed-out price text in product cards
- Decorative strikethrough color

---

## Accent Colors

### `#C4743F` — Warm Copper Accent
**CSS token:** `--sk-warm-accent`

Used for:
- Back-to-top button hover state (live site theme only)
- **Avoid in new landing pages** unless specifically requested — this color does not appear in the main design system

---

### `#F5A623` — Star Yellow
**CSS token:** `--sk-star`

Used for:
- Star rating icons in testimonials and product reviews (★★★★★)

---

## Color Usage Rules

1. **Never use `#4CAF7C` for body text** — it's too saturated for reading comfort at length. Use it only for h3, eyebrows, labels, and interactive elements.
2. **Never use overlapping greens** — `#4CAF7C` for buttons, `#48A675` for hover only, `#237A4D` for overlays only.
3. **Background alternation pattern:** White → `#F5F5F5` → White → `#EEF8F3` or Green. Never two green sections in a row.
4. **Text on green backgrounds** (`#4CAF7C`): Use white (`#FFFFFF`).
5. **Text on mint background** (`#EEF8F3`): Use `#000000` for headings, `#555555` for body.
6. **Text on hero overlay** (`rgba(35,122,77,0.72)`): Use white for all text.

---

## Complete Token Map

```css
:root {
  /* Brand greens */
  --sk-green:          #4CAF7C;
  --sk-green-hover:    #48A675;
  --sk-green-light:    #52C462;
  --sk-green-dark:     #39B54A;
  --sk-green-forest:   #237A4D;

  /* Neutrals */
  --sk-black:          #000000;
  --sk-body:           #555555;
  --sk-muted:          #7B7B7B;
  --sk-gray:           #B7B8BA;
  --sk-secondary:      #404040;

  /* Borders */
  --sk-border:         #E9E9E9;
  --sk-border-heavy:   #D9D9D9;

  /* Backgrounds */
  --sk-bg-light:       #F5F5F5;
  --sk-bg-lighter:     #FAFAFA;
  --sk-bg-mint:        #EEF8F3;
  --sk-white:          #FFFFFF;

  /* Status / badges */
  --sk-sale-bg:        #FFCED4;
  --sk-sale-text:      #C2151D;
  --sk-featured-bg:    #C8ECC6;
  --sk-featured-text:  #006E00;
  --sk-strike:         #C4C4C4;

  /* Accents */
  --sk-warm-accent:    #C4743F;
  --sk-star:           #F5A623;
}
```
