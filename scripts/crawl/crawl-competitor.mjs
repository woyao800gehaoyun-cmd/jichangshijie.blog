import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://jichangu.wiki';
const SITEMAPS = [
  `${BASE}/sitemap-main.xml`,
  `${BASE}/sitemap-reviews.xml`,
  `${BASE}/sitemap-guides.xml`,
];
const RESEARCH_DIR = path.resolve(process.cwd(), 'research');
fs.mkdirSync(RESEARCH_DIR, { recursive: true });

function decodeEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html = '') {
  return decodeEntities(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));
}

function extractAttr(tag, attr) {
  const re = new RegExp(`${attr}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = tag.match(re);
  return m ? decodeEntities(m[1] ?? m[2] ?? '') : '';
}

function csvEscape(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function classifyPage(urlPath, title) {
  if (urlPath === '/' || urlPath === '') return { category: '首页', cluster: '核心推荐', intent: '商业调查/导航' };
  if (urlPath.includes('/reviews/') || urlPath.includes('/review/')) return { category: '机场测评', cluster: '竞品品牌测评（品牌排除）', intent: '商业调查' };
  if (urlPath.includes('client') || urlPath.includes('clash') || urlPath.includes('shadowrocket') || urlPath.includes('v2ray') || urlPath.includes('quantumult') || urlPath.includes('sing-box') || urlPath.includes('windows') || urlPath.includes('mac') || urlPath.includes('iphone') || urlPath.includes('ios') || urlPath.includes('android') || urlPath.includes('linux')) {
    return { category: '客户端专题', cluster: '客户端中心', intent: '信息/导航' };
  }
  if (urlPath.includes('ai') || urlPath.includes('chatgpt') || urlPath.includes('claude') || urlPath.includes('gemini') || urlPath.includes('cursor')) {
    return { category: 'AI场景', cluster: 'AI上网', intent: '商业调查/信息' };
  }
  if (urlPath.includes('stream') || urlPath.includes('netflix') || urlPath.includes('tiktok') || urlPath.includes('disney')) {
    return { category: '流媒体场景', cluster: '流媒体解锁', intent: '商业调查/信息' };
  }
  if (urlPath.includes('trouble') || urlPath.includes('fix') || urlPath.includes('error') || urlPath.includes('timeout') || /排查|超时|失败|无法|卡顿/.test(title)) {
    return { category: '故障排查', cluster: '故障排查', intent: '问题解决' };
  }
  if (urlPath.includes('risk') || urlPath.includes('scam') || urlPath.includes('runaway') || /跑路|风险|预警|避坑/.test(title)) {
    return { category: '风险预警', cluster: '风险与避坑', intent: '信息/警示' };
  }
  if (urlPath.includes('coupon') || urlPath.includes('promo') || /优惠码|折扣/.test(title)) {
    return { category: '优惠码专题', cluster: '价格与套餐', intent: '交易/商业' };
  }
  if (urlPath.includes('compare') || urlPath.includes('vs') || /对比|比较/.test(title)) {
    return { category: '机场对比', cluster: '核心推荐', intent: '商业对比' };
  }
  if (urlPath.includes('tool') || /工具|计算器/.test(title)) {
    return { category: '实用工具', cluster: '机场工具', intent: '工具交互' };
  }
  if (urlPath.includes('wiki') || urlPath.includes('glossary') || urlPath.includes('protocol') || /百科|协议|线路|IPLC|IEPL|BGP|倍率|原生IP|家宽/.test(title)) {
    return { category: '技术百科', cluster: '技术百科', intent: '信息知识' };
  }
  if (urlPath.includes('faq') || /常见问题|FAQ/.test(title)) {
    return { category: 'FAQ', cluster: '常见问答', intent: '信息问答' };
  }
  if (urlPath.includes('about') || urlPath.includes('methodology') || urlPath.includes('disclaimer') || urlPath.includes('changelog') || urlPath.includes('updates')) {
    return { category: '站点治理', cluster: '关于与测评方法', intent: '信任/透明' };
  }
  if (/推荐|排行|榜单|便宜|性价比|稳定|专线|月付|不限时|新手|老牌/.test(title)) {
    return { category: '场景推荐/榜单', cluster: '核心推荐与场景', intent: '商业调查' };
  }
  return { category: '教程与指南', cluster: '使用教程', intent: '信息指南' };
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; JichangShijieResearch/1.0)' },
    signal: AbortSignal.timeout(15000),
  });
  return { status: res.status, text: await res.text() };
}

function parseSitemapUrls(xml, sourceSitemap) {
  const entries = [];
  const urlRe = /<url>([\s\S]*?)<\/url>/gi;
  let m;
  while ((m = urlRe.exec(xml)) !== null) {
    const block = m[1];
    const loc = (block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1] || '').trim();
    const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)?.[1] || '').trim();
    if (loc) entries.push({ url: loc, lastmod, sourceSitemap });
  }
  return entries;
}

function extractPageData(url, html, status, lastmod, sourceSitemap) {
  const u = new URL(url);
  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]) || '');
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let description = '';
  let updatedMeta = lastmod;
  for (const tag of metaTags) {
    const name = extractAttr(tag, 'name').toLowerCase();
    const prop = extractAttr(tag, 'property').toLowerCase();
    const content = extractAttr(tag, 'content');
    if (name === 'description' && !description) description = content;
    if ((prop === 'og:updated_time' || prop === 'article:modified_time') && content) updatedMeta = content;
  }

  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => stripTags(m[1])).filter(Boolean);
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => stripTags(m[1])).filter(Boolean);
  const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => stripTags(m[1])).filter(Boolean);

  // JSON-LD types & FAQ questions
  const jsonLdTypes = new Set();
  const faqQuestions = [];
  const breadcrumbs = [];
  const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const b of ldBlocks) {
    try {
      const parsed = JSON.parse(b[1]);
      const items = Array.isArray(parsed) ? parsed : (parsed['@graph'] ? parsed['@graph'] : [parsed]);
      for (const item of items) {
        if (!item || typeof item !== 'object') continue;
        if (item['@type']) {
          const types = Array.isArray(item['@type']) ? item['@type'] : [item['@type']];
          types.forEach(t => jsonLdTypes.add(t));
        }
        if (item['@type'] === 'FAQPage' && Array.isArray(item.mainEntity)) {
          for (const q of item.mainEntity) {
            if (q?.name) faqQuestions.push(decodeEntities(q.name));
          }
        }
        if (item['@type'] === 'BreadcrumbList' && Array.isArray(item.itemListElement)) {
          for (const el of item.itemListElement) {
            if (el?.name) breadcrumbs.push(decodeEntities(el.name));
          }
        }
      }
    } catch {}
  }

  // Also grab <details><summary> FAQ questions
  const summaryMatches = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)].map(m => stripTags(m[1])).filter(Boolean);
  for (const s of summaryMatches) {
    if (!faqQuestions.includes(s)) faqQuestions.push(s);
  }

  // Image Alts
  const imgAlts = [...html.matchAll(/<img\b[^>]*>/gi)]
    .map(m => extractAttr(m[0], 'alt'))
    .filter(Boolean);

  // Nav links (only from <header> / <nav>)
  const navHtml = (html.match(/<header[\s\S]*?<\/header>/i)?.[0] || '') + (html.match(/<nav[\s\S]*?<\/nav>/i)?.[0] || '');
  const navLinks = [...navHtml.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map(m => ({ href: m[1], text: stripTags(m[2]) }))
    .filter(x => x.text && !x.href.startsWith('/go/'));

  // Internal link anchors
  const internalAnchors = [...html.matchAll(/<a\b[^>]*href=["'](\/[^"'#?]*\/?[^"'#?]*)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map(m => ({ href: m[1], text: stripTags(m[2]) }))
    .filter(x => x.text && !x.href.startsWith('/go/') && x.text.length <= 40);

  const cls = classifyPage(u.pathname, title || h1s[0] || '');

  return {
    url,
    pathname: u.pathname,
    status,
    sourceSitemap,
    title,
    description,
    h1: h1s[0] || '',
    h2Count: h2s.length,
    h2Sample: h2s.slice(0, 12).join(' | '),
    h3Count: h3s.length,
    h3Sample: h3s.slice(0, 10).join(' | '),
    category: cls.category,
    cluster: cls.cluster,
    intent: cls.intent,
    breadcrumbs: breadcrumbs.join(' > '),
    imgAltCount: imgAlts.length,
    imgAltSample: [...new Set(imgAlts)].slice(0, 8).join(' | '),
    internalAnchorCount: internalAnchors.length,
    internalAnchorSample: [...new Set(internalAnchors.map(a => a.text))].slice(0, 12).join(' | '),
    faqCount: faqQuestions.length,
    faqSample: faqQuestions.slice(0, 8).join(' | '),
    updatedAt: updatedMeta || '',
    schemaTypes: [...jsonLdTypes].join(' | '),
    navLinks,
    allH2: h2s,
    allFaqs: faqQuestions,
  };
}

async function main() {
  console.log('Fetching robots.txt & sitemaps...');
  const robotsRes = await fetchText(`${BASE}/robots.txt`);
  let allEntries = [];
  const sitemapStats = [];

  for (const sm of SITEMAPS) {
    try {
      const res = await fetchText(sm);
      const parsed = parseSitemapUrls(res.text, sm.split('/').pop());
      sitemapStats.push({ sitemap: sm, status: res.status, count: parsed.length });
      allEntries.push(...parsed);
    } catch (e) {
      sitemapStats.push({ sitemap: sm, status: 'ERROR', error: e.message, count: 0 });
    }
  }

  // Deduplicate URLs
  const seen = new Set();
  allEntries = allEntries.filter(e => {
    if (seen.has(e.url)) return false;
    seen.add(e.url);
    return true;
  });

  console.log(`Found ${allEntries.length} unique URLs across ${SITEMAPS.length} sitemaps.`);

  // Crawl with concurrency 6
  const results = [];
  const errors = [];
  const CONCURRENCY = 6;
  let idx = 0;

  async function worker() {
    while (idx < allEntries.length) {
      const cur = allEntries[idx++];
      try {
        const res = await fetchText(cur.url);
        if (res.status >= 400) {
          errors.push({ url: cur.url, status: res.status, reason: `HTTP ${res.status}` });
        }
        const data = extractPageData(cur.url, res.text, res.status, cur.lastmod, cur.sourceSitemap);
        results.push(data);
      } catch (e) {
        errors.push({ url: cur.url, status: 'FETCH_ERROR', reason: e.message });
        results.push({
          url: cur.url,
          pathname: new URL(cur.url).pathname,
          status: 'ERROR',
          sourceSitemap: cur.sourceSitemap,
          title: '',
          description: '',
          h1: '',
          h2Count: 0,
          h2Sample: '',
          h3Count: 0,
          h3Sample: '',
          category: '抓取失败',
          cluster: '未访问',
          intent: '未知',
          breadcrumbs: '',
          imgAltCount: 0,
          imgAltSample: '',
          internalAnchorCount: 0,
          internalAnchorSample: '',
          faqCount: 0,
          faqSample: '',
          updatedAt: cur.lastmod || '',
          schemaTypes: '',
          navLinks: [],
          allH2: [],
          allFaqs: [],
        });
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log(`Crawled ${results.length} pages, errors: ${errors.length}`);

  // 1. Write research/competitor-page-inventory.csv
  const pageHeader = [
    'url', 'pathname', 'http_status', 'source_sitemap', 'category', 'content_cluster', 'search_intent',
    'title', 'meta_description', 'h1', 'h2_count', 'h2_sample', 'h3_count', 'breadcrumbs',
    'img_alt_count', 'internal_anchor_count', 'faq_count', 'faq_sample', 'updated_at', 'schema_types'
  ];
  const pageRows = [pageHeader.join(',')];
  for (const r of results.sort((a, b) => a.pathname.localeCompare(b.pathname))) {
    pageRows.push([
      r.url, r.pathname, r.status, r.sourceSitemap, r.category, r.cluster, r.intent,
      r.title, r.description, r.h1, r.h2Count, r.h2Sample, r.h3Count, r.breadcrumbs,
      r.imgAltCount, r.internalAnchorCount, r.faqCount, r.faqSample, r.updatedAt, r.schemaTypes
    ].map(csvEscape).join(','));
  }
  fs.writeFileSync(path.join(RESEARCH_DIR, 'competitor-page-inventory.csv'), '\uFEFF' + pageRows.join('\n'), 'utf8');

  // 2. Extract competitor brands from reviews sitemap & homepage/review titles for brand-exclusion.json
  const excludedBrands = [];
  const brandSlugSet = new Set();
  for (const r of results) {
    if (r.sourceSitemap === 'sitemap-reviews.xml' || r.pathname.startsWith('/reviews/') || r.pathname.startsWith('/airport/')) {
      const slug = r.pathname.replace(/^\/(reviews|airport|airports)\//, '').replace(/\/$/, '');
      if (!slug || slug.includes('/')) continue;
      // Extract clean brand name from H1 or Title (before 测评/评测/怎么样/机场推荐/｜/|)
      const rawName = (r.h1 || r.title || slug)
        .replace(/｜.*$/, '')
        .replace(/\|.*$/, '')
        .replace(/(机场)?(深度)?(测评|评测|怎么样|推荐|实测|优惠码|官网).*$/, '')
        .replace(/202\d年?/, '')
        .trim();
      if (!brandSlugSet.has(slug)) {
        brandSlugSet.add(slug);
        excludedBrands.push({
          competitor_slug: slug,
          brand_name_detected: rawName || slug,
          source_url: r.url,
          exclusion_reason: '参考网站推荐或评测品牌，依据品牌隔离规则严禁导入本项目数据库、优惠码、排名或链接',
        });
      }
    }
  }

  const brandExclusionObj = {
    generated_at: new Date().toISOString().slice(0, 10),
    source_domain: 'jichangu.wiki',
    policy: '参考网站推荐的机场品牌全部禁止导入本项目（包括品牌名、Logo、官网链接、推广链接、优惠码、价格资料、排名、推荐理由与评价）。本项目仅使用用户提供的6个自有品牌档案及后续用户正式确认的新增品牌。',
    allowed_own_brands: ['光年梯', '极连云', '边缘节点', '快狸', '速界', '可信云'],
    excluded_count: excludedBrands.length,
    excluded_brands: excludedBrands.sort((a, b) => a.competitor_slug.localeCompare(b.competitor_slug)),
  };
  fs.writeFileSync(path.join(RESEARCH_DIR, 'brand-exclusion.json'), JSON.stringify(brandExclusionObj, null, 2), 'utf8');

  // 3. Extract competitor navigation map
  const home = results.find(r => r.pathname === '/');
  const uniqueNav = [];
  const navSeen = new Set();
  if (home) {
    for (const l of home.navLinks) {
      const key = `${l.href}|${l.text}`;
      if (!navSeen.has(key)) {
        navSeen.add(key);
        uniqueNav.push(l);
      }
    }
  }

  const categoryCounts = {};
  const schemaCounts = {};
  for (const r of results) {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
    for (const s of r.schemaTypes.split(' | ').filter(Boolean)) {
      schemaCounts[s] = (schemaCounts[s] || 0) + 1;
    }
  }

  const navMd = [
    '# 参考网站导航与信息架构研究（jichangu.wiki）',
    '',
    `> 抓取时间：${new Date().toISOString().slice(0, 10)}｜仅记录公开页面结构、导航分类与搜索需求，不复制正文、品牌与样式。`,
    '',
    '## 1. Sitemap 概览',
    '',
    ...sitemapStats.map(s => `- \`${s.sitemap}\`：状态 ${s.status}，收录 ${s.count} 个 URL`),
    `- 合计公开唯一 URL：${results.length} 个（抓取异常：${errors.length} 个）`,
    '',
    '## 2. 首页顶部导航结构',
    '',
    '| 锚文本 | 目标路径 |',
    '| --- | --- |',
    ...uniqueNav.map(n => `| ${n.text} | \`${n.href}\` |`),
    '',
    '## 3. 页面类型分布',
    '',
    '| 页面分类 | 数量 |',
    '| --- | --- |',
    ...Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`),
    '',
    '## 4. 无法访问或异常页面记录',
    '',
    errors.length === 0 ? '- 本次抓取全部公开 URL 均返回 200 OK，无不可访问记录。' : errors.map(e => `- ${e.url}（${e.status}：${e.reason}）`).join('\n'),
  ].join('\n');
  fs.writeFileSync(path.join(RESEARCH_DIR, 'competitor-navigation-map.md'), navMd, 'utf8');

  // 4. Write competitor-seo-analysis.md
  const seoMd = [
    '# 参考网站 SEO 与内容集群分析（jichangu.wiki）',
    '',
    `> 研究日期：${new Date().toISOString().slice(0, 10)}｜研究对象：jichangu.wiki（公开页面元数据、结构化数据、Sitemap 与信息架构）`,
    '',
    '## 1. 技术 SEO 观察',
    '',
    `- **Robots 策略**：开放主流搜索引擎（Google、Bing、百度等）与 AI 检索爬虫（GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot），屏蔽 \`/go/\` 跳转路径。`,
    `- **Sitemap 拆分**：采用 \`sitemap.xml\` 索引文件拆分 \`sitemap-main.xml\`、\`sitemap-reviews.xml\`、\`sitemap-guides.xml\`，便于分模块监测收录。`,
    `- **结构化数据分布**：${Object.entries(schemaCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} (${v}页)`).join('、')}`,
    `- **Canonical 与元信息**：单页独立 Title、Description、Canonical、Open Graph 及 \`og:updated_time\`，404 页明确 \`noindex, follow\`。`,
    '',
    '## 2. 搜索意图与内容集群拆解',
    '',
    '参考站通过「核心推荐 + 预算/线路/场景专题 + 客户端中心 + 协议百科 + 故障排查 + 风险预警 + 工具与方法论」构建完整搜索意图闭环：',
    '',
    '1. **商业调查层（P0–P1）**：机场推荐、梯子推荐、排行榜、便宜/性价比/稳定/专线/月付/不限时/家宽/老牌/新手。',
    '2. **垂直场景层（P2）**：AI上网（ChatGPT/Claude/Gemini/Cursor）、流媒体（Netflix/Disney+/TikTok）、多设备与办公。',
    '3. **客户端与教程层（P2）**：Clash Verge Rev / mihomo、Shadowrocket（小火箭）、v2rayN、Quantumult X、sing-box 及五端（Win/Mac/iOS/Android/Linux）指南。',
    '4. **知识百科与故障层（P3）**：SS/SSR/VMess/VLESS/Trojan/Hysteria2 协议、IPLC/IEPL/BGP/中转/直连线路、节点倍率、原生IP与住宅IP、节点超时与订阅更新失败排查、跑路预警与优惠码防坑。',
    '',
    '## 3. 本项目（jichangshijie.blog 机场世界）差异化策略',
    '',
    '- **品牌彻底隔离**：已提取并隔离参考站 ${excludedBrands.length} 个品牌至 `research/brand-exclusion.json`，本项目 100% 仅收录用户授权的 6 个自有品牌（光年梯、极连云、边缘节点、快狸、速界、可信云）并支持未来无限扩展。',
    '- **视觉范式差异化**：完全摒弃传统评测模板，打造「世界地图集 × 探索杂志 × 数字档案馆」视觉体系（国际蓝 #2546E8 + 荧光柠檬黄 #D9F45B + 地图纸白 #F5F1E8 + 碳墨黑 #202127 + 朱红 #FF6A50）。',
    '- **诚实透明的数据准则**：不编造测速、延迟、解锁率与跑路记录；明确区分「合作推广排序」与「客观折前单价/配额数据排序」；缺失字段统一标注「待核验」。',
    '- **互动体验升级**：提供可缩放/拖动/图层切换的世界线路地图、真实浏览器端工具中心（真实单价计算器、月度流量估算器、多套餐对比器、客户端选择助手、线路知识图谱、单位与倍率换算器）及 Pagefind 中文全文检索（Ctrl+K）。',
  ].join('\n');
  fs.writeFileSync(path.join(RESEARCH_DIR, 'competitor-seo-analysis.md'), seoMd, 'utf8');

  // Save raw crawl summary JSON for keyword extractor
  fs.writeFileSync(path.join(RESEARCH_DIR, '.raw-crawl-summary.json'), JSON.stringify(results, null, 2), 'utf8');
  console.log('Done writing research files.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
