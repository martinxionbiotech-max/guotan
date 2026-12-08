#!/usr/bin/env node
/* ------------------------------------------------------------------ */
/* check-live.mjs — live-host gate for the Charcoal Hub network.      */
/* The build-time gates (`audit:network`, `check:links`) only prove   */
/* the local `dist/` trees are correct. This script proves the        */
/* deployed host still serves them, and that the N1 host repairs      */
/* (http → https, www → apex with the path preserved) are live.       */
/*                                                                    */
/*   - apex 200 + title ≤ 60 + description ≤ 160 + exactly one H1     */
/*   - http:// → https:// 301/308                                     */
/*   - www root and a deep path → apex 301/308, path preserved        */
/*   - the four sub-site roots answer 200                             */
/*   - the five key commercial routes answer 200                      */
/*   - live sitemap URL count equals the local build's count          */
/*   - every URL in each local sitemap answers 200 on its live host   */
/*                                                                    */
/* Usage: node scripts/check-live.mjs [--quick] [--verbose]           */
/*   --quick   skip the per-URL sitemap sweep (host + route checks)   */
/* Exit code 1 when any check fails.                                  */
/* ------------------------------------------------------------------ */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = '/root/.openclaw/workspace/repos';
const APEX = 'https://chinacharcoalhub.com';
const SITES = [
  { key: 'main', dir: 'guotan', origin: APEX },
  { key: 'data', dir: 'data.guotan', origin: 'https://data.chinacharcoalhub.com' },
  { key: 'manufacturer', dir: 'manufacturer.guotan', origin: 'https://manufacturer.chinacharcoalhub.com' },
  { key: 'testing', dir: 'testing.guotan', origin: 'https://testing.chinacharcoalhub.com' },
  { key: 'knowledge', dir: 'Knowledge.guotan', origin: 'https://knowledge.chinacharcoalhub.com' },
];

const QUICK = process.argv.includes('--quick');
const VERBOSE = process.argv.includes('--verbose');
const TIMEOUT_MS = 20000;
const CONCURRENCY = 6;

const failures = [];
const fail = (label, msg) => {
  failures.push(`${label}: ${msg}`);
  console.log(`  FAIL  ${label} — ${msg}`);
};
const ok = (label, msg) => console.log(`  ok    ${label}${msg ? ` — ${msg}` : ''}`);
const note = (msg) => VERBOSE && console.log(`        ${msg}`);

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

async function request(url, { redirect = 'follow' } = {}) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        redirect,
        headers: { 'user-agent': 'CharcoalHub-LiveCheck/1.0 (+https://chinacharcoalhub.com/)' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      let text = '';
      if (redirect === 'follow') text = await res.text();
      else await res.body?.cancel();
      return { status: res.status, location: res.headers.get('location'), text };
    } catch (err) {
      if (attempt === 2) return { status: 0, error: err.message, text: '' };
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  return { status: 0, error: 'unreachable', text: '' };
}

const isRedirect = (s) => s === 301 || s === 308;

function meta(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const desc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)
    || html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
  const h1 = [...html.matchAll(/<h1\b/gi)].length;
  return {
    title: title ? decodeEntities(title[1]).trim() : '',
    description: desc ? decodeEntities(desc[1]).trim() : '',
    h1,
  };
}

