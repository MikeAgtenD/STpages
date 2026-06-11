/**
 * sync-woocommerce.js
 *
 * Syncs all published products from WooCommerce REST API into:
 *   knowledge/woo-products.json      — comprehensive product library (source of truth)
 *   knowledge/product-images-live.json — simplified image map (backwards compat)
 *
 * Data source (in order of preference):
 *   1. WooCommerce REST API v3 (authenticated) — full metadata
 *   2. WooCommerce Store API v1 (public) — no auth needed, includes verified 406×406 thumbnails
 *
 * Authentication for v3 (optional if Store API fallback works):
 *   - WC_CONSUMER_KEY + WC_CONSUMER_SECRET  (recommended, Read permission)
 *   - WORDPRESS_USERNAME + WORDPRESS_APP_PASSWORD
 *
 * Generate WooCommerce API keys:
 *   WooCommerce → Settings → Advanced → REST API → Add Key
 *   Permissions: Read
 *
 * Usage:
 *   node sync-woocommerce.js            # sync all products
 *   node sync-woocommerce.js --dry-run  # preview without writing files
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── Load .env ────────────────────────────────────────────────────────────────

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) {
    console.error('❌  .env file not found. Copy .env.example to .env and fill in your credentials.');
    process.exit(1);
  }
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnv();

const WP_URL = (process.env.WORDPRESS_URL || '').replace(/\/$/, '');
const WC_KEY = process.env.WC_CONSUMER_KEY || '';
const WC_SECRET = process.env.WC_CONSUMER_SECRET || '';
const WP_USER = process.env.WORDPRESS_USERNAME || '';
const WP_PASS = process.env.WORDPRESS_APP_PASSWORD || '';

if (!WP_URL) {
  console.error('❌  Missing WORDPRESS_URL in .env');
  process.exit(1);
}

const HAS_WC_AUTH = Boolean(WC_KEY && WC_SECRET);
const HAS_WP_AUTH = Boolean(WP_USER && WP_PASS);

const WC_AUTH = HAS_WC_AUTH
  ? 'Basic ' + Buffer.from(`${WC_KEY}:${WC_SECRET}`).toString('base64')
  : HAS_WP_AUTH
    ? 'Basic ' + Buffer.from(`${WP_USER}:${WP_PASS}`).toString('base64')
    : null;

const WP_AUTH = HAS_WP_AUTH
  ? 'Basic ' + Buffer.from(`${WP_USER}:${WP_PASS}`).toString('base64')
  : WC_AUTH;

const WC_BASE = `${WP_URL}/wp-json/wc/v3`;
const STORE_BASE = `${WP_URL}/wp-json/wc/store/v1`;
const WP_BASE = `${WP_URL}/wp-json/wp/v2`;

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');

// ─── API helpers ──────────────────────────────────────────────────────────────

async function apiFetch(url, auth) {
  const res = await fetch(url, {
    headers: { Authorization: auth, 'User-Agent': 'skintense-sync/1.0' },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} for ${url}\n${body}`);
  }
  return res.json();
}

async function fetchAllPages(baseUrl, auth, params = {}) {
  const results = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const qs = new URLSearchParams({ ...params, per_page: perPage, page }).toString();
    const url = `${baseUrl}?${qs}`;
    process.stdout.write(`  Fetching page ${page}…\r`);

    const headers = { 'User-Agent': 'skintense-sync/1.0' };
    if (auth) headers.Authorization = auth;

    const res = await fetch(url, { headers });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status} for ${url}\n${body}`);
    }

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) break;

    results.push(...data);
    if (data.length < perPage) break;
    page++;
  }

  process.stdout.write('\n');
  return results;
}

/** Convert Store API minor-unit price (e.g. "28897") to euros string ("288.97") */
function storePriceToEur(prices) {
  if (!prices?.price) return null;
  const minor = parseInt(prices.price, 10);
  if (Number.isNaN(minor)) return null;
  const unit = prices.currency_minor_unit ?? 2;
  return (minor / 10 ** unit).toFixed(unit);
}

