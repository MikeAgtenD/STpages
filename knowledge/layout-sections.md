# Skintense — Layout Sections

Complete reference for every section type used in Skintense landing pages. Each entry includes the class list, when to use it, annotated HTML example, and variant notes.

All sections live inside a `.sk` wrapper div that sets the font family and color.

---

## Root Wrapper

Every page starts with `.sk` as the root element. This sets the base font, color, and anti-aliasing.

```html
<div class="sk">
  <!-- all sections go here -->
</div>
```

---

## 1. Hero Section — `sk-hero-v3` (Current Standard)

**When to use:** ALWAYS as the first section of every landing page. This is the current production hero used on skintense.be. It is a 2-slide slider with decorative botanical leaf frames, a product image, and optional background image on slide 2.

**Do NOT use the old `.sk-hero` div** — it is deprecated for landing pages.

### Image roles (memorise these)

| Image | Role | Load |
|---|---|---|
| `Mask-Group-34.webp` | Top leaf frame (always present) | `loading="lazy"` |
| `Mask-Group-30.webp` | Bottom-left leaf frame (always present) | `loading="lazy"` |
| `Mask-Group-32.webp` | Bottom-right leaf frame (always present) | `loading="lazy"` |
| `Mask-Group-28.webp` | Slide 1 product image (right side) | `loading="eager" fetchpriority="high"` |
| `Group-44.webp` | Slide 2 product image (via `data-src`) | lazy via JS |
| `Mask-Group-36.webp` | Slide 2 full background | lazy via JS |
| `mobile-second.webp` | Slide 2 mobile background | lazy via JS |

### Customisation per page

Only change these per page — the structure, CSS, and JS are always identical:
1. Slide 1 eyebrow text
2. Slide 1 `<h1>` title
3. Slide 1 body text
4. Slide 1 CTA button href and label
5. Slide 2 eyebrow text
6. Slide 2 `<h2>` title
7. Slide 2 body text
8. Slide 2 CTA button hrefs and labels

### Complete `sk-hero-v3` HTML template

Paste this as-is and only change the text content and CTA links:

