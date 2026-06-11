/**
 * sync-media.js
 *
 * Syncs the WordPress media library into:
 *   knowledge/media-library.json   — full catalog of all images with metadata
 *   knowledge/images-dictionary.json — updates non-product entries, preserves manual ones
 *
 * Image classification is automatic:
 *   - Images attached to a WooCommerce product → type: "product-image"
 *   - Images with "hero", "mask", "group" in filename → type: "hero-decoration"
 *   - Logo/brand images → type: "logo"
 *   - Everything else → type: "uncategorized"
 *
 * Usage:
 *   node sync-media.js              # sync all images
 *   node sync-media.js --dry-run    # preview without writing files
 *   node sync-media.js --limit=200  # only fetch first N images (useful for testing)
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
const WP_USER = process.env.WORDPRESS_USERNAME || '';
const WP_PASS = process.env.WORDPRESS_APP_PASSWORD || '';

if (!WP_URL) {
  console.error('❌  Missing WORDPRESS_URL in .env');
  process.exit(1);
}

const HAS_WP_AUTH = Boolean(WP_USER && WP_PASS);
const AUTH = HAS_WP_AUTH
  ? 'Basic ' + Buffer.from(`${WP_USER}:${WP_PASS}`).toString('base64')
  : null;
const WP_BASE = `${WP_URL}/wp-json/wp/v2`;

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const limitArg = args.find(a => a.startsWith('--limit='));
const MAX_ITEMS = limitArg ? parseInt(limitArg.split('=')[1], 10) : Infinity;

// ─── API helpers ──────────────────────────────────────────────────────────────

async function apiFetch(url) {
  const res = await fetch(url, {
    headers: { Authorization: AUTH, 'User-Agent': 'skintense-sync/1.0' },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} for ${url}\n${body}`);
  }
  return res.json();
}

async function fetchAllMedia() {
  if (!AUTH) {
    throw new Error('No WordPress credentials — cannot access media library API');
  }

  const results = [];
  let page = 1;
  const perPage = 100;

  while (results.length < MAX_ITEMS) {
    const remaining = MAX_ITEMS - results.length;
    const take = Math.min(perPage, remaining);
    const qs = new URLSearchParams({
      media_type: 'image',
      per_page: take,
      page,
      orderby: 'date',
      order: 'desc',
      _fields: 'id,date,source_url,alt_text,caption,title,media_details,post,mime_type',
    }).toString();

    process.stdout.write(`  Fetching page ${page} (${results.length} so far)…\r`);
    const data = await apiFetch(`${WP_BASE}/media?${qs}`);
    if (!Array.isArray(data) || data.length === 0) break;

    results.push(...data);
    if (data.length < take) break;
    page++;
  }

  process.stdout.write('\n');
  return results;
}

/** Build media entries from woo-products.json + images-dictionary.json when WP media API is unavailable */
function buildMediaFromLocalKnowledge() {
  const wooPath = path.join(__dirname, 'knowledge', 'woo-products.json');
  const dictPath = path.join(__dirname, 'knowledge', 'images-dictionary.json');

  if (!fs.existsSync(wooPath)) {
    throw new Error('knowledge/woo-products.json not found — run npm run sync:products first');
  }

  const woo = JSON.parse(fs.readFileSync(wooPath, 'utf8'));
  const dict = fs.existsSync(dictPath)
    ? JSON.parse(fs.readFileSync(dictPath, 'utf8'))
    : [];

  const productImages = [];
  for (const product of woo.products || []) {
    for (const img of product.all_images || []) {
      if (!img.url) continue;
      productImages.push({
        id: img.id || `product-${product.slug}-${productImages.length}`,
        filename: img.url.split('/').pop(),
        url: img.url,
        alt: img.alt || product.name,
        caption: '',
        title: product.name,
        mime_type: (() => {
          const ext = img.url.match(/\.(webp|avif|png|jpe?g|gif)$/i)?.[1]?.toLowerCase();
          return ext ? `image/${ext === 'jpg' ? 'jpeg' : ext}` : 'image/jpeg';
        })(),
        width: null,
        height: null,
        upload_date: null,
        type: 'product-image',
        product_post_id: product.id,
        product_slug: product.slug,
        product_name: product.name,
        thumbnail_406: img.thumbnail_406 || null,
      });
    }
  }

  const uiImages = dict.map(entry => ({
    id: entry.id,
    filename: entry.url?.split('/').pop() || entry.id,
    url: entry.url,
    alt: entry.description || '',
    caption: entry.notes || '',
    title: entry.id,
    mime_type: entry.format ? `image/${entry.format}` : 'image/webp',
    width: null,
    height: null,
    upload_date: null,
    type: entry.type,
    product_post_id: null,
    product_slug: entry.product_slug || null,
    product_name: null,
    thumbnail_406: entry.thumbnail_406 || null,
    used_on: entry.used_on || [],
    css_token: entry.css_token || null,
  }));

  return [...uiImages, ...productImages];
}

// ─── Product post ID → slug mapping ──────────────────────────────────────────