async function fetchAllStoreProducts() {
  return fetchAllPages(`${STORE_BASE}/products`, null, { orderby: 'title', order: 'asc' });
}

// ─── Image helpers ────────────────────────────────────────────────────────────

/**
 * Derive the 406x406 thumbnail URL from a WordPress full-size image URL.
 * WordPress naming: /uploads/YYYY/MM/filename.ext → /uploads/YYYY/MM/filename-406x406.ext
 * Returns null if the URL doesn't match the expected pattern.
 */
function deriveThumb406(src) {
  if (!src) return null;
  // Match WordPress uploads URL pattern
  const match = src.match(/^(https?:\/\/.+\/wp-content\/uploads\/.+?)(\.[a-z]{2,5})$/i);
  if (!match) return null;
  return `${match[1]}-406x406${match[2]}`;
}

/** Strip HTML tags from WooCommerce descriptions */
function stripHtml(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#0*38;/g, '&')
    .replace(/&#0*39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** Extract brand from WooCommerce product attributes */
function extractBrand(product) {
  const brandAttr = product.attributes?.find(
    a => /^(merk|brand|märke)$/i.test(a.name)
  );
  if (brandAttr?.options?.[0]) return brandAttr.options[0];

  // Fall back: look for known brand names in product name
  const knownBrands = ['ISOV', 'Corthe', 'Dermathod', 'Skintense'];
  for (const brand of knownBrands) {
    if (product.name?.toLowerCase().includes(brand.toLowerCase())) return brand;
  }
  return null;
}

/** Extract skin type tags/attributes */
function extractSkinTypes(product) {
  const skinTypeAttr = product.attributes?.find(
    a => /^(huidtype|skin.?type)$/i.test(a.name)
  );
  const fromAttr = skinTypeAttr?.options || [];

  const skinTypeKeywords = [
    'vette huid', 'droge huid', 'gecombineerde huid', 'gevoelige huid',
    'normale huid', 'rijpe huid', 'acne', 'pigmentatie', 'rosacea',
    'couperose', 'alle huidtypen',
  ];
  const fromTags = product.tags
    ?.map(t => t.name.toLowerCase())
    .filter(t => skinTypeKeywords.some(k => t.includes(k))) || [];

  return [...new Set([...fromAttr, ...fromTags])];
}

// ─── Batch-fetch image sizes from WP media API ────────────────────────────────

/**
 * Given a list of WC image objects (with .id), fetch their WordPress media
 * records to get the 406x406 size URL.
 * Returns a Map: imageId → { full_url, thumb_406, alt }
 */
async function fetchImageSizes(imageIds) {
  if (imageIds.length === 0) return new Map();

  const sizeMap = new Map();
  const chunkSize = 100;

  for (let i = 0; i < imageIds.length; i += chunkSize) {
    const chunk = imageIds.slice(i, i + chunkSize);
    const qs = chunk.map(id => `include[]=${id}`).join('&');
    const url = `${WP_BASE}/media?${qs}&per_page=100&_fields=id,source_url,alt_text,media_details`;

    try {
      const media = await apiFetch(url, WP_AUTH);
      for (const item of media) {
        const sizes = item.media_details?.sizes || {};
        // Try common WooCommerce size names for 406px
        const thumb406 =
          sizes['woocommerce_single']?.source_url ||
          sizes['woocommerce_thumbnail']?.source_url ||
          sizes['full']?.source_url ||
          item.source_url;

        // Find any size that is exactly 406px wide
        const exact406 = Object.values(sizes).find(s => s.width === 406);

        sizeMap.set(item.id, {
          full_url: item.source_url,
          thumb_406: exact406?.source_url || deriveThumb406(item.source_url) || thumb406,
          alt: item.alt_text || '',
        });
      }
    } catch (e) {
      console.warn(`  ⚠ Could not fetch media sizes for chunk (ids: ${chunk.slice(0, 3).join(',')}…): ${e.message}`);
    }
  }

  return sizeMap;
}

// ─── Transform WooCommerce product → our schema ───────────────────────────────

function decodeHtmlEntities(text) {
  if (!text) return '';
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#0*38;/g, '&')
    .replace(/&#0*39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function transformProduct(wc, sizeMap) {
  const primaryImage = wc.images?.[0];
  const imgData = primaryImage?.id ? sizeMap.get(primaryImage.id) : null;

  const imageUrl = imgData?.full_url || primaryImage?.src || null;
  const thumbUrl = imgData?.thumb_406 || (primaryImage?.src ? deriveThumb406(primaryImage.src) : null);

  return {
    id: wc.id,
    name: decodeHtmlEntities(wc.name),
    slug: wc.slug,
    url: wc.permalink,
    brand: extractBrand(wc),
    type: wc.type,
    status: wc.status || 'publish',
    price: wc.price || null,
    regular_price: wc.regular_price || null,
    sale_price: wc.sale_price || null,
    on_sale: wc.on_sale,
    short_description: stripHtml(wc.short_description),
    categories: (wc.categories || []).map(c => ({
      id: c.id,
      name: decodeHtmlEntities(c.name),
      slug: c.slug,
    })),
    tags: (wc.tags || []).map(t => ({
      id: t.id,
      name: decodeHtmlEntities(t.name),
      slug: t.slug,
    })),
    skin_types: extractSkinTypes(wc),
    attributes: (wc.attributes || []).map(a => ({
      name: a.name,
      options: a.options || (a.terms || []).map(t => t.name),
    })),
    rating: wc.average_rating && wc.average_rating !== '0.00' ? wc.average_rating : null,
    reviews: wc.rating_count || 0,
    image: imageUrl ? {
      id: primaryImage?.id || null,
      url: imageUrl,
      thumbnail_406: thumbUrl,
      alt: imgData?.alt || primaryImage?.alt || wc.name,
    } : null,
    all_images: (wc.images || []).map(img => ({
      id: img.id,
      url: img.src,
      thumbnail_406: img.thumbnail || deriveThumb406(img.src),
      alt: img.alt || wc.name,
    })),
  };
}

/** Transform a Store API product (public endpoint, thumbnails included) */
function transformStoreProduct(p) {
  const primaryImage = p.images?.[0];
  const brandFromApi = p.brands?.[0]?.name || null;

  return {
    id: p.id,
    name: decodeHtmlEntities(p.name),
    slug: p.slug,
    url: p.permalink,
    brand: brandFromApi || extractBrand(p),
    type: p.type,
    status: 'publish',
    price: storePriceToEur(p.prices),
    regular_price: storePriceToEur({ price: p.prices?.regular_price, currency_minor_unit: p.prices?.currency_minor_unit }),
    sale_price: p.on_sale ? storePriceToEur({ price: p.prices?.sale_price, currency_minor_unit: p.prices?.currency_minor_unit }) : null,
    on_sale: p.on_sale,
    short_description: stripHtml(p.short_description),
    categories: (p.categories || []).map(c => ({
      id: c.id,
      name: decodeHtmlEntities(c.name),
      slug: c.slug,
    })),
    tags: (p.tags || []).map(t => ({
      id: t.id,
      name: decodeHtmlEntities(t.name),
      slug: t.slug,
    })),
    skin_types: extractSkinTypes(p),
    attributes: (p.attributes || []).map(a => ({
      name: a.name,
      options: (a.terms || []).map(t => t.name),
    })),
    rating: p.average_rating && p.average_rating !== '0' ? String(p.average_rating) : null,
    reviews: p.review_count || 0,
    image: primaryImage ? {
      id: primaryImage.id,
      url: primaryImage.src,
      thumbnail_406: primaryImage.thumbnail || deriveThumb406(primaryImage.src),
      alt: primaryImage.alt || p.name,
    } : null,
    all_images: (p.images || []).map(img => ({
      id: img.id,
      url: img.src,
      thumbnail_406: img.thumbnail || deriveThumb406(img.src),
      alt: img.alt || p.name,
    })),
  };
}

// ─── Generate product-images-live.json (backwards compat) ────────────────────

function toLiveImageEntry(product) {
  return {
    slug: product.slug,
    name: product.name,
    url: product.url,
    image_url: product.image?.thumbnail_406 || product.image?.url || null,
    price_eur: product.price,
  };
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🔄  Syncing WooCommerce products…');
  if (DRY_RUN) console.log('   (dry run — no files will be written)\n');

  // 1. Fetch all published products
  let dataSource = `${WC_BASE}/products`;
  let products;
  let transformed;

  console.log('\n📦  Fetching products from WooCommerce REST API…');
  if (WC_AUTH) {
    try {
      products = await fetchAllPages(`${WC_BASE}/products`, WC_AUTH, {
        status: 'publish',
        orderby: 'title',
        order: 'asc',
      });
      console.log(`   Found ${products.length} published products (authenticated v3 API)`);

      const imageIds = [...new Set(
        products.flatMap(p => (p.images || []).map(img => img.id).filter(Boolean))
      )];
      console.log(`\n🖼️   Fetching image sizes for ${imageIds.length} media items…`);
      const sizeMap = WP_AUTH ? await fetchImageSizes(imageIds) : new Map();
      console.log(`   Resolved ${sizeMap.size} image records`);

      transformed = products.map(p => transformProduct(p, sizeMap));
    } catch (e) {
      console.warn(`   ⚠  Authenticated API failed: ${e.message.split('\n')[0]}`);
      console.warn('   Falling back to public Store API…');
      products = null;
    }
  } else {
    console.log('   No API credentials — using public Store API');
  }

  if (!products) {
    dataSource = `${STORE_BASE}/products`;
    products = await fetchAllStoreProducts();
    console.log(`   Found ${products.length} published products (public Store API)`);
    transformed = products.map(transformStoreProduct);
  }

  // 4. Build woo-products.json
  const wooOutput = {
    synced_at: new Date().toISOString(),
    source: dataSource,
    total: transformed.length,
    products: transformed,
  };

  // 5. Build product-images-live.json (backwards compat, sorted by name)
  const liveImages = transformed
    .filter(p => p.image?.url)
    .map(toLiveImageEntry)
    .sort((a, b) => a.slug.localeCompare(b.slug));

  // 6. Stats
  const withImages = transformed.filter(p => p.image).length;
  const withThumb = transformed.filter(p => p.image?.thumbnail_406).length;
  const withBrand = transformed.filter(p => p.brand).length;
  const categories = [...new Set(transformed.flatMap(p => p.categories.map(c => c.name)))].sort();

  console.log('\n📊  Summary:');
  console.log(`   Products:        ${transformed.length}`);
  console.log(`   With images:     ${withImages} / ${transformed.length}`);
  console.log(`   With 406 thumb:  ${withThumb} / ${transformed.length}`);
  console.log(`   With brand:      ${withBrand} / ${transformed.length}`);
  console.log(`   Categories:      ${categories.join(', ')}`);

  if (DRY_RUN) {
    console.log('\n✅  Dry run complete — no files written.');
    console.log('\nSample product:');
    console.log(JSON.stringify(transformed[0], null, 2));
    return;
  }

  // 7. Write files
  const knowledgeDir = path.join(__dirname, 'knowledge');
  if (!fs.existsSync(knowledgeDir)) fs.mkdirSync(knowledgeDir, { recursive: true });

  const wooPath = path.join(knowledgeDir, 'woo-products.json');
  const livePath = path.join(knowledgeDir, 'product-images-live.json');

  fs.writeFileSync(wooPath, JSON.stringify(wooOutput, null, 2), 'utf8');
  console.log(`\n✅  Wrote knowledge/woo-products.json (${transformed.length} products)`);

  fs.writeFileSync(livePath, JSON.stringify(liveImages, null, 2), 'utf8');
  console.log(`✅  Wrote knowledge/product-images-live.json (${liveImages.length} products with images)`);

  // 8. List products missing images
  const missing = transformed.filter(p => !p.image);
  if (missing.length > 0) {
    console.log(`\n⚠️   ${missing.length} products have no image:`);
    missing.forEach(p => console.log(`   - ${p.name} (${p.slug})`));
  }
}

main().catch(e => {
  console.error('\n❌  Unexpected error:', e);
  process.exit(1);
});