```html
<section class="sk-hero-v3" data-current-slide="1" aria-label="Skintense hero slider">
  <style>
    .sk-hero-v3{--green:rgb(76,175,124);--green-dark:rgb(55,150,103);--text:#111;--muted:#5f5f5f;position:relative;isolation:isolate;overflow:hidden;width:100vw;margin-left:calc(50% - 50vw);min-height:clamp(470px,35vw,610px);background:#fff;font-family:inherit}
    .sk-hero-v3__bg{position:absolute;inset:0;z-index:0;background-size:cover;background-position:center;background-repeat:no-repeat;opacity:0;pointer-events:none;transition:opacity 420ms ease}
    .sk-hero-v3[data-current-slide="2"] .sk-hero-v3__bg{background-image:url("https://skintense.be/wp-content/uploads/2026/06/Mask-Group-36.webp");opacity:.95}
    @media(max-width:767px){.sk-hero-v3[data-current-slide="2"] .sk-hero-v3__bg{background-image:url("https://skintense.be/wp-content/uploads/2026/06/mobile-second.webp");background-position:center}}
    .sk-hero-v3__leaf{position:absolute;z-index:1;pointer-events:none;user-select:none}.sk-hero-v3__leaf img{display:block;width:100%;height:auto}
    .sk-hero-v3__leaf--top{top:0;left:48%;width:clamp(210px,22vw,360px)}
    .sk-hero-v3__leaf--left{left:0;bottom:0;width:clamp(145px,13vw,220px)}
    .sk-hero-v3__leaf--right{right:0;bottom:0;width:clamp(165px,15vw,270px);opacity:.82}
    .sk-hero-v3__blob{position:absolute;z-index:1;width:clamp(68px,8vw,110px);height:clamp(58px,7vw,96px);left:46%;bottom:11%;border-radius:999px;background:radial-gradient(circle at 45% 45%,rgba(76,175,124,.38),rgba(76,175,124,.06) 66%,transparent 74%);filter:blur(8px);opacity:.62;pointer-events:none}
    .sk-hero-v3__stage{position:relative;z-index:3;width:min(100%,1360px);min-height:clamp(470px,35vw,610px);margin:0 auto}
    .sk-hero-v3__slide{min-height:clamp(470px,35vw,610px)}
    .sk-hero-v3__slide--1{position:relative;z-index:2;opacity:1;visibility:visible;pointer-events:auto;transform:none;transition:none}
    .sk-hero-v3__slide--2{position:absolute;inset:0;z-index:1;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 420ms ease,visibility 420ms ease}
    .sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1{position:relative;z-index:2;opacity:1;visibility:visible;pointer-events:auto}
    .sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--2{opacity:0;visibility:hidden;pointer-events:none;z-index:1}
    .sk-hero-v3[data-current-slide="2"] .sk-hero-v3__slide--1{position:absolute;inset:0;z-index:1;opacity:0;visibility:hidden;pointer-events:none}
    .sk-hero-v3[data-current-slide="2"] .sk-hero-v3__slide--2{z-index:2;opacity:1;visibility:visible;pointer-events:auto}
    .sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__content,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__eyebrow,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__title,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__text,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__buttons,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__product,.sk-hero-v3[data-current-slide="1"] .sk-hero-v3__slide--1 .sk-hero-v3__product img{opacity:1!important;visibility:visible!important;transform:none!important;animation:none!important}
    .sk-hero-v3__content{position:relative;z-index:5;max-width:720px;padding-top:clamp(50px,5vw,82px);padding-bottom:clamp(50px,5vw,82px);padding-left:clamp(28px,6vw,90px);padding-right:28px}
    .sk-hero-v3__eyebrow{margin:0 0 22px;color:var(--green);font-size:clamp(12px,.9vw,15px);font-weight:500;letter-spacing:.55em;text-transform:uppercase}
    .sk-hero-v3__title{max-width:620px;margin:0;color:var(--text);font-family:Georgia,"Times New Roman",serif;font-size:clamp(42px,4.05vw,63px);line-height:1.08;font-weight:400;letter-spacing:-.035em}
    .sk-hero-v3__text{max-width:620px;margin:24px 0 0;color:var(--muted);font-size:clamp(16px,1.08vw,18px);line-height:1.55}
    .sk-hero-v3__buttons{display:flex;flex-wrap:nowrap;align-items:center;gap:16px 22px;margin-top:32px}
    .sk-hero-v3__btn{display:inline-flex;align-items:center;justify-content:center;min-height:45px;padding:12px 24px;border:1px solid var(--green);border-radius:0;font-size:16px;font-weight:600;line-height:1;text-decoration:none!important;white-space:nowrap;transition:transform 180ms ease,background-color 180ms ease,color 180ms ease,border-color 180ms ease}
    .sk-hero-v3__btn:hover{transform:translateY(-2px)}
    .sk-hero-v3__btn--primary{background:var(--green);color:#fff!important;border-color:var(--green)}
    .sk-hero-v3__btn--primary:hover{background:var(--green-dark);border-color:var(--green-dark)}
    .sk-hero-v3__btn--secondary{background:transparent;color:#111!important}
    .sk-hero-v3__btn--secondary:hover{background:var(--green);color:#fff!important}
    .sk-hero-v3__product{position:absolute;z-index:4;pointer-events:none}.sk-hero-v3__product img{display:block;width:100%;height:auto}
    .sk-hero-v3__product--1{right:0;bottom:0;width:min(48vw,700px)}
    .sk-hero-v3__product--2{right:clamp(44px,6vw,110px);bottom:clamp(-6px,.6vw,10px);width:min(43vw,650px)}
    .sk-hero-v3__nav{position:absolute;z-index:10;top:50%;width:62px;height:62px;padding:0;border:0;border-radius:0;background:rgba(76,175,124,.9);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transform:translateY(-50%);transition:background 180ms ease,transform 180ms ease}
    .sk-hero-v3__nav-icon{display:block;font-family:Arial,Helvetica,sans-serif;font-size:58px;font-weight:300;line-height:.7;transform:translateY(-2px)}
    .sk-hero-v3__nav:hover{background:rgba(55,150,103,1);transform:translateY(-50%) scale(1.04)}
    .sk-hero-v3__nav--prev{left:clamp(16px,2vw,34px)}.sk-hero-v3__nav--next{right:clamp(16px,2vw,34px)}
    .sk-hero-v3__dots{position:absolute;z-index:10;left:50%;bottom:42px;transform:translateX(-50%);display:flex;align-items:center;gap:12px}
    .sk-hero-v3__dot{width:7px;height:7px;padding:0;border:0;border-radius:999px;background:rgba(76,175,124,.32);cursor:pointer}
    .sk-hero-v3__dot.is-active{width:18px;height:18px;background:transparent;border:1.5px solid var(--green);box-shadow:inset 0 0 0 5px #fff}
    .sk-hero-v3__slide--2.is-animating .sk-hero-v3__eyebrow{animation:skFadeUp 520ms 40ms ease both}
    .sk-hero-v3__slide--2.is-animating .sk-hero-v3__title{animation:skFadeUp 650ms 120ms ease both}
    .sk-hero-v3__slide--2.is-animating .sk-hero-v3__text{animation:skFadeUp 650ms 220ms ease both}
    .sk-hero-v3__slide--2.is-animating .sk-hero-v3__buttons{animation:skFadeUp 650ms 320ms ease both}
    .sk-hero-v3__slide--2.is-animating .sk-hero-v3__product{animation:skProductIn 850ms 180ms cubic-bezier(.2,.75,.2,1) both}
    @keyframes skFadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
    @keyframes skProductIn{from{opacity:0;transform:translateX(46px) scale(.985)}to{opacity:1;transform:translateX(0) scale(1)}}
    @media(max-width:1024px){.sk-hero-v3{min-height:610px}.sk-hero-v3__stage,.sk-hero-v3__slide{min-height:610px}.sk-hero-v3__content{max-width:760px;padding:52px 32px 210px}.sk-hero-v3__product--1{width:min(64vw,610px)}.sk-hero-v3__product--2{width:min(61vw,550px);right:18px;bottom:-4px}.sk-hero-v3__leaf--top{left:43%;width:290px}.sk-hero-v3__leaf--right{width:205px}.sk-hero-v3__dots{bottom:28px}}
    @media(max-width:767px){.sk-hero-v3{min-height:600px}.sk-hero-v3__stage,.sk-hero-v3__slide{min-height:600px}.sk-hero-v3__content{max-width:100%;padding:32px 22px 165px}.sk-hero-v3__eyebrow{margin-bottom:18px;font-size:12.8px;letter-spacing:.42em}.sk-hero-v3__title{font-size:clamp(41px,11vw,56px);line-height:1.08}.sk-hero-v3__text{margin-top:20px;font-size:16px;line-height:1.52}.sk-hero-v3__buttons{gap:10px;width:100%}.sk-hero-v3__btn{flex:1 1 0;min-width:0;padding:11px 7px;font-size:13.8px}.sk-hero-v3__product--1{width:100vw;right:-33vw;bottom:0}.sk-hero-v3__product--2{width:88vw;right:-18vw;bottom:-6px}.sk-hero-v3__leaf--top{left:43%;width:245px}.sk-hero-v3__leaf--left{width:135px}.sk-hero-v3__leaf--right{right:0;bottom:0;width:165px;opacity:.7}.sk-hero-v3__blob{left:43%;bottom:34%;opacity:.44}.sk-hero-v3__nav{display:none}.sk-hero-v3__dots{bottom:12px}}
    @media(max-width:420px){.sk-hero-v3{min-height:580px}.sk-hero-v3__stage,.sk-hero-v3__slide{min-height:580px}.sk-hero-v3__content{padding:30px 20px 155px}.sk-hero-v3__eyebrow{font-size:12px;letter-spacing:.36em}.sk-hero-v3__title{font-size:clamp(38px,10.5vw,50px);line-height:1.08}.sk-hero-v3__text{font-size:15.2px;line-height:1.46}.sk-hero-v3__btn{padding:10px 5px;font-size:13.2px}.sk-hero-v3__product--1{width:108vw;right:-39vw}.sk-hero-v3__product--2{width:94vw;right:-26vw;bottom:-8px}}
    @media(prefers-reduced-motion:reduce){.sk-hero-v3 *,.sk-hero-v3 *::before,.sk-hero-v3 *::after{animation:none!important;transition:none!important}}
  </style>

  <div class="sk-hero-v3__bg" aria-hidden="true"></div>

  <!-- Decorative leaf frames — always same images, always aria-hidden -->
  <div class="sk-hero-v3__leaf sk-hero-v3__leaf--top" aria-hidden="true">
    <img src="https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp" alt="" width="566" height="162" loading="lazy" decoding="async" fetchpriority="low">
  </div>
  <div class="sk-hero-v3__leaf sk-hero-v3__leaf--left" aria-hidden="true">
    <img src="https://skintense.be/wp-content/uploads/2026/06/Mask-Group-30.webp" alt="" width="233" height="208" loading="lazy" decoding="async" fetchpriority="low">
  </div>
  <div class="sk-hero-v3__leaf sk-hero-v3__leaf--right" aria-hidden="true">
    <img src="https://skintense.be/wp-content/uploads/2026/06/Mask-Group-32.webp" alt="" width="337" height="557" loading="lazy" decoding="async" fetchpriority="low">
  </div>
  <div class="sk-hero-v3__blob" aria-hidden="true"></div>

  <div class="sk-hero-v3__stage">

    <!-- SLIDE 1 — customise eyebrow, h1, text, and buttons per page -->
    <article class="sk-hero-v3__slide sk-hero-v3__slide--1" data-slide="1">
      <div class="sk-hero-v3__content">
        <p class="sk-hero-v3__eyebrow">EYEBROW TEXT</p>
        <h1 class="sk-hero-v3__title">H1 Titel voor deze pagina.</h1>
        <p class="sk-hero-v3__text">Korte beschrijvende tekst — max 2 zinnen. Benadruk het voordeel.</p>
        <div class="sk-hero-v3__buttons">
          <a class="sk-hero-v3__btn sk-hero-v3__btn--primary" href="PRIMARY_CTA_URL">Primaire CTA</a>
          <a class="sk-hero-v3__btn sk-hero-v3__btn--secondary" href="SECONDARY_CTA_URL">Secundaire CTA</a>
        </div>
      </div>
      <!-- Slide 1 product image — LCP element, always loading="eager" -->
      <div class="sk-hero-v3__product sk-hero-v3__product--1" aria-hidden="true">
        <img src="https://skintense.be/wp-content/uploads/2026/06/Mask-Group-28.webp" alt="" width="791" height="399" loading="eager" decoding="async" fetchpriority="high" class="skip-lazy">
      </div>
    </article>

    <!-- SLIDE 2 — customise eyebrow, h2, text, and buttons per page -->
    <article class="sk-hero-v3__slide sk-hero-v3__slide--2" data-slide="2">
      <div class="sk-hero-v3__content">
        <p class="sk-hero-v3__eyebrow">EYEBROW SLIDE 2</p>
        <h2 class="sk-hero-v3__title">H2 Titel slide 2.</h2>
        <p class="sk-hero-v3__text">Tekst slide 2 — max 2 zinnen.</p>
        <div class="sk-hero-v3__buttons">
          <a class="sk-hero-v3__btn sk-hero-v3__btn--primary" href="PRIMARY_CTA_URL_2">Primaire CTA</a>
          <a class="sk-hero-v3__btn sk-hero-v3__btn--secondary" href="SECONDARY_CTA_URL_2">Secundaire CTA</a>
        </div>
      </div>
      <!-- Slide 2 product image — lazy via data-src (loaded by slider JS) -->
      <div class="sk-hero-v3__product sk-hero-v3__product--2" aria-hidden="true">
        <img data-src="https://skintense.be/wp-content/uploads/2026/06/Group-44.webp" alt="" width="677" height="459" loading="lazy" decoding="async" fetchpriority="low">
      </div>
    </article>

  </div>

  <button class="sk-hero-v3__nav sk-hero-v3__nav--prev" type="button" aria-label="Vorige slide">
    <span class="sk-hero-v3__nav-icon" aria-hidden="true">‹</span>
  </button>
  <button class="sk-hero-v3__nav sk-hero-v3__nav--next" type="button" aria-label="Volgende slide">
    <span class="sk-hero-v3__nav-icon" aria-hidden="true">›</span>
  </button>
  <div class="sk-hero-v3__dots" aria-label="Slider navigatie">
    <button class="sk-hero-v3__dot is-active" type="button" aria-label="Slide 1"></button>
    <button class="sk-hero-v3__dot" type="button" aria-label="Slide 2"></button>
  </div>

  <script>
    (function(){const hero=document.currentScript.closest('.sk-hero-v3');if(!hero)return;const dots=Array.from(hero.querySelectorAll('.sk-hero-v3__dot'));const prevButton=hero.querySelector('.sk-hero-v3__nav--prev');const nextButton=hero.querySelector('.sk-hero-v3__nav--next');const lazyImages=Array.from(hero.querySelectorAll('img[data-src]'));const isMobile=window.matchMedia('(max-width:767px)').matches;const desktopAutoplayStartDelay=6000;const desktopAutoplayDelay=10000;const mobileAutoplayDelayAfterInteraction=4000;let currentIndex=0;let autoplayTimer=null;let lazyImagesLoaded=false;let userInteracted=false;function runIdle(cb,t){'requestIdleCallback'in window?window.requestIdleCallback(cb,{timeout:t||2000}):window.setTimeout(cb,1200)}function preloadSecondaryAssets(){new Image().src='https://skintense.be/wp-content/uploads/2026/06/Mask-Group-36.webp';new Image().src='https://skintense.be/wp-content/uploads/2026/06/mobile-second.webp'}function loadLazyImages(){if(lazyImagesLoaded)return;lazyImages.forEach(function(img){if(!img.dataset.src)return;img.src=img.dataset.src;img.removeAttribute('data-src')});lazyImagesLoaded=true}function updateDots(){dots.forEach(function(dot,i){dot.classList.toggle('is-active',i===currentIndex)})}function animateSlide2(){const s2=hero.querySelector('.sk-hero-v3__slide--2');if(!s2||currentIndex!==1)return;s2.classList.remove('is-animating');requestAnimationFrame(function(){s2.classList.add('is-animating');window.setTimeout(function(){s2.classList.remove('is-animating')},1200)})}function showSlide(i){currentIndex=i;if(currentIndex<0)currentIndex=1;if(currentIndex>1)currentIndex=0;hero.setAttribute('data-current-slide',String(currentIndex+1));if(currentIndex===1){loadLazyImages();animateSlide2()}updateDots()}function stopAutoplay(){if(autoplayTimer){window.clearInterval(autoplayTimer);autoplayTimer=null}}function startAutoplay(delay){stopAutoplay();autoplayTimer=window.setInterval(function(){showSlide(currentIndex+1)},delay)}function handleInteraction(idx){userInteracted=true;if(typeof idx==='number')showSlide(idx);isMobile?startAutoplay(mobileAutoplayDelayAfterInteraction):startAutoplay(desktopAutoplayDelay)}if(prevButton)prevButton.addEventListener('click',function(){handleInteraction(currentIndex-1)});if(nextButton)nextButton.addEventListener('click',function(){handleInteraction(currentIndex+1)});dots.forEach(function(dot,i){dot.addEventListener('click',function(){handleInteraction(i)})});hero.setAttribute('data-current-slide','1');updateDots();window.addEventListener('load',function(){runIdle(preloadSecondaryAssets,2000);runIdle(loadLazyImages,2500);if(!isMobile)window.setTimeout(function(){if(!userInteracted)startAutoplay(desktopAutoplayDelay)},desktopAutoplayStartDelay)},{once:true})})();
  </script>
</section>
```