async function buildProductPostMap() {
  // Fetch WooCommerce products to map post IDs → slugs
  // Falls back to WP posts API (products are a custom post type)
  const WC_KEY = process.env.WC_CONSUMER_KEY || '';
  const WC_SECRET = process.env.WC_CONSUMER_SECRET || '';

  if (!WC_KEY) return new Map(); // can't map without WooCommerce credentials

  const wcAuth = 'Basic ' + Buffer.from(`${WC_KEY}:${WC_SECRET}`).toString('base64');
  const map = new Map();
  let page = 1;

  while (true) {
    const qs = new URLSearchParams({
      status: 'publish',
      per_page: 100,
      page,
      _fields: 'id,slug,name',
    }).toString();

    try {
      const res = await fetch(`${WP_URL}/wp-json/wc/v3/products?${qs}`, {
        headers: { Authorization: wcAuth },
      });
      if (!res.ok) break;
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) break;

      for (const p of data) map.set(p.id, { slug: p.slug, name: p.name });
      if (data.length < 100) break;
      page++;
    } catch {
      break;
    }
  }

  return map;
}

// ─── Image classification ─────────────────────────────────────────────────────

const HERO_PATTERNS = [
  /mask[-_]group/i,
  /hero/i,
  /mobile[-_]second/i,
  /slide/i,
  /banner/i,
  /background/i,
];

const LOGO_PATTERNS = [
  /logo/i,
  /favicon/i,
  /cropped-icon/i,
  /brand[-_]mark/i,
];

const DECORATION_PATTERNS = [
  /group[-_]\d+/i,
  /leaf/i,
  /botanical/i,
  /decor/i,
];

function classifyImage(media, productMap) {
  const filename = media.source_url.split('/').pop().toLowerCase();
  const alt = (media.alt_text || '').toLowerCase();
  const title = (media.title?.rendered || '').toLowerCase();

  // Attached to a WooCommerce product?
  if (media.post && productMap.has(media.post)) {
    return 'product-image';
  }

  // Logo patterns
  if (LOGO_PATTERNS.some(p => p.test(filename))) return 'logo';

  // Hero decoration patterns
  if (HERO_PATTERNS.some(p => p.test(filename))) return 'hero';
  if (DECORATION_PATTERNS.some(p => p.test(filename))) return 'hero-decoration';

  // WooCommerce product thumbnail pattern: contains -406x406
  if (/-\d+x\d+/.test(filename)) return 'product-thumbnail';

  // Font files (shouldn't appear as images but just in case)
  if (/\.(woff2?|ttf|otf)/.test(filename)) return 'font';

  // Skincare lifestyle/academy images
  if (/chatgpt|ai[-_]gen|lifestyle|routine/.test(filename)) return 'content-image';

  return 'uncategorized';
}

// ─── Extract available image sizes ───────────────────────────────────────────

function extractSizes(mediaDetails) {
  if (!mediaDetails?.sizes) return {};
  const result = {};
  for (const [name, size] of Object.entries(mediaDetails.sizes)) {
    result[name] = {
      url: size.source_url,
      width: size.width,
      height: size.height,
    };
  }
  return result;
}

// ─── Transform media item → our schema ───────────────────────────────────────

function transformMedia(media, productMap) {
  const type = classifyImage(media, productMap);
  const product = media.post && productMap.has(media.post)
    ? productMap.get(media.post)
    : null;

  const sizes = extractSizes(media.media_details);

  // Find 406px size if available
  const thumb406 =
    Object.values(sizes).find(s => s.width === 406)?.url ||
    null;

  return {
    id: media.id,
    filename: media.source_url.split('/').pop(),
    url: media.source_url,
    alt: media.alt_text || '',
    caption: media.caption?.rendered
      ? media.caption.rendered.replace(/<[^>]+>/g, '').trim()
      : '',
    title: media.title?.rendered || '',
    mime_type: media.mime_type,
    width: media.media_details?.width || null,
    height: media.media_details?.height || null,
    upload_date: media.date ? media.date.slice(0, 7) : null, // YYYY-MM
    type,
    product_post_id: media.post || null,
    product_slug: product?.slug || null,
    product_name: product?.name || null,
    thumbnail_406: thumb406,
    sizes: Object.keys(sizes).length > 0 ? sizes : undefined,
  };
}

// ─── Merge with existing images-dictionary.json ───────────────────────────────

