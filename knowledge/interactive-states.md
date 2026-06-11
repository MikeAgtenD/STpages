# Skintense — Interactive States

Complete reference for every hover, focus, active, and transition state in the Skintense design system. All values sourced from live site CSS inspection.

---

## Transition Timing Reference

| Context | Value | Note |
|---|---|---|
| Buttons, links, product cards | `0.4s ease` | **Dominant timing** — use for most elements |
| Small icons, nav links | `0.3s` | Slightly snappier for small elements |
| Navigation dropdowns | `0.35s` | Mid value |
| Product image zoom | `0.2s ease-out` | Faster for image effect |
| Accordions (max-height) | `0.35s ease` | Content reveal animation |
| Sidebars / mega-menus | `all 0.4s ease-in-out` | Smooth full-panel transitions |

**Default transition declaration:**
```css
transition: all 0.4s ease;
```

---

## Box-Shadow Reference

| Context | Value |
|---|---|
| Card resting state | `0 2px 12px rgba(0,0,0,0.08)` |
| Card hover lift | `0 6px 24px rgba(0,0,0,0.14)` |
| Sticky header shadow | `0 3px 15px rgba(0,0,0,0.06)` |
| Dropdown menus | `0 4px 24px rgba(0,0,0,0.06)` |
| White button hover | `0 6px 24px rgba(0,0,0,0.14)` |

**Pattern:** All shadows are very subtle (low opacity, soft spread). No hard shadows anywhere.

---

## Buttons

All four button types share the same base declaration. Copy this exact CSS block (sourced from the live skintense.be export):

```css
/* Shared base — all button types */
.sk-btn,
.sk-btn-outline,
.sk-btn-white,
.sk-btn-outline-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--sk-font-body);
  font-size: 16px;
  font-weight: 400;
  height: 48px;
  padding: 0 32px;
  border-radius: 3px;
  cursor: pointer;
  text-decoration: none;
  transition: background .4s, color .4s, border-color .4s, box-shadow .4s;
  border: 1.5px solid transparent;
  white-space: nowrap;
  line-height: 1;
}

/* Small variant */
.sk-btn--sm {
  height: 36px;
  padding: 0 20px;
  font-size: 14px;
}
```

---

### `.sk-btn` — Primary Green

```css
.sk-btn {
  background: #4CAF7C;
  color: #fff;
  border-color: #4CAF7C;
}
.sk-btn:hover {
  background: #48A675;
  border-color: #48A675;
  color: #fff;    /* MUST stay white — do not omit */
}
```

---

### `.sk-btn-outline` — Green Outline

```css
.sk-btn-outline {
  background: transparent;
  color: #4CAF7C;
  border-color: #4CAF7C;
}
.sk-btn-outline:hover {
  background: #4CAF7C;
  color: #fff;    /* Changes to WHITE on hover — text visible */
}
```

> **Common mistake:** Omitting `color: #fff` on `.sk-btn-outline:hover` results in green text on green background — invisible.

---

### `.sk-btn-white` — White (use on green/dark backgrounds)

```css
.sk-btn-white {
  background: #fff;
  color: #4CAF7C;    /* GREEN text on white bg — NOT black */
  border-color: #fff;
}
.sk-btn-white:hover {
  box-shadow: 0 6px 24px rgba(0,0,0,0.14);
  color: #39B54A;    /* Darker green on hover — background stays white */
}
```

> **Note:** `.sk-btn-white` base color is `#4CAF7C` (green), not `#000000`. Background does NOT change on hover — only box-shadow and text color darken slightly.

---

### `.sk-btn-outline-white` — White Outline (use on green/dark backgrounds)

```css
.sk-btn-outline-white {
  background: transparent;
  color: #fff;
  border-color: #fff;
}
.sk-btn-outline-white:hover {
  background: #fff;
  color: #4CAF7C;    /* Green text appears on white bg */
}
```

---

### `.sk-btn-text` — Inline Text Link

```css
.sk-step a.sk-btn-text {
  font-family: var(--sk-font-body);
  font-size: 14px;
  font-weight: 500;
  color: #4CAF7C;
  display: inline-block;
  margin-top: 4px;
}
.sk-step a.sk-btn-text:hover {
  text-decoration: underline;
}
```

---

## Links

```css
/* Base */
a {
  color: #000000;
  text-decoration: none;
  transition: color 0.3s ease;
}

/* Hover */
a:hover {
  color: #4CAF7C;
}
```

---

## Product Cards

```css
/* Base */
.sk-product-card {
  border: 1px solid #E9E9E9;
  border-radius: 4px;
  transition: box-shadow 0.4s ease, transform 0.4s ease;
  overflow: hidden;
}

/* Hover — card lifts */
.sk-product-card:hover {
  box-shadow: 0 6px 24px rgba(0,0,0,0.14);
  transform: translateY(-2px);
}

/* Image zoom on parent hover */
.sk-product-card:hover .sk-product-card__image img {
  transform: scale(1.04);
  transition: transform 0.4s ease;
}

/* Image base */
.sk-product-card__image img {
  transform: scale(1);
  transition: transform 0.4s ease;
}

/* Product name link */
.sk-product-card__name a {
  color: inherit;
  text-decoration: none;
}

.sk-product-card__name a:hover {
  color: #4CAF7C;
}
```

