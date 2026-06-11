# Skintense — Navigation & Internal Links

Complete map of all URLs on skintense.be plus internal linking strategy for cross-selling and SEO.

---

## Main Navigation URLs

| Label | URL |
|---|---|
| Home | `https://skintense.be/` |
| Shop (all products) | `https://skintense.be/shop/` |
| Routines | `https://skintense.be/product-category/routines/` |
| Skintense Academy (blog) | `https://skintense.be/skintense-academy/` |
| Contact | `https://skintense.be/contacteer-ons/` |
| FAQ | `https://skintense.be/veelgestelde-vragen/` |
| Sale / kortingen | `https://skintense.be/on-sale-product/` |

---

## Product Category URLs

### Huidverzorging (Skincare)

| Category | URL | Approx. count |
|---|---|---|
| Reinigers | `https://skintense.be/product-category/huidverzorging/reinigers/` | 17 |
| Toners | `https://skintense.be/product-category/huidverzorging/toners/` | 8 |
| Serums | `https://skintense.be/product-category/huidverzorging/serums/` | 18 |
| Boosters & Ampoules | `https://skintense.be/product-category/huidverzorging/boosters-ampoules/` | 10 |
| Maskers | `https://skintense.be/product-category/huidverzorging/maskers/` | 14 |
| Peelings & Exfolianten | `https://skintense.be/product-category/huidverzorging/peelings-exfolianten/` | 6 |
| Dag- & Nachtcrème | `https://skintense.be/product-category/huidverzorging/dag-nachtcreme/` | 20 |
| Zonbescherming (SPF) | `https://skintense.be/product-category/huidverzorging/zonbescherming/` | 9 |

### Oogverzorging (Eye Care)

| Category | URL | Approx. count |
|---|---|---|
| Oogverzorging | `https://skintense.be/product-category/oogverzorging/` | 10 |

---

## Brand URLs

| Brand | URL | Product count |
|---|---|---|
| ISOV | `https://skintense.be/merk/isov/` | 57 |
| Corthe | `https://skintense.be/merk/corthe/` | 17 |
| Dermathod | `https://skintense.be/merk/dermathod/` | 5 |
| Blossco | `https://skintense.be/merk/blossco/` | 5 |

---

## Individual Product URL Pattern

```
https://skintense.be/product/[product-slug]/
```

Example: `https://skintense.be/product/complex-ac-bubble-cleanser/`

See `products-catalog.md` for the full list of all 84 product slugs.

---

## Blog (Academy) URL Pattern

```
https://skintense.be/posts/[post-slug]/
```

Example: `https://skintense.be/posts/double-cleansing-methode/`

See `blog-articles.md` for all 35 post slugs and URLs.

---

## Routine URL Pattern

```
https://skintense.be/product/[routine-slug]/
```

Routines are WooCommerce products with the category "routines". They follow the same `/product/` URL structure.

Example: `https://skintense.be/product/korean-skincare-routine/`

See `routines-catalog.md` for all 14 routine URLs.

---

## Internal Linking Strategy

### Minimum Requirements per Landing Page

Every Skintense landing page must include:
- At least **3 product category links** (contextually relevant)
- At least **2 routine links** (cross-sell to routines section)
- At least **1 Academy/blog link** (authority and depth)
- At least **1 contact CTA** (conversion safety net)
- At least **4 individual product cards** with correct product URLs

### Cross-Sell Recommendations by Topic

| Page Topic | Link to categories | Link to routines | Link to Academy posts |
|---|---|---|---|
| Korean skincare algemeen | reinigers, serums, dag-nachtcreme | korean-skincare-routine | double-cleansing, toner-uitleg |
| Acne / vette huid | reinigers, peelings, serums | acne-routine | lha-pads, bubble-cleanser |
| Gevoelige huid | reinigers, toners, dag-nachtcreme | gevoelige-huid-routine | azulene-care-mist |
| Anti-aging | serums, boosters, dag-nachtcreme | anti-aging-routine | retinol-routine, vitamine-c |
| Huidbarrière | reinigers, toners, dag-nachtcreme | barrier-routine | ceramide-uitleg |
| Droge huid | toners, serums, dag-nachtcreme | hydratatie-routine | — |
| ISOV brand | merk/isov, reinigers, serums | korean-skincare-routine | isov-spotlight posts |
| Corthe brand | merk/corthe, reinigers, dag-nachtcreme | acne-routine | corthe-spotlight posts |
| Dermathod brand | merk/dermathod | — | dermathod-spotlight posts |
| SPF / zomer | zonbescherming | korean-skincare-routine | spf-uitleg |
| Ogen | oogverzorging | — | oogverzorging posts |
| Beginners | reinigers, toners, zonbescherming | korean-skincare-routine | beginners-guide |

---

## Footer Navigation (Standard)

Always include these links in the page footer:

```html
<a href="https://skintense.be/shop/">Alle producten</a>
<a href="https://skintense.be/product-category/routines/">Routines</a>
<a href="https://skintense.be/merk/isov/">ISOV</a>
<a href="https://skintense.be/merk/corthe/">Corthe</a>
<a href="https://skintense.be/skintense-academy/">Academy</a>
<a href="https://skintense.be/contacteer-ons/">Contact</a>
<a href="https://skintense.be/veelgestelde-vragen/">FAQ</a>
```

---

## SEO Internal Linking Rules

1. **Anchor text must be descriptive** — never "klik hier" or "lees meer" alone. Use "Bekijk onze reinigers voor acne-gevoelige huid" instead.
2. **Link to specific products** — don't just link to `/shop/`. Link to the specific product page or category.
3. **One link per product card** — the product name and button both link to the same product URL.
4. **Academy links increase authority** — always link to 1–2 blog articles contextually related to the page topic.
5. **Contact link as safety net** — if the visitor isn't ready to buy, give them a contacteer-ons link so they can ask questions.
6. **Don't over-link** — max 15–20 links per page (not counting navigation). Quality over quantity.

---

## Contact Information (to repeat on pages)

```
Tel: +32 471 19 60 73
Email: info@skintense.be
Adres: Astridlaan 242, 3900 Pelt, België
Instagram: @skintense_by_belleline
```

---

## Social Media URLs

| Platform | URL |
|---|---|
| Instagram | https://www.instagram.com/skintense_by_belleline/ |
| Facebook | https://www.facebook.com/profile.php?id=61587591755487 |

---

## Key Pages (Non-Shop)

| Page | URL | Purpose |
|---|---|---|
| Homepage | `https://skintense.be/` | Main brand entry |
| Veelgestelde vragen | `https://skintense.be/veelgestelde-vragen/` | FAQ for pre-purchase questions |
| Contact | `https://skintense.be/contacteer-ons/` | Contact form + details |
| Sale | `https://skintense.be/on-sale-product/` | Discounted products |
| Academy | `https://skintense.be/skintense-academy/` | Blog index |