> **The `<style>` block above is minified** to keep it compact in the HTML file. Use it as-is — do not expand it. The full readable version is in the user-provided hero code.

### Notes

- The hero title uses `font-family: Georgia` — this is correct. The hero v3 uses Georgia as its title font (not Luxia Display).
- `.sk-hero-v3__btn` has `border-radius: 0` (square corners) — different from the rest of the design system which uses `border-radius: 3px`.
- `.sk-hero-v3__btn--secondary:hover` changes to green background with white text — fully readable.
- On mobile, prev/next nav buttons are hidden (`display:none`) — swipe via dots instead.

---

## 2. Tag Strip

**When to use:** Directly below the hero to let users navigate to subcategories. Optional but good for category/brand pages.

**Classes:** `.sk-tag-group`, `.sk-tag`, `.sk-tag--active`

```html
<div class="sk" style="padding: 20px 0; border-bottom: 1px solid #E9E9E9;">
  <div class="sk-container">
    <div class="sk-tag-group">
      <a href="https://skintense.be/product-category/huidverzorging/reinigers/" class="sk-tag sk-tag--active">Reinigers</a>
      <a href="https://skintense.be/product-category/huidverzorging/toners/" class="sk-tag">Toners</a>
      <a href="https://skintense.be/product-category/huidverzorging/serums/" class="sk-tag">Serums</a>
      <a href="https://skintense.be/product-category/huidverzorging/maskers/" class="sk-tag">Maskers</a>
    </div>
  </div>
</div>
```