function mergeImagesDictionary(newImages) {
  const dictPath = path.join(__dirname, 'knowledge', 'images-dictionary.json');
  const existing = fs.existsSync(dictPath)
    ? JSON.parse(fs.readFileSync(dictPath, 'utf8'))
    : [];

  // Keep all manually-curated entries (logos, hero decorations, fonts)
  // These have an "id" field set manually and are not product images
  const manualTypes = ['logo', 'favicon', 'hero', 'hero-mobile', 'hero-decoration',
    'hero-product-image', 'cta-background', 'font', 'product-thumbnail-pattern'];

  const kept = existing.filter(e => manualTypes.includes(e.type));

  // Add new product images from media library (indexed by wordpress media ID)
  const productImages = newImages
    .filter(img => img.type === 'product-image' || img.type === 'product-thumbnail')
    .map(img => ({
      id: `wp-media-${img.id}`,
      url: img.url,
      description: img.alt || img.product_name || img.filename,
      type: img.type,
      format: img.mime_type?.split('/')[1] || 'unknown',
      dimensions: img.width && img.height ? `${img.width}x${img.height}` : null,
      used_on: img.product_slug ? [`product/${img.product_slug}`] : [],
      product_slug: img.product_slug || null,
      thumbnail_406: img.thumbnail_406 || null,
      notes: img.product_name ? `Product: ${img.product_name}` : null,
    }));

  // Add new content/lifestyle images that aren't already in the dict
  const existingUrls = new Set(kept.map(e => e.url));
  const newContent = newImages
    .filter(img => img.type === 'content-image' && !existingUrls.has(img.url))
    .map(img => ({
      id: `wp-media-${img.id}`,
      url: img.url,
      description: img.alt || img.title || img.filename,
      type: 'content-image',
      format: img.mime_type?.split('/')[1] || 'unknown',
      dimensions: img.width && img.height ? `${img.width}x${img.height}` : null,
      used_on: [],
      notes: 'Synced from WordPress media library',
    }));

  return [...kept, ...productImages, ...newContent];
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🔄  Syncing WordPress media library…');
  if (DRY_RUN) console.log('   (dry run — no files will be written)\n');
  if (MAX_ITEMS < Infinity) console.log(`   Limiting to ${MAX_ITEMS} items\n`);

  // 1. Build product post ID → slug map (optional, improves classification)
  console.log('\n📦  Building product map…');
  const productMap = await buildProductPostMap();
  if (productMap.size > 0) {
    console.log(`   Found ${productMap.size} WooCommerce products for cross-referencing`);
  } else if (!AUTH) {
    console.log('   ⚠ No WordPress credentials — will use local product sync data');
  } else {
    console.log('   ⚠ Could not load product map from WooCommerce API');
  }

  // 2. Fetch all media (or fall back to local knowledge files)
  let transformed;
  let dataSource;

  console.log('\n🖼️   Fetching media library images…');
  try {
    const mediaItems = await fetchAllMedia();
    console.log(`   Fetched ${mediaItems.length} images from WordPress`);
    transformed = mediaItems.map(m => transformMedia(m, productMap));
    dataSource = `${WP_URL}/wp-json/wp/v2/media`;
  } catch (e) {
    console.warn(`   ⚠  WordPress media API unavailable: ${e.message.split('\n')[0]}`);
    console.log('   Falling back to woo-products.json + images-dictionary.json…');
    transformed = buildMediaFromLocalKnowledge();
    dataSource = 'knowledge/woo-products.json + knowledge/images-dictionary.json';
    console.log(`   Built ${transformed.length} image entries from local knowledge`);
  }

  // 4. Stats by type
  const byType = {};
  for (const img of transformed) {
    byType[img.type] = (byType[img.type] || 0) + 1;
  }
  console.log('\n📊  Classification:');
  for (const [type, count] of Object.entries(byType).sort((a, b) => b[1] - a[1])) {
    console.log(`   ${type.padEnd(22)} ${count}`);
  }

  if (DRY_RUN) {
    console.log('\n✅  Dry run complete — no files written.');
    console.log('\nSample images:');
    transformed.slice(0, 3).forEach(img => console.log(JSON.stringify(img, null, 2)));
    return;
  }

  const knowledgeDir = path.join(__dirname, 'knowledge');
  if (!fs.existsSync(knowledgeDir)) fs.mkdirSync(knowledgeDir, { recursive: true });

  // 5. Write media-library.json
  const libraryOutput = {
    synced_at: new Date().toISOString(),
    source: dataSource,
    total: transformed.length,
    images: transformed,
  };

  const libraryPath = path.join(knowledgeDir, 'media-library.json');
  fs.writeFileSync(libraryPath, JSON.stringify(libraryOutput, null, 2), 'utf8');
  console.log(`\n✅  Wrote knowledge/media-library.json (${transformed.length} images)`);

  // 6. Merge into images-dictionary.json
  const mergedDict = mergeImagesDictionary(transformed);
  const dictPath = path.join(knowledgeDir, 'images-dictionary.json');
  fs.writeFileSync(dictPath, JSON.stringify(mergedDict, null, 2), 'utf8');
  console.log(`✅  Wrote knowledge/images-dictionary.json (${mergedDict.length} entries)`);

  // 7. Products without any image in media library
  const unmatched = transformed.filter(
    img => img.type === 'product-image' && !img.product_slug
  );
  if (unmatched.length > 0) {
    console.log(`\n⚠️   ${unmatched.length} product images could not be matched to a product slug`);
    console.log('   Run sync-woocommerce.js first to improve cross-referencing.');
  }
}

main().catch(e => {
  console.error('\n❌  Unexpected error:', e);
  process.exit(1);
});
