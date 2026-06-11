/**
 * sync-check.js
 *
 * Validates .env credentials and tests which sync APIs are reachable.
 *
 * Usage:
 *   npm run sync:check
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── Load .env ────────────────────────────────────────────────────────────────

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) {
    return { ok: false, error: '.env file not found — copy .env.example to .env' };
  }

  const vars = {};
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim();
    vars[key] = value;
    if (!process.env[key]) process.env[key] = value;
  }
  return { ok: true, vars };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function basicAuth(user, pass) {
  return 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64');
}

function parseWpError(body) {
  try {
    const json = JSON.parse(body);
    const msg = json.message?.replace(/<[^>]+>/g, '').trim();
    return msg || body.slice(0, 120);
  } catch {
    return body.slice(0, 120);
  }
}

async function probe(name, url, options = {}) {
  const { auth, required = false, hint } = options;

  const headers = { 'User-Agent': 'skintense-sync-check/1.0' };
  if (auth) headers.Authorization = auth;

  try {
    const res = await fetch(url, { headers });
    const body = await res.text();

    if (res.ok) {
      let detail = '';
      try {
        const json = JSON.parse(body);
        if (Array.isArray(json)) detail = `${json.length} item(s)`;
        else if (json.id) detail = `id ${json.id}`;
      } catch { /* ignore */ }

      return { name, status: 'ok', code: res.status, detail, required, hint };
    }

    return {
      name,
      status: 'fail',
      code: res.status,
      detail: parseWpError(body),
      required,
      hint,
    };
  } catch (e) {
    return {
      name,
      status: 'fail',
      code: null,
      detail: e.message,
      required,
      hint,
    };
  }
}

function checkVar(name, value) {
  if (!value) return { name, status: 'missing' };
  if (value.includes('xxxx') || value.includes('je_wp_') || value.includes('ck_xxxx')) {
    return { name, status: 'placeholder' };
  }
  return { name, status: 'set', length: value.length };
}