**Hover/active state:** bg `#4CAF7C`, color white. See `interactive-states.md`.

---

## 3. Intro / Lead Section

**When to use:** After the hero to set context. Short, centered, narrow text block. Max 2–3 sentences.

**Classes:** `.sk-section`, `.sk-intro`

```html
<section class="sk-section">
  <div class="sk-container">
    <div class="sk-intro">
      <p class="sk-lead">Korean skincare is meer dan een hype — het is een doordachte aanpak gebaseerd op hydratatie, bescherming en preventie. Bij Skintense brengen we de beste Koreaanse huidverzorging naar jouw thuisroutine, met de expertise van een professionele huidtherapeute.</p>
    </div>
  </div>
</section>
```

**Specs:**
- Max-width of text: ~720px, centered
- Font: Poppins 18px, line-height 1.6, color #555
- No heading in this section — just the paragraph

---

## 4. Section Header

**When to use:** Above product grids, benefit grids, or any grouped content that needs a title. Used repeatedly.

**Classes:** `.sk-section-header`

```html
<div class="sk-section-header">
  <span class="sk-eyebrow">Koreaanse Huidverzorging</span>
  <h2>Producten die werken</h2>
  <p>Gekozen door Eline, getest in de salon, beschikbaar voor jou thuis.</p>
</div>
```

