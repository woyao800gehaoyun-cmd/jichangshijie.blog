import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://jichangshijie.blog';
const LOG_DIR = path.resolve(process.cwd(), 'seo/indexing-log');
fs.mkdirSync(LOG_DIR, { recursive: true });

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      walkHtml(full, results);
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function getLastmod(html) {
  const m = html.match(/property=["']og:updated_time["'][^>]*content=["'](\d{4}-\d{2}-\d{2})/i);
  return m ? m[1] : '2026-12-17';
}

function getPageType(urlPath) {
  if (urlPath === '/') return '首页';
  if (urlPath.startsWith('/brands/')) return urlPath === '/brands/' ? '品牌目录页' : '品牌档案详情';
  if (urlPath.startsWith('/guides/')) return urlPath === '/guides/' ? '文章目录页' : '深度指南文章';
  return '功能与专题页';
}

function csvEscape(v) {
  const s = String(v ?? '');
  return s.includes(',') || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s;
}

const files = walkHtml(DIST_DIR);
const canonicalPages = [];

for (const file of files) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (rel === '404.html' || rel === '404/index.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  if (/name=["']robots["'][^>]*noindex/i.test(html)) continue;

  const urlPath =
    rel === 'index.html'
      ? '/'
      : '/' + rel.replace(/\/index\.html$/, '/').replace(/\.html$/, '/');
  const fullUrl = `${SITE_URL}${urlPath}`;
  const lastmod = getLastmod(html);
  canonicalPages.push({ url: fullUrl, urlPath, lastmod, pageType: getPageType(urlPath) });
}

canonicalPages.sort((a, b) => a.urlPath.localeCompare(b.urlPath));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...canonicalPages.map(
    (p) => `  <url><loc>${p.url}</loc><lastmod>${p.lastmod}</lastmod></url>`
  ),
  '</urlset>',
].join('\n');

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');

// Write seo/indexing-log/indexing-status.csv
const logHeader = [
  'url', 'page_type', 'published_at', 'updated_at', 'canonical_status',
  'sitemap_status', 'indexnow_status', 'bing_status', 'google_status', 'notes'
];
const logRows = [logHeader.join(',')];
for (const p of canonicalPages) {
  logRows.push(
    [
      p.url, p.pageType, '2026-12-17', p.lastmod, 'Canonical已配置',
      '已收录至sitemap.xml', '待部署后提交', '未知（待Bing站长工具查询）', '未知（待GSC查询）',
      '静态构建生成'
    ].map(csvEscape).join(',')
  );
}
fs.writeFileSync(path.join(LOG_DIR, 'indexing-status.csv'), '\uFEFF' + logRows.join('\n'), 'utf8');

console.log(`Generated dist/sitemap.xml (${canonicalPages.length} canonical URLs) & seo/indexing-log/indexing-status.csv.`);