function localSitemapCount(dir) {
  const file = join(ROOT, dir, 'dist', 'sitemap-0.xml');
  if (!existsSync(file)) return null;
  const xml = readFileSync(file, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

/* Visible text only: scripts, styles and tags removed, entities decoded,
   whitespace collapsed. Two pages match when a reader sees the same copy,
   regardless of hashed asset filenames or build-time markup ordering. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#0?39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&(?:nbsp|#160);/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* Cloudflare's email obfuscation rewrites a visible address to
   "[email protected]" at the edge, so the same page never matches the
   build character-for-character. Both the token and any literal address
   are removed before comparing; mailbox correctness stays the build
   gate's job, not this one's. */
function comparableText(html) {
  return visibleText(html)
    .replace(/\[email\s*protected\]/gi, ' ')
    .replace(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const hashOf = (s) => createHash('sha256').update(s).digest('hex');

/* Two fingerprints: `exact` catches any copy change; `bag` sorts the words
   first, so a rendered table that lists the same rows in another order is
   reported as reordering rather than as stale copy (Astro content
   collections do not promise a row order across build environments). */
function fingerprint(html) {
  const text = comparableText(html);
  return {
    exact: hashOf(text),
    bag: hashOf(text.split(' ').sort().join(' ')),
  };
}

async function pool(items, worker, limit = CONCURRENCY) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const i = cursor++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

console.log('Charcoal Hub live check\n');

/* 1. Apex page + metadata ------------------------------------------- */
{
  const res = await request(`${APEX}/`);
  if (res.status !== 200) {
    fail('apex', `expected 200, got ${res.status}${res.error ? ` (${res.error})` : ''}`);
  } else {
    const m = meta(res.text);
    console.log(`  apex  200 | title ${m.title.length} | description ${m.description.length} | h1 ${m.h1}`);
    if (!m.title) fail('apex title', 'missing <title>');
    else if (m.title.length > 60) fail('apex title', `${m.title.length} chars > 60`);
    if (!m.description) fail('apex description', 'missing meta description');
    else if (m.description.length > 160) fail('apex description', `${m.description.length} chars > 160`);
    if (m.h1 !== 1) fail('apex h1', `${m.h1} H1 elements, expected 1`);
    if (!failures.length) ok('apex metadata');
  }
}

/* 2. http → https ---------------------------------------------------- */
{
  const res = await request(`http://chinacharcoalhub.com/`, { redirect: 'manual' });
  if (!isRedirect(res.status)) fail('http → https', `expected 301/308, got ${res.status}`);
  else if (!/^https:\/\/chinacharcoalhub\.com\//.test(res.location || '')) {
    fail('http → https', `redirects to ${res.location}`);
  } else ok('http → https', `${res.status} → ${res.location}`);
}

/* 3. www → apex, root and deep path ---------------------------------- */
for (const path of ['/', '/export/']) {
  const label = path === '/' ? 'www root → apex' : `www deep → apex (${path})`;
  const res = await request(`https://www.chinacharcoalhub.com${path}`, { redirect: 'manual' });
  const expected = `${APEX}${path}`;
  if (!isRedirect(res.status)) fail(label, `expected 301/308, got ${res.status}`);
  else if ((res.location || '') !== expected) fail(label, `redirects to ${res.location}, expected ${expected}`);
  else ok(label, `${res.status} → ${res.location}`);
}

/* 4. Sub-site roots -------------------------------------------------- */
for (const site of SITES.filter((s) => s.key !== 'main')) {
  const res = await request(`${site.origin}/`);
  if (res.status !== 200) fail(`${site.key} root`, `expected 200, got ${res.status}`);
  else ok(`${site.key} root`, '200');
}

/* 5. Key commercial routes ------------------------------------------- */
for (const path of ['/request-quote/', '/request-sample/', '/products/', '/private-label/', '/export/']) {
  const res = await request(`${APEX}${path}`);
  if (res.status !== 200) fail(`route ${path}`, `expected 200, got ${res.status}`);
  else ok(`route ${path}`, '200');
}

/* 6. Sitemap equality + 7. per-URL sweep ------------------------------ */
for (const site of SITES) {
  const urls = localSitemapCount(site.dir);
  if (!urls) {
    fail(`${site.key} sitemap`, `no local dist/sitemap-0.xml for ${site.dir}`);
    continue;
  }
  const live = await request(`${site.origin}/sitemap-0.xml`);
  if (live.status !== 200) {
    fail(`${site.key} sitemap`, `live sitemap ${live.status}`);
    continue;
  }
  const liveCount = [...live.text.matchAll(/<loc>([^<]+)<\/loc>/g)].length;
  if (liveCount !== urls.length) {
    fail(`${site.key} sitemap`, `live ${liveCount} URLs vs local build ${urls.length} — deployment drift`);
  } else {
    ok(`${site.key} sitemap`, `${liveCount} URLs, matches build`);
  }

  if (QUICK) continue;

  const results = await pool(urls, async (url) => {
    const res = await request(url);
    const rel = url.slice(site.origin.length);
    const localFile = join(ROOT, site.dir, 'dist', decodeURIComponent(rel), 'index.html');
    const local = existsSync(localFile) ? readFileSync(localFile, 'utf8') : null;
    return {
      url,
      ...res,
      local: local === null ? null : fingerprint(local),
      live: res.status === 200 ? fingerprint(res.text) : null,
    };
  });
  const bad = results.filter((r) => r.status !== 200);
  if (bad.length) {
    for (const b of bad) fail(`${site.key} page`, `${b.url} → ${b.status}${b.error ? ` (${b.error})` : ''}`);
  } else {
    ok(`${site.key} pages`, `${results.length}/${urls.length} → 200`);
  }
  const drift = results.filter((r) => r.local && r.live && r.local.bag !== r.live.bag);
  const reordered = results.filter(
    (r) => r.local && r.live && r.local.bag === r.live.bag && r.local.exact !== r.live.exact,
  );
  if (drift.length) {
    for (const d of drift.slice(0, 5)) fail(`${site.key} parity`, `${d.url} — live copy differs from the build`);
    if (drift.length > 5) console.log(`        … ${drift.length - 5} more parity mismatch(es)`);
  } else {
    const suffix = reordered.length ? ` (${reordered.length} page(s) reordered, same copy)` : '';
    ok(`${site.key} parity`, `${results.length}/${urls.length} copy-identical${suffix}`);
  }
  for (const r of results) note(`${r.status} ${r.url}`);
}

console.log('');
if (failures.length) {
  console.log(`${failures.length} live check(s) failed:`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exitCode = 1;
} else {
  console.log('All live checks passed. ✔');
}