**Specs:**
- Always centered
- Eyebrow: Poppins 13px 500 #4CAF7C uppercase
- H2: Luxia Display 40px weight 400 #000
- Sub-text: Poppins 16px #555, max-width 600px centered

---

## 5. Benefit Card Grid

**When to use:** To highlight 3–4 key benefits, USPs, or "why us" points. Icon + title + text format.

**Classes:** `.sk-section`, `.sk-grid.sk-grid--3`, `.sk-benefit-card`

```html
<section class="sk-section sk-section--gray">
  <div class="sk-container">
    <div class="sk-section-header">
      <h2>Waarom Korean Skincare?</h2>
    </div>
    <div class="sk-grid sk-grid--3">

      <div class="sk-benefit-card">
        <div class="sk-benefit-card__icon">🌿</div>
        <h3>Hydratatie voorop</h3>
        <p>Korean skincare richt zich op diepe hydratatie als basis voor een gezonde huid.</p>
      </div>

      <div class="sk-benefit-card">
        <div class="sk-benefit-card__icon">🔬</div>
        <h3>Wetenschappelijk onderbouwd</h3>
        <p>Formules ontwikkeld in professionele labs, getest voor salon- én thuisgebruik.</p>
      </div>

      <div class="sk-benefit-card">
        <div class="sk-benefit-card__icon">💚</div>
        <h3>Expert geselecteerd</h3>
        <p>Elk product wordt persoonlijk gekozen door Eline op basis van salon-ervaring.</p>
      </div>

    </div>
  </div>
</section>
```