function printResult(r) {
  const icon = r.status === 'ok' ? '✅' : r.status === 'warn' ? '⚠️ ' : '❌';
  const code = r.code ? ` HTTP ${r.code}` : '';
  const detail = r.detail ? ` — ${r.detail}` : '';
  console.log(`${icon}  ${r.name}${code}${detail}`);
  if (r.status !== 'ok' && r.hint) {
    console.log(`    → ${r.hint}`);
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🔍  Skintense sync credential check\n');

  const env = loadEnv();
  if (!env.ok) {
    console.error(`❌  ${env.error}`);
    process.exit(1);
  }

  const WP_URL = (process.env.WORDPRESS_URL || '').replace(/\/$/, '');
  const WP_USER = process.env.WORDPRESS_USERNAME || '';
  const WP_PASS = process.env.WORDPRESS_APP_PASSWORD || '';
  const WC_KEY = process.env.WC_CONSUMER_KEY || '';
  const WC_SECRET = process.env.WC_CONSUMER_SECRET || '';

  // 1. Environment variables
  console.log('── .env variables ──\n');

  const varChecks = [
    checkVar('WORDPRESS_URL', WP_URL),
    checkVar('WORDPRESS_USERNAME', WP_USER),
    checkVar('WORDPRESS_APP_PASSWORD', WP_PASS),
    checkVar('WC_CONSUMER_KEY', WC_KEY),
    checkVar('WC_CONSUMER_SECRET', WC_SECRET),
  ];

  for (const v of varChecks) {
    if (v.status === 'set') {
      console.log(`✅  ${v.name} (set, ${v.length} chars)`);
    } else if (v.status === 'placeholder') {
      console.log(`⚠️   ${v.name} — still has placeholder value from .env.example`);
    } else {
      console.log(`❌  ${v.name} — not set`);
    }
  }

  if (!WP_URL) {
    console.error('\n❌  WORDPRESS_URL is required. Cannot continue.');
    process.exit(1);
  }

  // 2. API probes
  console.log('\n── API connectivity ──\n');

  const results = [];

  results.push(await probe('Site reachable', WP_URL, {
    required: true,
    hint: 'Check WORDPRESS_URL — should be https://skintense.be',
  }));

  results.push(await probe('WooCommerce Store API (public)', `${WP_URL}/wp-json/wc/store/v1/products?per_page=1`, {
    required: true,
    hint: 'Needed for product sync fallback. If this fails, the site REST API may be disabled.',
  }));

  if (WC_KEY && WC_SECRET) {
    results.push(await probe('WooCommerce REST API v3 (API keys)', `${WP_URL}/wp-json/wc/v3/products?per_page=1`, {
      auth: basicAuth(WC_KEY, WC_SECRET),
      hint: 'WooCommerce → Settings → Advanced → REST API → Add Key with Read permission (Admin/Shop Manager user).',
    }));
  } else {
    results.push({
      name: 'WooCommerce REST API v3 (API keys)',
      status: 'warn',
      detail: 'skipped — WC_CONSUMER_KEY or WC_CONSUMER_SECRET not set',
      hint: 'Optional but recommended for full product metadata.',
    });
  }

  if (WP_USER && WP_PASS) {
    const wpAuth = basicAuth(WP_USER, WP_PASS);

    results.push(await probe('WordPress REST API — media library', `${WP_URL}/wp-json/wp/v2/media?per_page=1`, {
      auth: wpAuth,
      hint: 'Use exact WordPress login username (not display name). Create Application Password at Users → Profile.',
    }));

    results.push(await probe('WordPress REST API — pages (push)', `${WP_URL}/wp-json/wp/v2/pages?per_page=1`, {
      auth: wpAuth,
      hint: 'Same credentials as media. User needs Editor or Administrator role.',
    }));

    if (!WC_KEY) {
      results.push(await probe('WooCommerce REST API v3 (app password)', `${WP_URL}/wp-json/wc/v3/products?per_page=1`, {
        auth: wpAuth,
        hint: 'Fallback auth for products. Prefer dedicated WC API keys instead.',
      }));
    }
  } else {
    results.push({
      name: 'WordPress REST API (app password)',
      status: 'warn',
      detail: 'skipped — WORDPRESS_USERNAME or WORDPRESS_APP_PASSWORD not set',
      hint: 'Required for media library sync and pushing pages to WordPress.',
    });
  }

  for (const r of results) printResult(r);

  // 3. Summary
  console.log('\n── What will work ──\n');

  const storeOk = results.find(r => r.name.includes('Store API'))?.status === 'ok';
  const wcOk = results.some(r => r.name.includes('WooCommerce REST API v3') && r.status === 'ok');
  const mediaOk = results.find(r => r.name.includes('media'))?.status === 'ok';
  const pagesOk = results.find(r => r.name.includes('pages'))?.status === 'ok';

  if (wcOk) {
    console.log('✅  npm run sync:products  → full WooCommerce REST API (authenticated)');
  } else if (storeOk) {
    console.log('✅  npm run sync:products  → public Store API fallback (works, slightly less metadata)');
  } else {
    console.log('❌  npm run sync:products  → will fail');
  }

  if (mediaOk) {
    console.log('✅  npm run sync:media      → full WordPress media library');
  } else if (storeOk) {
    console.log('⚠️   npm run sync:media      → local fallback (product images + images-dictionary only)');
  } else {
    console.log('❌  npm run sync:media      → will fail');
  }

  if (pagesOk) {
    console.log('✅  npm run push            → can publish pages to WordPress');
  } else if (WP_USER && WP_PASS) {
    console.log('❌  npm run push            → credentials rejected (fix username/app password)');
  } else {
    console.log('⚠️   npm run push            → needs WORDPRESS_USERNAME + WORDPRESS_APP_PASSWORD');
  }

  // 4. Local knowledge files
  console.log('\n── Local knowledge files ──\n');

  const knowledgeFiles = [
    'knowledge/woo-products.json',
    'knowledge/product-images-live.json',
    'knowledge/media-library.json',
    'knowledge/images-dictionary.json',
  ];

  for (const file of knowledgeFiles) {
    const full = path.join(__dirname, file);
    if (fs.existsSync(full)) {
      const stat = fs.statSync(full);
      const age = Math.round((Date.now() - stat.mtimeMs) / 60000);
      const ageStr = age < 60 ? `${age}m ago` : `${Math.round(age / 60)}h ago`;
      console.log(`✅  ${file} (updated ${ageStr})`);
    } else {
      console.log(`⚠️   ${file} — not found (run npm run sync)`);
    }
  }

  // Exit code: fail only if nothing works at all
  const canSyncProducts = wcOk || storeOk;
  const fatal = !canSyncProducts;

  console.log(fatal ? '\n❌  Critical: product sync will not work.' : '\nDone.');
  process.exit(fatal ? 1 : 0);
}

main().catch(e => {
  console.error('\n❌  Unexpected error:', e);
  process.exit(1);
});
