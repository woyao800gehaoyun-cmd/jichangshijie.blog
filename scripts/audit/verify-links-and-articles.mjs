import fs from 'node:fs';
import path from 'node:path';

const EXPECTED = {
  guangnianti: { name: '光年梯', rank: 1, url: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu', promo: 'GNT80' },
  jilianyun: { name: '极连云', rank: 2, url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW', promo: 'JLY888' },
  kuaili: { name: '快狸', rank: 3, url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY', promo: 'kl888' },
  sujie: { name: '速界', rank: 4, url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w', promo: 'sujie888' },
  'bianyuan-jiedian': { name: '边缘节点', rank: 5, url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL', promo: 'xk808' },
  kexinyun: { name: '可信云', rank: 6, url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6', promo: 'kxy80' },
};

const errors = [];

// 1. Verify all 6 brand JSONs
for (const [slug, exp] of Object.entries(EXPECTED)) {
  const data = JSON.parse(fs.readFileSync(path.join('src/data/airports', `${slug}.json`), 'utf8'));
  if (data.display_order !== exp.rank) errors.push(`${slug} rank mismatch: ${data.display_order}`);
  if (data.official_url !== exp.url) errors.push(`${slug} official_url mismatch: ${data.official_url}`);
  if (data.register_url !== exp.url) errors.push(`${slug} register_url mismatch: ${data.register_url}`);
  if (data.promo_code !== exp.promo) errors.push(`${slug} promo mismatch: ${data.promo_code}`);
}

// 2. Scan all 61 articles
const artDir = 'src/content/articles';
const artFiles = fs.readdirSync(artDir).filter((f) => f.endsWith('.md'));
let stale100g = 0;
let rawBold = 0;
for (const f of artFiles) {
  const c = fs.readFileSync(path.join(artDir, f), 'utf8');
  if (/89\s*元\/100GB/.test(c)) {
    stale100g++;
    errors.push(`stale 89元/100GB in ${f}`);
  }
  if (/\*\*“/.test(c) || /”\*\*/.test(c)) {
    rawBold++;
    errors.push(`raw ** quote in ${f}`);
  }
}

// 3. Scan dist HTML
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'pagefind' && e.name !== '_astro') walk(p, out);
    } else if (e.name.endsWith('.html')) {
      out.push(p);
    }
  }
  return out;
}

const htmlFiles = walk('dist');
const urlHits = Object.fromEntries(Object.keys(EXPECTED).map((k) => [k, 0]));
let distRawBold = 0;
let distStale100g = 0;

for (const hf of htmlFiles) {
  const h = fs.readFileSync(hf, 'utf8');
  for (const [slug, exp] of Object.entries(EXPECTED)) {
    if (h.includes(exp.url)) urlHits[slug]++;
  }
  if (h.includes('89元/100GB') || h.includes('89 元/100GB')) {
    distStale100g++;
    errors.push(`dist stale 100GB: ${hf}`);
  }
  // Ignore JSON-LD script blocks when checking for unrendered ** in visible HTML
  const visible = h.replace(/<script[\s\S]*?<\/script>/gi, '');
  if (/\*\*[^<]{2,40}\*\*/.test(visible)) {
    distRawBold++;
    errors.push(`dist raw **: ${hf}`);
  }
}

console.log(`Articles scanned: ${artFiles.length} | Built HTML scanned: ${htmlFiles.length}`);
console.log('Affiliate URL hits across built HTML pages:', urlHits);
console.log(`Stale 100GB (src/dist): ${stale100g}/${distStale100g} | Raw ** (src/dist): ${rawBold}/${distRawBold}`);
console.log(`Total Errors: ${errors.length}`);
if (errors.length > 0) {
  console.log(errors.slice(0, 20).join('\n'));
  process.exit(1);
}