**Specs:**
- Icon container: 60×60px, bg `#EEF8F3`, border-radius 50%, centered emoji or SVG
- H3: Luxia Display 24px weight 400 `#4CAF7C`
- Body: Poppins 14px #555
- Card: no border, no shadow, no hover state

---

## 6. Product Card Grid

**When to use:** Primary product showcase. Always use real Skintense product URLs and images.

**Classes:** `.sk-section`, `.sk-grid.sk-grid--4`, `.sk-product-card`

```html
<section class="sk-section">
  <div class="sk-container">
    <div class="sk-section-header">
      <h2>Aanbevolen Producten</h2>
    </div>
    <div class="sk-grid sk-grid--4">

      <div class="sk-product-card">
        <div class="sk-product-card__image">
          <div class="sk-product-card__badges">
            <span class="sk-badge sk-badge--green">Bestseller</span>
          </div>
          <img src="https://skintense.be/wp-content/uploads/[YYYY/MM]/[product-slug]-406x406.jpg" alt="Product naam" loading="lazy">
        </div>
        <div class="sk-product-card__body">
          <span class="sk-product-card__brand">ISOV</span>
          <p class="sk-product-card__name">
            <a href="https://skintense.be/product/[slug]/">Product Naam</a>
          </p>
          <div class="sk-product-card__price">
            <span class="current">€ XX,XX</span>
          </div>
        </div>
        <div class="sk-product-card__footer">
          <a href="https://skintense.be/product/[slug]/" class="sk-btn sk-btn--sm">In winkelmandje</a>
        </div>
      </div>

      <!-- repeat for each product -->
    </div>
  </div>
</section>
```

**Grid variants:**
- 4-col: `.sk-grid--4` — best for product grids (becomes 2-col tablet, 1-col mobile)
- 3-col: `.sk-grid--3` — for fewer products or larger cards
- 2-col: `.sk-grid--2` — for featured/highlight pairs

**Card specs:**
- Border: `1px solid #E9E9E9`
- Border-radius: 4px
- Hover: lift 2px + shadow `0 6px 24px rgba(0,0,0,0.14)`
- Image: square ratio, `object-fit: cover`, zoom on hover
- See `interactive-states.md` for full hover CSS

---

## 7. Routine Steps Section

**When to use:** The centerpiece of any routine/concern page. Always numbered, always sequential.

**Classes:** `.sk-section`, `.sk-steps`, `.sk-step`, `.sk-step__number`, `.sk-step__body`

```html
<section class="sk-section">
  <div class="sk-container">
    <div class="sk-section-header">
      <span class="sk-eyebrow">Stap voor stap</span>
      <h2>De Complete Routine</h2>
    </div>
    <div class="sk-steps">

      <div class="sk-step">
        <div class="sk-step__number">1</div>
        <div class="sk-step__body">
          <span class="sk-step__label">Stap 1 — Ochtend & Avond</span>
          <h3>Double Cleansing</h3>
          <p>Begin met een cleansing oil om make-up en SPF op te lossen, gevolgd door een water-based cleanser voor een grondige maar zachte reiniging.</p>
          <a href="https://skintense.be/product-category/huidverzorging/reinigers/" class="sk-btn-text">Bekijk reinigers →</a>
        </div>
      </div>

      <div class="sk-step">
        <div class="sk-step__number">2</div>
        <div class="sk-step__body">
          <span class="sk-step__label">Stap 2 — Ochtend & Avond</span>
          <h3>Hydraterende Toner</h3>
          <p>Een toner herstelt de pH-balans van je huid en bereidt haar voor op de volgende stappen in de routine.</p>
          <a href="https://skintense.be/product-category/huidverzorging/toners/" class="sk-btn-text">Bekijk toners →</a>
        </div>
      </div>

    </div>
  </div>
</section>
```

**Step number specs:**
- Size: 52×52px circle
- Background: `#4CAF7C`
- Font: Luxia Display, font-weight: **400**, font-size: 22px, color white
- flex-shrink: 0 (never squishes)

**Step label specs:**
- Poppins 11px 500 uppercase letter-spacing 2px color `#4CAF7C`
- `display: block; margin-bottom: 4px`

**H3 in steps:** Luxia Display weight 400 — color can be black (`color: var(--sk-black)`) instead of the default green, for better readability in step context. Check existing pages for precedent.

---

## 8. Split Section (50/50)

**When to use:** Brand storytelling, "about" content, feature spotlight. Alternates image left/right.

**Classes:** `.sk-split`, `.sk-split__image`, `.sk-split__text`

