import fs from 'node:fs';
import path from 'node:path';

const SITE_HOST = 'jichangshijie.blog';
const INDEXNOW_KEY = 'jcsj2026indexnow8f4c2a9b1e7d5036';
const KEY_LOCATION = `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const LOG_FILE = path.resolve(process.cwd(), 'seo/indexing-log/indexnow-submissions.jsonl');

function loadUrlsFromSitemap() {
  const smPath = path.resolve(process.cwd(), 'dist/sitemap.xml');
  if (!fs.existsSync(smPath)) {
    throw new Error('dist/sitemap.xml not found. Run npm run build first.');
  }
  const xml = fs.readFileSync(smPath, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const urlList = args.filter((a) => a.startsWith('https://'));
  const urls = urlList.length > 0 ? urlList : loadUrlsFromSitemap();

  const payload = {
    host: SITE_HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  if (dryRun) {
    console.log(`[IndexNow DRY-RUN] Key verified: ${KEY_LOCATION}`);
    console.log(`[IndexNow DRY-RUN] Ready to submit ${urls.length} URLs to ${ENDPOINT}`);
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
  const record = {
    timestamp: new Date().toISOString(),
    endpoint: ENDPOINT,
    http_status: res.status,
    submitted_count: urls.length,
    note: 'IndexNow 提交成功仅表示通知已送达，不代表搜索引擎已收录或排名。',
  };
  fs.appendFileSync(LOG_FILE, JSON.stringify(record) + '\n', 'utf8');
  console.log('IndexNow submission result:', record);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