**Live site theme (for reference — not in custom pages):**
On the live Hara theme, additional circular icon buttons (wishlist, quick-view, add-to-cart) slide in from the right of the card image on hover:
- Button position: `right: -40px` base → `right: 0` on hover
- Button size: 40×40px, border-radius: 50%
- Button background: `#FFFFFF`
- Button icon hover: bg `#4CAF7C`, color `#fff`, border-color `#4CAF7C`

---

## Tags

```css
/* Base */
.sk-tag {
  background: #EEF8F3;
  border: 1px solid #52C462;
  color: #555555;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 13px;
  transition: all 0.3s ease;
  cursor: pointer;
}

/* Hover and Active */
.sk-tag:hover,
.sk-tag--active {
  background: #4CAF7C;
  color: #FFFFFF;
  border-color: #4CAF7C;
}
```

---

## FAQ Accordion (CSS-only)

```css
/* Toggle hidden */
.sk-accordion__toggle {
  display: none;
}

/* Label base */
.sk-accordion__label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  cursor: pointer;
  border: 1px solid #E9E9E9;
  transition: background 0.3s ease, color 0.3s ease;
}

/* Label hover */
.sk-accordion__label:hover {
  background: #F5F5F5;
  color: #4CAF7C;
}

/* Label open state (checked) */
.sk-accordion__toggle:checked + .sk-accordion__label {
  background: #EEF8F3;
  color: #4CAF7C;
  border-color: #E9E9E9;
}

/* Toggle icon: + becomes − */
.sk-accordion__label::after {
  content: '+';
  font-size: 22px;
  transition: transform 0.3s ease;
}
.sk-accordion__toggle:checked + .sk-accordion__label::after {
  content: '−';
}

/* Content closed */
.sk-accordion__content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
  background: #FAFAFA;
}

/* Content open */
.sk-accordion__toggle:checked ~ .sk-accordion__content {
  max-height: 600px;   /* Large enough for any content */
}
```

---

## Navigation (Live Site Theme — for reference)

```css
/* Nav links base */
.nav-link {
  color: #555555;
  font-size: 16px;
  transition: color 0.35s;
}

/* Nav link hover/active */
.nav-link:hover,
.nav-link.active {
  color: #4CAF7C;
}

/* Dropdown: hidden base → visible on parent hover */
.dropdown-menu {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.35s, visibility 0.35s;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
}

.nav-item:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
}

/* Footer links */
.footer-link {
  color: #999999;
  transition: color 0.4s;
}
.footer-link:hover {
  color: #4CAF7C;
}
```

---

## Focus States

For accessibility, always include visible focus styles:

```css
.sk-btn:focus,
.sk-btn-outline:focus,
.sk-btn-white:focus,
a:focus {
  outline: 2px solid #4CAF7C;
  outline-offset: 2px;
}
```

---

## Benefit Cards (`.sk-benefit-card`)

No hover state on benefit cards by default. Static layout.
Icon container uses `#EEF8F3` background, no hover change.

---

## Badges

No hover state on badges. Static pill/label display only.

---

## Section-Level Hover Patterns

- **Split sections:** No hover interaction — static image + text layout
- **CTA strip:** No hover on section itself — buttons inside do hover
- **Testimonials:** No hover on card — static display
- **Routine steps:** No hover on step items — static list
- **Info boxes:** No hover — static informational element

---

## Summary — Quick Reference

| Element | Base | Hover |
|---|---|---|
| `.sk-btn` | bg `#4CAF7C`, color `#fff` | bg `#48A675`, color `#fff` |
| `.sk-btn-outline` | bg transparent, color `#4CAF7C` | bg `#4CAF7C`, **color `#fff`** |
| `.sk-btn-white` | bg `#fff`, color `#4CAF7C` | box-shadow, color `#39B54A` |
| `.sk-btn-outline-white` | bg transparent, color `#fff` | bg `#fff`, color `#4CAF7C` |
| `a` | color `#000` | color `#4CAF7C` |
| `.sk-product-card` | shadow `0 2px 12px rgba(0,0,0,0.08)` | lift -2px + shadow `0 6px 24px rgba(0,0,0,0.14)` |
| `.sk-product-card img` | scale(1) | scale(1.04) |
| `.sk-product-card__name a` | color inherit | color `#4CAF7C` |
| `.sk-tag` | bg `#EEF8F3`, color `#4CAF7C` | bg `#4CAF7C`, color `#fff` |
| `.sk-accordion label` | bg `#fff` | bg `#F5F5F5`, color `#4CAF7C` |

**Button colour rules (avoid these bugs):**
- `.sk-btn-outline:hover` MUST have `color: #fff` — omitting it = invisible text
- `.sk-btn-white` base text is green (`#4CAF7C`), NOT black
- `.sk-btn-white:hover` background stays white — only box-shadow and text change