```html
<!-- Image left, text right -->
<section class="sk-section">
  <div class="sk-container">
    <div class="sk-split">
      <div class="sk-split__image">
        <img src="https://skintense.be/wp-content/uploads/2026/06/Mask-Group-34.webp" alt="Skintense producten" loading="lazy">
      </div>
      <div class="sk-split__text">
        <span class="sk-eyebrow">Over ISOV</span>
        <h2>Professionele Koreaanse huidverzorging</h2>
        <p>ISOV is een Koreaans dermocosmetisch merk ontwikkeld door huidspecialisten. De formules zijn geperfectioneerd in professionele salons voordat ze beschikbaar kwamen voor thuisgebruik.</p>
        <a href="https://skintense.be/merk/isov/" class="sk-btn">Ontdek ISOV</a>
      </div>
    </div>
  </div>
</section>

<!-- Image right, text left (reverse) -->
<section class="sk-section sk-section--gray">
  <div class="sk-container">
    <div class="sk-split sk-split--reverse">
      <div class="sk-split__text">
        <!-- text -->
      </div>
      <div class="sk-split__image">
        <img src="URL" alt="..." loading="lazy">
      </div>
    </div>
  </div>
</section>
```

**Alternation pattern:** Always alternate image-left and image-right for multiple split sections. Use white bg for first, gray (`sk-section--gray`) for second, white for third.

---

## 9. Testimonial Grid

**When to use:** Social proof section. Use 3 testimonials in a row.

**Classes:** `.sk-section`, `.sk-grid.sk-grid--3`, `.sk-testimonial`

```html
<section class="sk-section sk-section--gray">
  <div class="sk-container">
    <div class="sk-section-header">
      <h2>Wat onze klanten zeggen</h2>
    </div>
    <div class="sk-grid sk-grid--3">

      <div class="sk-testimonial">
        <div class="sk-stars">★★★★★</div>
        <p>"De ISOV producten hebben mijn huid echt veranderd. Minder acne, meer glow — ik ben zo blij dat ik Skintense vond."</p>
        <span class="sk-testimonial__author">— Sarah V., Antwerpen</span>
      </div>

      <div class="sk-testimonial">
        <div class="sk-stars">★★★★★</div>
        <p>"Eline's advies was super persoonlijk en gericht. De routine werkt echt."</p>
        <span class="sk-testimonial__author">— Nathalie D., Hasselt</span>
      </div>

      <div class="sk-testimonial">
        <div class="sk-stars">★★★★★</div>
        <p>"Snelle levering, uitstekende verpakking en producten die écht werken. Aanrader!"</p>
        <span class="sk-testimonial__author">— Julie M., Leuven</span>
      </div>

    </div>
  </div>
</section>
```

**Star color:** `#F5A623`
**Author:** Poppins 14px 500 #7B7B7B
**Quote:** Poppins 16px italic (or normal) #555

---

## 10. CTA Strip

**When to use:** Full-width call-to-action between content sections. Either green or dark background. Maximum one per page.

**Classes:** `.sk-cta-strip`

```html
<div class="sk-cta-strip">
  <div class="sk-cta-strip__inner">
    <span class="sk-eyebrow">Skintense Academy</span>
    <h2>Meer weten over jouw huid?</h2>
    <p>Lees onze gratis skincare guides, routine-adviezen en ingrediënt-uitleg.</p>
    <div class="sk-btn-group">
      <a href="https://skintense.be/skintense-academy/" class="sk-btn-white">Bezoek de Academy</a>
      <a href="https://skintense.be/contacteer-ons/" class="sk-btn-outline-white">Contacteer ons</a>
    </div>
  </div>
</div>
```

**Background options:**
- Default: `#4CAF7C` solid green
- Dark: `#000000` with image overlay
- Can add a background image at 30–40% opacity for texture

**Text colors on CTA strip:** Always white — `#FFFFFF`
**Buttons on CTA strip:** `.sk-btn-white` and/or `.sk-btn-outline-white`

---

## 11. FAQ Accordion (CSS-only, no JavaScript)

**When to use:** Any FAQ section. FAQ schema markup opportunity. Improves dwell time.

**Classes:** `.sk-accordion`, `.sk-accordion__item`, `.sk-accordion__toggle`, `.sk-accordion__label`, `.sk-accordion__content`

```html
<section class="sk-section">
  <div class="sk-container">
    <div class="sk-section-header">
      <h2>Veelgestelde Vragen</h2>
    </div>
    <div class="sk-accordion" itemscope itemtype="https://schema.org/FAQPage">

      <div class="sk-accordion__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
        <input type="checkbox" id="faq-1" class="sk-accordion__toggle">
        <label for="faq-1" class="sk-accordion__label" itemprop="name">Wat is Korean skincare?</label>
        <div class="sk-accordion__content" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
          <div class="sk-accordion__content-inner" itemprop="text">
            <p>Korean skincare is een huidverzorgingsfilosofie die hydratatie, preventie en gelaagde verzorging centraal stelt. Het bekende 10-stappen-systeem is een leidraad, maar je past het aan op jouw huid en noden.</p>
          </div>
        </div>
      </div>

      <div class="sk-accordion__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
        <input type="checkbox" id="faq-2" class="sk-accordion__toggle">
        <label for="faq-2" class="sk-accordion__label" itemprop="name">Hoe begin ik met Korean skincare als beginner?</label>
        <div class="sk-accordion__content" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
          <div class="sk-accordion__content-inner" itemprop="text">
            <p>Begin rustig: een reiniger, toner en SPF overdag. Voeg daarna een serum toe dat past bij jouw huidprobleem. Onze <a href="https://skintense.be/product-category/routines/">kant-en-klare routines</a> zijn ideaal als startpunt.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
```

