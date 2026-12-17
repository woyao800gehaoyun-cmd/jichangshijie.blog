import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');
const exclusion = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'research/brand-exclusion.json'), 'utf8'));
const allowedOwn = new Set(exclusion.allowed_own_brands || []);
const forbiddenBrands = exclusion.excluded_brands
  .map((b) => b.brand_name_detected)
  .filter((n) => n && n.length >= 2 && !allowedOwn.has(n));

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'pagefind' || e.name === '_astro') continue;
      walkHtml(p, out);
    } else if (e.name.endsWith('.html')) {
      out.push(p);
    }
  }
  return out;
}

const files = walkHtml(DIST);
const titles = new Map();
const descs = new Map();
const issues = [];
let totalJsonLd = 0;
let totalImg = 0;
let missingAlt = 0;
let brokenInternalLinks = 0;
let brandLeaks = 0;

const validRoutes = new Set(['/']);
for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  if (rel === 'index.html') validRoutes.add('/');
  else if (rel.endsWith('/index.html')) validRoutes.add('/' + rel.replace(/\/index\.html$/, '/'));
  else validRoutes.add('/' + rel);
}
validRoutes.add('/sitemap.xml');
validRoutes.add('/robots.txt');

for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');
  const is404 = rel === '404.html' || rel === '404/index.html';

  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').trim();
  const desc = (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1] || '').trim();
  const canonical = (html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)?.[1] || '').trim();
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];

  if (!title) issues.push(`[NO TITLE] ${rel}`);
  if (!desc) issues.push(`[NO DESC] ${rel}`);
  if (!canonical) issues.push(`[NO CANONICAL] ${rel}`);
  if (h1s.length !== 1) issues.push(`[H1 COUNT=${h1s.length}] ${rel}`);

  if (!is404) {
    if (titles.has(title)) issues.push(`[DUP TITLE] "${title}" -> ${rel} & ${titles.get(title)}`);
    else titles.set(title, rel);
    if (descs.has(desc)) issues.push(`[DUP DESC] "${desc}" -> ${rel} & ${descs.get(desc)}`);
    else descs.set(desc, rel);
  }

  // JSON-LD validity
  const lds = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const b of lds) {
    try {
      JSON.parse(b[1]);
      totalJsonLd++;
    } catch {
      issues.push(`[INVALID JSON-LD] ${rel}`);
    }
  }

  // Image Alt check
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const im of imgs) {
    totalImg++;
    if (!/\balt=["'][^"']+["']/i.test(im[0])) {
      missingAlt++;
      issues.push(`[MISSING IMG ALT] ${rel}: ${im[0].slice(0, 80)}`);
    }
  }

  // Internal link check
  const hrefs = [...html.matchAll(/<a\b[^>]*href=["'](\/[^"'#?]*)["']/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h.startsWith('/pagefind/') || h.startsWith('/images/')) continue;
    if (!validRoutes.has(h)) {
      brokenInternalLinks++;
      issues.push(`[BROKEN LINK] ${rel} -> ${h}`);
    }
  }

  // Brand exclusion check
  for (const bad of forbiddenBrands) {
    if (html.includes(bad)) {
      brandLeaks++;
      issues.push(`[BRAND LEAK] ${rel} contains excluded brand "${bad}"`);
    }
  }
}

// Check sitemap, robots, pagefind, indexnow
const hasSitemap = fs.existsSync(path.join(DIST, 'sitemap.xml'));
const hasRobots = fs.existsSync(path.join(DIST, 'robots.txt'));
const hasPagefind = fs.existsSync(path.join(DIST, 'pagefind/pagefind.js'));
const hasIndexNow = fs.existsSync(path.join(DIST, 'jcsj2026indexnow8f4c2a9b1e7d5036.txt'));

if (!hasSitemap) issues.push('[MISSING] dist/sitemap.xml');
if (!hasRobots) issues.push('[MISSING] dist/robots.txt');
if (!hasPagefind) issues.push('[MISSING] dist/pagefind/pagefind.js');
if (!hasIndexNow) issues.push('[MISSING] dist/jcsj2026indexnow8f4c2a9b1e7d5036.txt');

console.log('=== JICHANGSHIJIE.BLOG AUTOMATED SEO AUDIT ===');
console.log(`HTML pages audited : ${files.length}`);
console.log(`Unique Titles      : ${titles.size}`);
console.log(`Unique Descriptions: ${descs.size}`);
console.log(`Valid JSON-LD      : ${totalJsonLd}`);
console.log(`Images / MissingAlt: ${totalImg} / ${missingAlt}`);
console.log(`Broken Int Links   : ${brokenInternalLinks}`);
console.log(`Excluded Brand Leak: ${brandLeaks}`);
console.log(`Sitemap / Robots / Pagefind / IndexNow: ${hasSitemap} / ${hasRobots} / ${hasPagefind} / ${hasIndexNow}`);
console.log(`Total Issues       : ${issues.length}`);
if (issues.length > 0) {
  console.log(issues.slice(0, 30).join('\n'));
  process.exit(1);
}
