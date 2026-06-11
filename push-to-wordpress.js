/**
 * push-to-wordpress.js
 *
 * Pushes HTML pages from the /pages directory to WordPress as Pages via the REST API.
 *
 * Usage:
 *   node push-to-wordpress.js                          # push all pages
 *   node push-to-wordpress.js acne-routine             # push one page by slug
 *   node push-to-wordpress.js acne-routine korean-skincare-routine  # push multiple
 *   node push-to-wordpress.js --dry-run                # preview without pushing
 *   node push-to-wordpress.js --status=draft           # push as draft (default: publish)
 *
 * Requires a .env file in the project root:
 *   WORDPRESS_URL=https://skintense.be
 *   WORDPRESS_USERNAME=your_username
 *   WORDPRESS_APP_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx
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

if (!WP_URL || !WP_USER || !WP_PASS) {
  console.error('❌  Missing WORDPRESS_URL, WORDPRESS_USERNAME or WORDPRESS_APP_PASSWORD in .env');
  process.exit(1);
}

const AUTH_HEADER = 'Basic ' + Buffer.from(`${WP_USER}:${WP_PASS}`).toString('base64');
const API_BASE = `${WP_URL}/wp-json/wp/v2`;

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const statusArg = args.find(a => a.startsWith('--status='));
const WP_STATUS = statusArg ? statusArg.split('=')[1] : 'publish';
const slugFilter = args.filter(a => !a.startsWith('--'));

// ─── HTML helpers ─────────────────────────────────────────────────────────────

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].trim() : null;
}

function extractMetaDescription(html) {
  const m = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i)
    || html.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
  return m ? m[1].trim() : null;
}

function extractFocusKeyword(html) {
  const m = html.match(/Target:\s*(.+)/i);
  if (m) {
    const first = m[1].split('|')[0].trim();
    if (first) return first;
  }
  return null;
}

/**
 * Extracts everything inside <body>…</body>.
 * If no <body> tag is found, returns the full HTML as-is.
 */
function extractBody(html) {
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return m ? m[1].trim() : html.trim();
}

// ─── WordPress REST API helpers ────────────────────────────────────────────────

async function wpFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Authorization': AUTH_HEADER,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  return res;
}

async function findPageBySlug(slug) {
  const res = await wpFetch(`/pages?slug=${encodeURIComponent(slug)}&status=any`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to search pages: ${res.status} ${text}`);
  }
  const pages = await res.json();
  return pages.length > 0 ? pages[0] : null;
}

async function createPage(slug, title, content, status, meta) {
  const res = await wpFetch('/pages', {
    method: 'POST',
    body: JSON.stringify({ slug, title, content, status, template: 'elementor_canvas', meta }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to create page: ${res.status} ${text}`);
  }
  return res.json();
}

async function updatePage(id, title, content, status, meta) {
  const res = await wpFetch(`/pages/${id}`, {
    method: 'POST',
    body: JSON.stringify({ title, content, status, template: 'elementor_canvas', meta }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to update page: ${res.status} ${text}`);
  }
  return res.json();
}

// ─── Find HTML files ───────────────────────────────────────────────────────────

function findHtmlFiles(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findHtmlFiles(fullPath, results);
    } else if (entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

function slugFromPath(filePath) {
  const base = path.basename(filePath, '.html');
  if (base === 'index') {
    return path.basename(path.dirname(filePath));
  }
  return base;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const pagesDir = path.join(__dirname, 'pages');
  let htmlFiles = findHtmlFiles(pagesDir);

  if (slugFilter.length > 0) {
    htmlFiles = htmlFiles.filter(f => slugFilter.includes(slugFromPath(f)));
    if (htmlFiles.length === 0) {
      console.error(`❌  No files found matching: ${slugFilter.join(', ')}`);
      process.exit(1);
    }
  }

  console.log(`\n🚀  Skintense → WordPress pusher`);
  console.log(`   Target : ${WP_URL}`);
  console.log(`   Status : ${WP_STATUS}`);
  console.log(`   Mode   : ${DRY_RUN ? 'DRY RUN (no changes)' : 'LIVE'}`);
  console.log(`   Pages  : ${htmlFiles.length}\n`);

  const results = { created: [], updated: [], failed: [] };

  for (const filePath of htmlFiles) {
    const slug = slugFromPath(filePath);
    const html = fs.readFileSync(filePath, 'utf8');
    const title = extractTitle(html) || slug;
    const content = extractBody(html);
    const metaDesc = extractMetaDescription(html);
    const focusKw = extractFocusKeyword(html);

    const meta = {};
    if (title) meta.rank_math_title = title;
    if (metaDesc) meta.rank_math_description = metaDesc;
    if (focusKw) meta.rank_math_focus_keyword = focusKw;

    process.stdout.write(`  • ${slug} … `);

    if (DRY_RUN) {
      console.log(`[dry-run] title="${title}" kw="${focusKw || ''}"`);
      continue;
    }

    try {
      const existing = await findPageBySlug(slug);

      if (existing) {
        await updatePage(existing.id, title, content, WP_STATUS, meta);
        console.log(`updated  (id=${existing.id})`);
        results.updated.push(slug);
      } else {
        const created = await createPage(slug, title, content, WP_STATUS, meta);
        console.log(`created  (id=${created.id})`);
        results.created.push(slug);
      }
    } catch (err) {
      console.log(`FAILED`);
      console.error(`    ${err.message}`);
      results.failed.push(slug);
    }
  }

  if (!DRY_RUN) {
    console.log(`\n✅  Done.`);
    console.log(`   Created : ${results.created.length}`);
    console.log(`   Updated : ${results.updated.length}`);
    if (results.failed.length > 0) {
      console.log(`   Failed  : ${results.failed.length} — ${results.failed.join(', ')}`);
    }
    console.log('');
  }
}

main().catch(err => {
  console.error('\n❌  Unexpected error:', err.message);
  process.exit(1);
});