**Note:** Include `itemscope`/`itemprop` schema attributes to enable Google FAQPage rich results.
**Accordion animation:** See `interactive-states.md` for full CSS.

---

## 12. Info Box

**When to use:** Pro tips, important warnings, Eline's expert advice. Stands out from body text.

**Classes:** `.sk-info-box`

```html
<div class="sk-info-box">
  <strong>Tip van Eline:</strong> Begin altijd met een patch-test wanneer je een nieuw actief ingredient introduceert. Breng het product 24–48 uur aan op de binnenkant van je pols voordat je het op je gezicht gebruikt.
</div>
```

**Specs:**
- Background: `#EEF8F3`
- Left border: `4px solid #4CAF7C`
- Padding: 20px 24px
- Font: Poppins 15px #555

---

## 13. Category Block Card

**When to use:** "Beste producten" pages or overview pages that group products by concern/category. Header + bulleted list + CTA.

**Classes:** `.sk-category-block`

```html
<div class="sk-category-block">
  <div class="sk-category-block__header">
    <h3>Reinigers</h3>
    <span class="sk-badge sk-badge--brand">17 producten</span>
  </div>
  <ul>
    <li><a href="https://skintense.be/product/complex-ac-bubble-cleanser/">Complex AC Bubble Cleanser</a> — voor acne-gevoelige huid</li>
    <li><a href="https://skintense.be/product/low-ph-foam-cleanser/">Low pH Foam Cleanser</a> — voor dagelijks gebruik</li>
    <li><a href="https://skintense.be/product/doux-nettoyant-creamy-wash/">Doux Nettoyant Creamy Wash</a> — voor gevoelige huid</li>
  </ul>
  <a href="https://skintense.be/product-category/huidverzorging/reinigers/" class="sk-btn-outline">Bekijk alle reinigers</a>
</div>
```

---

## 14. Page Footer (Internal Links)

**When to use:** Bottom of every landing page. Simple navigation row.

```html
<div class="sk-footer-nav">
  <div class="sk-container">
    <div class="sk-footer-nav__links">
      <a href="https://skintense.be/shop/">Alle producten</a>
      <a href="https://skintense.be/product-category/routines/">Routines</a>
      <a href="https://skintense.be/skintense-academy/">Academy</a>
      <a href="https://skintense.be/contacteer-ons/">Contact</a>
    </div>
    <p class="sk-footer-nav__copy">© 2025 Skintense by Belleline. Astridlaan 242, 3900 Pelt.</p>
  </div>
</div>
```

---

## Section Ordering — Recommended Page Structure

For a typical landing page (routine, concern, or brand):

1. **Hero** — full-width image + green overlay + H1 + 2 CTAs
2. **Tag strip** (optional) — category navigation pills
3. **Intro** — 2–3 sentence context setter
4. **Benefits grid** — 3 key USPs (gray background)
5. **Routine steps** — numbered steps with product links
6. **Product grid** — 4–8 relevant products (white background)
7. **Split section** — brand story or expert quote (gray background)
8. **Testimonials** — 3 customer quotes (gray background)
9. **CTA strip** — full-width green CTA (green background)
10. **FAQ accordion** — 4–6 relevant questions
11. **Footer nav** — internal links

**Background alternation:** white → gray → white → gray → green → white. Never two greens in a row.

---

## CSS Grid Specs

```css
.sk-grid { display: grid; gap: 24px; }
.sk-grid--2 { grid-template-columns: repeat(2, 1fr); }
.sk-grid--3 { grid-template-columns: repeat(3, 1fr); }
.sk-grid--4 { grid-template-columns: repeat(4, 1fr); }

@media (max-width: 900px) {
  .sk-grid--4 { grid-template-columns: repeat(2, 1fr); }
  .sk-grid--3 { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .sk-grid--4,
  .sk-grid--3,
  .sk-grid--2 { grid-template-columns: 1fr; }
}
```

---

## Container & Section Specs

```css
.sk-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.sk-section {
  padding: 64px 0;
}

.sk-section--sm {
  padding: 32px 0;
}

.sk-section--gray {
  background: #F5F5F5;
}

.sk-section--green {
  background: #4CAF7C;
  color: #FFFFFF;
}

@media (max-width: 768px) {
  .sk-section { padding: 40px 0; }
  .sk-container { padding: 0 16px; }
}
```
