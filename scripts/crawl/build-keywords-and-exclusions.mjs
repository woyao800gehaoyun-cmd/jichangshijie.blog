import fs from 'node:fs';
import path from 'node:path';

const RESEARCH_DIR = path.resolve(process.cwd(), 'research');
const raw = JSON.parse(fs.readFileSync(path.join(RESEARCH_DIR, '.raw-crawl-summary.json'), 'utf8'));

function csvEscape(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

// 1. Extract ALL competitor brands from sitemap-reviews.xml
const excludedBrands = [];
const excludedNamesSet = new Set();

for (const r of raw) {
  if (r.sourceSitemap === 'sitemap-reviews.xml') {
    const cleanPath = r.pathname.replace(/^\/|\/$/g, '');
    if (cleanPath === 'ceping' || !cleanPath) continue;
    const slug = cleanPath.split('/').pop();
    const rawTitle = (r.h1 || r.title || slug)
      .split(/[｜|：:]/)[0]
      .replace(/202\d年?/g, '')
      .replace(/(机场)?(深度)?(测评|评测|怎么样|推荐|实测|优惠码|官网|跑路|最新|地址|值得买吗|好用吗).*$/g, '')
      .trim();
    const brandName = rawTitle || slug;
    excludedBrands.push({
      competitor_slug: slug,
      brand_name_detected: brandName,
      source_url: r.url,
      exclusion_reason: '参考网站评测/收录品牌，依据品牌隔离规则严禁导入本项目数据库、优惠码、排名或链接',
    });
    if (brandName.length >= 2) excludedNamesSet.add(brandName);
    if (slug.length >= 2) excludedNamesSet.add(slug);
  }
}

const brandExclusionObj = {
  generated_at: '2026-12-17',
  source_domain: 'jichangu.wiki',
  policy: '参考网站推荐或评测的全部机场品牌严禁导入本项目（包括品牌名、Logo、官网链接、推广链接、优惠码、价格资料、排名、推荐理由与评价）。本项目仅使用用户提供的 6 个自有品牌档案及后续用户正式确认的新增品牌。',
  allowed_own_brands: ['光年梯', '极连云', '边缘节点', '快狸', '速界', '可信云'],
  excluded_count: excludedBrands.length,
  excluded_brands: excludedBrands.sort((a, b) => a.competitor_slug.localeCompare(b.competitor_slug)),
};
fs.writeFileSync(path.join(RESEARCH_DIR, 'brand-exclusion.json'), JSON.stringify(brandExclusionObj, null, 2), 'utf8');

// Update competitor-seo-analysis.md with exact count
const seoPath = path.join(RESEARCH_DIR, 'competitor-seo-analysis.md');
let seoMd = fs.readFileSync(seoPath, 'utf8');
seoMd = seoMd.replace('${excludedBrands.length}', String(excludedBrands.length));
fs.writeFileSync(seoPath, seoMd, 'utf8');

// 2. Define canonical target pages & keyword mapping matrix (55+ articles + core hub pages)
// Every keyword maps to ONE canonical target_page to avoid keyword cannibalization.
const SEED_KEYWORDS = [
  // P0: Home & Core
  ['机场推荐', '核心推荐', 'P0', '商业调查', '/', '首页', '2026–2027年机场推荐｜机场世界 jichangshijie.blog', '2026–2027年机场推荐'],
  ['2026机场推荐', '核心推荐', 'P0', '商业调查', '/', '首页', '2026–2027年机场推荐｜机场世界 jichangshijie.blog', '2026–2027年机场推荐'],
  ['2027机场推荐', '核心推荐', 'P0', '商业调查', '/', '首页', '2026–2027年机场推荐｜机场世界 jichangshijie.blog', '2026–2027年机场推荐'],
  ['2026–2027年机场推荐', '核心推荐', 'P0', '商业调查', '/guides/airport-recommendation-2026-2027/', '支柱文章', '2026–2027年机场推荐完整指南：按预算、计费周期与线路架构选型', '2026–2027年机场推荐完整指南'],
  ['梯子推荐', '核心推荐', 'P0', '商业调查', '/guides/tizi-recommendation-2026-2027/', '支柱文章', '2026–2027年梯子推荐完整指南：节点稳定性、协议与客户端全解析', '2026–2027年梯子推荐完整指南'],
  ['2026梯子推荐', '核心推荐', 'P0', '商业调查', '/guides/tizi-recommendation-2026-2027/', '支柱文章', '2026–2027年梯子推荐完整指南：节点稳定性、协议与客户端全解析', '2026–2027年梯子推荐完整指南'],
  ['2027梯子推荐', '核心推荐', 'P0', '商业调查', '/guides/tizi-recommendation-2026-2027/', '支柱文章', '2026–2027年梯子推荐完整指南：节点稳定性、协议与客户端全解析', '2026–2027年梯子推荐完整指南'],
  ['好用的机场推荐', '核心推荐', 'P0', '商业调查', '/guides/airport-recommendation-2026-2027/', '支柱文章', '2026–2027年机场推荐完整指南：按预算、计费周期与线路架构选型', '2026–2027年机场推荐完整指南'],
  ['靠谱机场推荐', '核心推荐', 'P0', '商业调查', '/guides/airport-recommendation-2026-2027/', '支柱文章', '2026–2027年机场推荐完整指南：按预算、计费周期与线路架构选型', '2026–2027年机场推荐完整指南'],
  ['机场推荐清单', '核心推荐', 'P0', '商业调查', '/recommend/', '专题导航页', '2026–2027年机场推荐清单与场景索引｜机场世界', '机场推荐清单'],

  // P1: Ranking, Brands, Compare, Selection, Budget, Stable, Dedicated
  ['机场排行榜', '核心推荐', 'P1', '商业对比', '/ranking/', '排行榜中心', '2026–2027年机场排行榜：合作推广序列与客观单价榜单｜机场世界', '2026–2027年机场排行榜'],
  ['机场排名', '核心推荐', 'P1', '商业对比', '/ranking/', '排行榜中心', '2026–2027年机场排行榜：合作推广序列与客观单价榜单｜机场世界', '2026–2027年机场排行榜'],
  ['机场天梯榜', '核心推荐', 'P1', '商业对比', '/guides/airport-ranking-2027/', '支柱文章', '2027年机场排行榜：公开透明的评分维度与套餐单价拆解', '2027年机场排行榜'],
  ['机场大全', '核心推荐', 'P1', '导航/目录', '/brands/', '品牌目录页', '机场品牌档案库：已核验自有品牌套餐、优惠码与核验状态｜机场世界', '机场品牌档案库'],
  ['机场品牌库', '核心推荐', 'P1', '导航/目录', '/guides/airport-brand-directory/', '支柱文章', '机场品牌大全：已收录品牌档案、计费结构与核验说明', '机场品牌大全'],
  ['机场测评', '核心推荐', 'P1', '商业调查', '/guides/airport-deep-reviews/', '支柱文章', '机场深度评测方法与已收录品牌逐项拆解（2026–2027）', '机场深度评测'],
  ['机场对比', '核心推荐', 'P1', '商业对比', '/guides/airport-comparison-guide/', '支柱文章', '机场对比指南：6大维度横向比较月付、年付、不限时与每GB单价', '机场对比指南'],
  ['机场选购指南', '核心推荐', 'P1', '信息/商业', '/guides/airport-buying-guide/', '支柱文章', '机场选购指南：从预算、流量估算到避坑核验的完整决策流', '机场选购指南'],
  ['机场如何选择', '核心推荐', 'P1', '信息/商业', '/guides/airport-buying-guide/', '支柱文章', '机场选购指南：从预算、流量估算到避坑核验的完整决策流', '机场选购指南'],

  // B. Price & Packages
  ['便宜机场推荐', '价格与套餐', 'P1', '商业调查', '/guides/cheap-airports/', '场景专题', '便宜机场推荐（2026–2027）：低门槛月付、百元内年付与低单价拆解', '便宜机场推荐'],
  ['低价机场', '价格与套餐', 'P1', '商业调查', '/guides/cheap-airports/', '场景专题', '便宜机场推荐（2026–2027）：低门槛月付、百元内年付与低单价拆解', '便宜机场推荐'],
  ['性价比机场推荐', '价格与套餐', 'P1', '商业调查', '/guides/cost-effective-airports/', '场景专题', '性价比机场推荐：按每GB真实单价与配额梯度横向对比', '性价比机场推荐'],
  ['月付机场推荐', '价格与套餐', 'P1', '商业调查', '/guides/monthly-airports/', '场景专题', '月付机场推荐：低试错成本的按月续费方案与单价榜单', '月付机场推荐'],
  ['年付机场推荐', '价格与套餐', 'P2', '商业调查', '/guides/annual-airports/', '场景专题', '年付机场推荐：百元内年付小包对比与年付风险控制指南', '年付机场推荐'],
  ['不限时机场推荐', '价格与套餐', 'P1', '商业调查', '/guides/onetime-airports/', '场景专题', '不限时机场推荐：按量一次性流量包对比与低频备用选型', '不限时机场推荐'],
  ['按量付费机场', '价格与套餐', 'P2', '商业调查', '/guides/onetime-airports/', '场景专题', '不限时机场推荐：按量一次性流量包对比与低频备用选型', '不限时机场推荐'],
  ['机场永久套餐', '价格与套餐', 'P2', '商业调查', '/guides/onetime-airports/', '场景专题', '不限时机场推荐：按量一次性流量包对比与低频备用选型', '不限时机场推荐'],
  ['大流量机场', '价格与套餐', 'P2', '商业调查', '/guides/high-traffic-airports/', '场景专题', '大流量机场推荐：500G、1T与1.2T高配月付套餐单价横评', '大流量机场推荐'],
  ['小流量机场', '价格与套餐', 'P2', '商业调查', '/guides/student-airports/', '场景专题', '学生党与轻度用户机场推荐：15–18元档及百元内年付解析', '学生党机场推荐'],
  ['学生党机场推荐', '价格与套餐', 'P2', '商业调查', '/guides/student-airports/', '场景专题', '学生党与轻度用户机场推荐：15–18元档及百元内年付解析', '学生党机场推荐'],
  ['机场每GB单价', '价格与套餐', 'P2', '工具/比较', '/packages/', '套餐数据库', '机场套餐数据库与每GB真实单价研究｜机场世界', '机场套餐研究数据库'],
  ['机场套餐比较', '价格与套餐', 'P2', '工具/比较', '/packages/', '套餐数据库', '机场套餐数据库与每GB真实单价研究｜机场世界', '机场套餐研究数据库'],
  ['机场流量怎么算', '价格与套餐', 'P2', '工具/信息', '/tools/', '实用工具中心', '机场实用工具中心：真实单价计算器、月度流量估算与套餐对比｜机场世界', '机场世界实用工具中心'],
  ['机场倍率怎么算', '价格与套餐', 'P2', '技术百科', '/guides/multiplier-calculation-guide/', '协议与线路', '机场倍率计算指南：0.5x、1x、2x与高倍率节点对真实成本的影响', '机场倍率计算指南'],
  ['机场优惠码', '价格与套餐', 'P2', '交易/商业', '/guides/airport-promo-code-guide/', '风险与教程', '机场优惠码使用指南：已核验自有品牌折扣码与防坑核对清单', '机场优惠码使用指南'],
  ['机场折扣码', '价格与套餐', 'P2', '交易/商业', '/guides/airport-promo-code-guide/', '风险与教程', '机场优惠码使用指南：已核验自有品牌折扣码与防坑核对清单', '机场优惠码使用指南'],
  ['机场免费试用', '价格与套餐', 'P2', '信息/避坑', '/guides/free-airport-risk-guide/', '风险与教程', '免费机场风险指南：免费节点、一元试用与隐私安全边界解析', '免费机场风险指南'],
  ['一元机场试用', '价格与套餐', 'P2', '信息/避坑', '/guides/free-airport-risk-guide/', '风险与教程', '免费机场风险指南：免费节点、一元试用与隐私安全边界解析', '免费机场风险指南'],

  // C. Stability & Routes
  ['稳定机场推荐', '稳定与线路', 'P1', '商业调查', '/guides/stable-airports/', '场景专题', '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期', '稳定机场推荐'],
  ['高速机场推荐', '稳定与线路', 'P1', '商业调查', '/guides/stable-airports/', '场景专题', '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期', '稳定机场推荐'],
  ['晚高峰稳定机场', '稳定与线路', 'P2', '商业调查', '/guides/stable-airports/', '场景专题', '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期', '稳定机场推荐'],
  ['低延迟机场', '稳定与线路', 'P2', '商业调查', '/guides/dedicated-line-airports/', '场景专题', '专线机场推荐：IPLC与IEPL内网专线原理、成本与适用场景', '专线机场推荐'],
  ['专线机场推荐', '稳定与线路', 'P1', '商业调查', '/guides/dedicated-line-airports/', '场景专题', '专线机场推荐：IPLC与IEPL内网专线原理、成本与适用场景', '专线机场推荐'],
  ['IPLC机场', '稳定与线路', 'P2', '商业/百科', '/guides/iepl-vs-iplc/', '协议与线路', 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比', 'IEPL与IPLC区别'],
  ['IEPL机场', '稳定与线路', 'P2', '商业/百科', '/guides/iepl-vs-iplc/', '协议与线路', 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比', 'IEPL与IPLC区别'],
  ['IPLC和IEPL区别', '稳定与线路', 'P2', '技术百科', '/guides/iepl-vs-iplc/', '协议与线路', 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比', 'IEPL与IPLC区别'],
  ['BGP机场', '稳定与线路', 'P2', '商业/百科', '/guides/bgp-airport-guide/', '协议与线路', 'BGP机场指南：多线BGP入口调度机制与三网优化原理', 'BGP机场指南'],
  ['BGP线路是什么', '稳定与线路', 'P2', '技术百科', '/guides/bgp-airport-guide/', '协议与线路', 'BGP机场指南：多线BGP入口调度机制与三网优化原理', 'BGP机场指南'],
  ['三网优化机场', '稳定与线路', 'P2', '技术百科', '/guides/bgp-airport-guide/', '协议与线路', 'BGP机场指南：多线BGP入口调度机制与三网优化原理', 'BGP机场指南'],
  ['中转机场', '稳定与线路', 'P2', '商业/百科', '/guides/relay-airport-guide/', '协议与线路', '中转机场指南：国内入口中继原理、优势与直连线路对比', '中转机场指南'],
  ['直连机场', '稳定与线路', 'P2', '商业/百科', '/guides/direct-airport-guide/', '协议与线路', '直连机场指南：公网直连架构、晚高峰波动成因与适用人群', '直连机场指南'],
  ['机场线路区别', '稳定与线路', 'P2', '技术百科', '/routes/', '线路探索页', '世界线路地图与机场线路图鉴：IPLC、IEPL、BGP、中转与直连｜机场世界', '世界线路地图与线路图鉴'],
  ['中转和直连哪个好', '稳定与线路', 'P2', '技术百科', '/guides/relay-airport-guide/', '协议与线路', '中转机场指南：国内入口中继原理、优势与直连线路对比', '中转机场指南'],

  // D. Use cases (AI, Streaming, Beginner, Veteran, Residential/Native IP)
  ['AI机场推荐', '使用场景', 'P2', '商业调查', '/guides/ai-airports/', '场景专题', 'AI机场推荐（2026–2027）：面向ChatGPT、Claude、Gemini与AI编程的选型', 'AI机场推荐'],
  ['ChatGPT机场推荐', '使用场景', 'P2', '商业/指南', '/guides/chatgpt-airport-guide/', 'AI与流媒体', 'ChatGPT机场选择指南：地区限制、风控IP规避与分流规则', 'ChatGPT机场选择指南'],
  ['Claude机场推荐', '使用场景', 'P2', '商业/指南', '/guides/claude-network-guide/', 'AI与流媒体', 'Claude网络问题指南：账号风控成因、节点固定与纯净出口策略', 'Claude网络问题指南'],
  ['Gemini机场推荐', '使用场景', 'P2', '商业/指南', '/guides/gemini-network-guide/', 'AI与流媒体', 'Gemini网络问题指南：支持地区、IPv6泄漏排查与分流设置', 'Gemini网络问题指南'],
  ['Cursor机场推荐', '使用场景', 'P2', '指南/配置', '/guides/ai-coding-network-config/', 'AI与流媒体', 'AI编程工具网络配置：Cursor、GitHub Copilot与Codex代理实践', 'AI编程工具网络配置'],
  ['GitHub Copilot机场', '使用场景', 'P2', '指南/配置', '/guides/ai-coding-network-config/', 'AI与流媒体', 'AI编程工具网络配置：Cursor、GitHub Copilot与Codex代理实践', 'AI编程工具网络配置'],
  ['Codex网络配置', '使用场景', 'P2', '指南/配置', '/guides/ai-coding-network-config/', 'AI与流媒体', 'AI编程工具网络配置：Cursor、GitHub Copilot与Codex代理实践', 'AI编程工具网络配置'],
  ['Perplexity使用', '使用场景', 'P2', '指南/配置', '/guides/ai-airports/', '场景专题', 'AI机场推荐（2026–2027）：面向ChatGPT、Claude、Gemini与AI编程的选型', 'AI机场推荐'],
  ['流媒体机场推荐', '使用场景', 'P2', '商业调查', '/guides/streaming-airports/', '场景专题', '流媒体机场推荐：Netflix、Disney+、YouTube与跨区解锁机制', '流媒体机场推荐'],
  ['Netflix机场推荐', '使用场景', 'P2', '商业/指南', '/guides/netflix-disney-node-guide/', 'AI与流媒体', 'Netflix与Disney+节点选择：原生IP、DNS解锁与非自制剧识别', 'Netflix与Disney+节点选择'],
  ['Disney+机场推荐', '使用场景', 'P2', '商业/指南', '/guides/netflix-disney-node-guide/', 'AI与流媒体', 'Netflix与Disney+节点选择：原生IP、DNS解锁与非自制剧识别', 'Netflix与Disney+节点选择'],
  ['YouTube机场推荐', '使用场景', 'P2', '商业/指南', '/guides/streaming-airports/', '场景专题', '流媒体机场推荐：Netflix、Disney+、YouTube与跨区解锁机制', '流媒体机场推荐'],
  ['TikTok机场推荐', '使用场景', 'P2', '商业/指南', '/guides/tiktok-network-guide/', 'AI与流媒体', 'TikTok网络环境指南：节点地区、DNS防泄漏与多设备隔离要点', 'TikTok网络环境指南'],
  ['新手机场推荐', '使用场景', 'P2', '商业调查', '/guides/beginner-airports/', '场景专题', '新手机场推荐：零基础从选套餐、装客户端到导入订阅全流程', '新手机场推荐'],
  ['办公机场推荐', '使用场景', 'P2', '商业调查', '/guides/stable-airports/', '场景专题', '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期', '稳定机场推荐'],
  ['备用机场推荐', '使用场景', 'P2', '商业调查', '/guides/onetime-airports/', '场景专题', '不限时机场推荐：按量一次性流量包对比与低频备用选型', '不限时机场推荐'],
  ['多设备机场', '使用场景', 'P2', '商业调查', '/guides/high-traffic-airports/', '场景专题', '大流量机场推荐：500G、1T与1.2T高配月付套餐单价横评', '大流量机场推荐'],
  ['家宽机场推荐', '使用场景', 'P2', '商业/百科', '/guides/residential-ip-airports/', '场景专题', '家宽机场推荐：住宅IP特征、适用场景与核验注意事项', '家宽机场推荐'],
  ['住宅IP机场', '使用场景', 'P2', '商业/百科', '/guides/residential-ip-airports/', '场景专题', '家宽机场推荐：住宅IP特征、适用场景与核验注意事项', '家宽机场推荐'],
  ['原生IP机场', '使用场景', 'P2', '商业/百科', '/guides/native-ip-airports/', '场景专题', '原生IP机场推荐：原生IP与广播IP差异及实际验证思路', '原生IP机场推荐'],
  ['老牌机场推荐', '使用场景', 'P2', '商业调查', '/guides/veteran-airports/', '场景专题', '老牌机场推荐：如何辨别长期稳定运营特征与避免年付陷阱', '老牌机场推荐'],

  // E. Clients
  ['Clash机场推荐', '客户端专题', 'P2', '导航/商业', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['Clash订阅', '客户端专题', 'P2', '教程/信息', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['Clash Verge机场', '客户端专题', 'P2', '教程/信息', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['Clash Verge Rev机场', '客户端专题', 'P2', '教程/信息', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['Clash Meta机场', '客户端专题', 'P2', '教程/信息', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['mihomo机场', '客户端专题', 'P2', '教程/信息', '/guides/clash-airports/', '客户端专题', 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南', 'Clash机场推荐'],
  ['Clash for Windows机场', '客户端专题', 'P2', '教程/信息', '/guides/windows-airport-clients/', '客户端专题', 'Windows机场客户端指南：Clash Verge Rev、v2rayN与FlClash对比', 'Windows机场客户端'],
  ['小火箭机场推荐', '客户端专题', 'P2', '导航/商业', '/guides/shadowrocket-airports/', '客户端专题', '小火箭（Shadowrocket）机场推荐与iOS订阅导入配置教程', '小火箭机场推荐'],
  ['Shadowrocket机场', '客户端专题', 'P2', '导航/商业', '/guides/shadowrocket-airports/', '客户端专题', '小火箭（Shadowrocket）机场推荐与iOS订阅导入配置教程', '小火箭机场推荐'],
  ['Quantumult X机场', '客户端专题', 'P2', '教程/商业', '/guides/quantumult-x-airports/', '客户端专题', 'Quantumult X机场推荐：分流策略组、重写规则与订阅配置', 'Quantumult X机场推荐'],
  ['Stash机场', '客户端专题', 'P2', '教程/信息', '/guides/ios-airport-clients/', '客户端专题', 'iOS机场客户端大全：Shadowrocket、Stash与Quantumult X对比', 'iOS机场客户端'],
  ['sing-box机场', '客户端专题', 'P2', '教程/商业', '/guides/sing-box-airports/', '客户端专题', 'sing-box机场推荐：新一代通用代理内核、规则集与客户端生态', 'sing-box机场推荐'],
  ['v2rayN机场', '客户端专题', 'P2', '教程/商业', '/guides/v2rayn-airports/', '客户端专题', 'v2rayN机场推荐：Windows多内核切换、订阅更新与路由配置', 'v2rayN机场推荐'],
  ['v2rayNG机场', '客户端专题', 'P2', '教程/信息', '/guides/android-airport-clients/', '客户端专题', 'Android机场客户端指南：Clash Meta、v2rayNG与FlClash实操', 'Android机场客户端'],
  ['FlClash机场', '客户端专题', 'P2', '教程/信息', '/clients/', '客户端中心', '机场客户端中心：Windows、Mac、iOS、Android与Linux全平台图鉴｜机场世界', '机场客户端中心'],
  ['Hiddify机场', '客户端专题', 'P2', '教程/信息', '/clients/', '客户端中心', '机场客户端中心：Windows、Mac、iOS、Android与Linux全平台图鉴｜机场世界', '机场客户端中心'],
  ['Windows机场客户端', '客户端专题', 'P2', '导航/教程', '/guides/windows-airport-clients/', '客户端专题', 'Windows机场客户端指南：Clash Verge Rev、v2rayN与FlClash对比', 'Windows机场客户端'],
  ['Mac机场客户端', '客户端专题', 'P2', '导航/教程', '/guides/mac-airport-clients/', '客户端专题', 'Mac机场客户端指南：Clash Verge Rev、Stash与mihomo配置', 'Mac机场客户端'],
  ['Android机场客户端', '客户端专题', 'P2', '导航/教程', '/guides/android-airport-clients/', '客户端专题', 'Android机场客户端指南：Clash Meta、v2rayNG与FlClash实操', 'Android机场客户端'],
  ['iPhone机场客户端', '客户端专题', 'P2', '导航/教程', '/guides/ios-airport-clients/', '客户端专题', 'iOS机场客户端大全：Shadowrocket、Stash与Quantumult X对比', 'iOS机场客户端'],
  ['Linux机场客户端', '客户端专题', 'P2', '导航/教程', '/guides/linux-airport-clients/', '客户端专题', 'Linux机场客户端指南：mihomo、sing-box与命令行代理配置', 'Linux机场客户端'],
  ['机场客户端下载', '客户端专题', 'P2', '导航/下载', '/clients/', '客户端中心', '机场客户端中心：Windows、Mac、iOS、Android与Linux全平台图鉴｜机场世界', '机场客户端中心'],

  // F. Protocols & Encyclopedia
  ['机场是什么', '技术百科', 'P3', '信息知识', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['机场订阅是什么', '技术百科', 'P3', '信息知识', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['节点是什么', '技术百科', 'P3', '信息知识', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['订阅链接怎么用', '技术百科', 'P3', '教程/知识', '/guides/beginner-airports/', '场景专题', '新手机场推荐：零基础从选套餐、装客户端到导入订阅全流程', '新手机场推荐'],
  ['SS机场', '技术百科', 'P3', '技术百科', '/guides/ss-vs-ssr/', '协议与线路', 'SS和SSR区别详解：Shadowsocks加密演进与现代协议替代方案', 'SS和SSR区别'],
  ['SSR机场', '技术百科', 'P3', '技术百科', '/guides/ss-vs-ssr/', '协议与线路', 'SS和SSR区别详解：Shadowsocks加密演进与现代协议替代方案', 'SS和SSR区别'],
  ['Shadowsocks', '技术百科', 'P3', '技术百科', '/guides/ss-vs-ssr/', '协议与线路', 'SS和SSR区别详解：Shadowsocks加密演进与现代协议替代方案', 'SS和SSR区别'],
  ['V2Ray机场', '技术百科', 'P3', '技术百科', '/guides/v2ray-vs-trojan/', '协议与线路', 'V2Ray与Trojan区别：传输伪装、TLS特征与延迟开销对比', 'V2Ray与Trojan区别'],
  ['VMess机场', '技术百科', 'P3', '技术百科', '/guides/v2ray-vs-trojan/', '协议与线路', 'V2Ray与Trojan区别：传输伪装、TLS特征与延迟开销对比', 'V2Ray与Trojan区别'],
  ['Trojan机场', '技术百科', 'P3', '技术百科', '/guides/v2ray-vs-trojan/', '协议与线路', 'V2Ray与Trojan区别：传输伪装、TLS特征与延迟开销对比', 'V2Ray与Trojan区别'],
  ['VLESS机场', '技术百科', 'P3', '技术百科', '/guides/vless-protocol-guide/', '协议与线路', 'VLESS协议指南：轻量无加密头、XTLS-Vision与Reality原理', 'VLESS协议指南'],
  ['Hysteria2', '技术百科', 'P3', '技术百科', '/guides/hysteria2-protocol-guide/', '协议与线路', 'Hysteria2协议指南：基于QUIC拥塞控制的高丢包环境优化解析', 'Hysteria2协议指南'],
  ['sing-box协议', '技术百科', 'P3', '技术百科', '/protocols/', '协议中心', '网络代理协议图鉴：Shadowsocks、VMess、VLESS、Trojan与Hysteria2｜机场世界', '网络代理协议图鉴'],
  ['机场倍率', '技术百科', 'P3', '技术百科', '/guides/multiplier-calculation-guide/', '协议与线路', '机场倍率计算指南：0.5x、1x、2x与高倍率节点对真实成本的影响', '机场倍率计算指南'],
  ['节点倍率', '技术百科', 'P3', '技术百科', '/guides/multiplier-calculation-guide/', '协议与线路', '机场倍率计算指南：0.5x、1x、2x与高倍率节点对真实成本的影响', '机场倍率计算指南'],
  ['原生IP', '技术百科', 'P3', '技术百科', '/guides/native-ip-vs-residential-ip/', '协议与线路', '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制', '原生IP与住宅IP区别'],
  ['家宽IP', '技术百科', 'P3', '技术百科', '/guides/native-ip-vs-residential-ip/', '协议与线路', '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制', '原生IP与住宅IP区别'],
  ['住宅IP', '技术百科', 'P3', '技术百科', '/guides/native-ip-vs-residential-ip/', '协议与线路', '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制', '原生IP与住宅IP区别'],
  ['机房IP', '技术百科', 'P3', '技术百科', '/guides/native-ip-vs-residential-ip/', '协议与线路', '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制', '原生IP与住宅IP区别'],
  ['数据中心IP', '技术百科', 'P3', '技术百科', '/guides/native-ip-vs-residential-ip/', '协议与线路', '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制', '原生IP与住宅IP区别'],
  ['IPLC', '技术百科', 'P3', '技术百科', '/guides/iepl-vs-iplc/', '协议与线路', 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比', 'IEPL与IPLC区别'],
  ['IEPL', '技术百科', 'P3', '技术百科', '/guides/iepl-vs-iplc/', '协议与线路', 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比', 'IEPL与IPLC区别'],
  ['BGP', '技术百科', 'P3', '技术百科', '/guides/bgp-airport-guide/', '协议与线路', 'BGP机场指南：多线BGP入口调度机制与三网优化原理', 'BGP机场指南'],
  ['中转', '技术百科', 'P3', '技术百科', '/guides/relay-airport-guide/', '协议与线路', '中转机场指南：国内入口中继原理、优势与直连线路对比', '中转机场指南'],
  ['直连', '技术百科', 'P3', '技术百科', '/guides/direct-airport-guide/', '协议与线路', '直连机场指南：公网直连架构、晚高峰波动成因与适用人群', '直连机场指南'],
  ['DNS', '技术百科', 'P3', '技术百科', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['TUN模式', '技术百科', 'P3', '技术百科', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['系统代理', '技术百科', 'P3', '技术百科', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['规则模式', '技术百科', 'P3', '技术百科', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['全局模式', '技术百科', 'P3', '技术百科', '/encyclopedia/', '知识百科页', '机场世界技术百科：协议、线路、IP属性与代理核心概念图鉴｜机场世界', '机场世界技术百科'],
  ['订阅转换', '技术百科', 'P3', '安全与教程', '/guides/subscription-converter-security/', '风险与教程', '机场订阅转换安全指南：公共后端隐私风险与自建Subconverter方案', '机场订阅转换安全指南'],

  // G. Risk & Pitfalls
  ['机场跑路预警', '风险与避坑', 'P3', '信息/警示', '/risk-watch/', '风险观察站', '机场风险观察站：核验状态、异常事件档案与跑路识别标准｜机场世界', '机场风险观察站'],
  ['机场跑路怎么办', '风险与避坑', 'P3', '信息/警示', '/guides/airport-runaway-risk/', '风险与教程', '机场跑路风险识别指南：早期异常信号、资金分散与止损策略', '机场跑路风险识别'],
  ['机场官网打不开', '风险与避坑', 'P3', '问题解决', '/guides/airport-runaway-risk/', '风险与教程', '机场跑路风险识别指南：早期异常信号、资金分散与止损策略', '机场跑路风险识别'],
  ['机场更换域名', '风险与避坑', 'P3', '信息/警示', '/guides/airport-runaway-risk/', '风险与教程', '机场跑路风险识别指南：早期异常信号、资金分散与止损策略', '机场跑路风险识别'],
  ['机场客服失联', '风险与避坑', 'P3', '信息/警示', '/guides/airport-runaway-risk/', '风险与教程', '机场跑路风险识别指南：早期异常信号、资金分散与止损策略', '机场跑路风险识别'],
  ['机场退款政策', '风险与避坑', 'P3', '信息/避坑', '/guides/airport-buying-guide/', '支柱文章', '机场选购指南：从预算、流量估算到避坑核验的完整决策流', '机场选购指南'],
  ['机场免费节点安全吗', '风险与避坑', 'P3', '信息/避坑', '/guides/free-airport-risk-guide/', '风险与教程', '免费机场风险指南：免费节点、一元试用与隐私安全边界解析', '免费机场风险指南'],
  ['免费机场靠谱吗', '风险与避坑', 'P3', '信息/避坑', '/guides/free-airport-risk-guide/', '风险与教程', '免费机场风险指南：免费节点、一元试用与隐私安全边界解析', '免费机场风险指南'],
  ['机场优惠码失效', '风险与避坑', 'P3', '问题解决', '/guides/airport-promo-code-guide/', '风险与教程', '机场优惠码使用指南：已核验自有品牌折扣码与防坑核对清单', '机场优惠码使用指南'],
  ['机场订阅泄露', '风险与避坑', 'P3', '安全与教程', '/guides/subscription-link-security/', '风险与教程', '机场订阅链接安全指南：令牌泄露识别、重置订阅与防盗刷方案', '机场订阅链接安全指南'],
  ['机场订阅链接安全', '风险与避坑', 'P3', '安全与教程', '/guides/subscription-link-security/', '风险与教程', '机场订阅链接安全指南：令牌泄露识别、重置订阅与防盗刷方案', '机场订阅链接安全指南'],
  ['机场订阅转换安全吗', '风险与避坑', 'P3', '安全与教程', '/guides/subscription-converter-security/', '风险与教程', '机场订阅转换安全指南：公共后端隐私风险与自建Subconverter方案', '机场订阅转换安全指南'],
  ['便宜机场的常见陷阱', '风险与避坑', 'P3', '信息/避坑', '/guides/cheap-airports/', '场景专题', '便宜机场推荐（2026–2027）：低门槛月付、百元内年付与低单价拆解', '便宜机场推荐'],
  ['年付机场风险', '风险与避坑', 'P3', '信息/避坑', '/guides/annual-airports/', '场景专题', '年付机场推荐：百元内年付小包对比与年付风险控制指南', '年付机场推荐'],

  // H. Troubleshooting
  ['机场连接失败', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['机场节点超时', '故障排查', 'P3', '问题解决', '/guides/node-timeout-troubleshooting/', '风险与教程', '机场节点超时排查手册：本地时间、DNS、客户端内核与网络分层排错', '机场节点超时排查'],
  ['机场节点全部超时', '故障排查', 'P3', '问题解决', '/guides/node-timeout-troubleshooting/', '风险与教程', '机场节点超时排查手册：本地时间、DNS、客户端内核与网络分层排错', '机场节点超时排查'],
  ['机场订阅更新失败', '故障排查', 'P3', '问题解决', '/guides/subscription-update-failed/', '风险与教程', '机场订阅更新失败排查：UA标识、证书校验、代理环路与格式修复', '机场订阅更新失败排查'],
  ['机场连接成功但打不开网页', '故障排查', 'P3', '问题解决', '/guides/node-timeout-troubleshooting/', '风险与教程', '机场节点超时排查手册：本地时间、DNS、客户端内核与网络分层排错', '机场节点超时排查'],
  ['机场速度慢', '故障排查', 'P3', '问题解决', '/guides/node-timeout-troubleshooting/', '风险与教程', '机场节点超时排查手册：本地时间、DNS、客户端内核与网络分层排错', '机场节点超时排查'],
  ['机场晚高峰卡顿', '故障排查', 'P3', '问题解决', '/guides/stable-airports/', '场景专题', '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期', '稳定机场推荐'],
  ['机场DNS问题', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['机场IP地区不正确', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['ChatGPT地区不支持', '故障排查', 'P3', '问题解决', '/guides/chatgpt-airport-guide/', 'AI与流媒体', 'ChatGPT机场选择指南：地区限制、风控IP规避与分流规则', 'ChatGPT机场选择指南'],
  ['Claude地区不支持', '故障排查', 'P3', '问题解决', '/guides/claude-network-guide/', 'AI与流媒体', 'Claude网络问题指南：账号风控成因、节点固定与纯净出口策略', 'Claude网络问题指南'],
  ['Gemini地区不支持', '故障排查', 'P3', '问题解决', '/guides/gemini-network-guide/', 'AI与流媒体', 'Gemini网络问题指南：支持地区、IPv6泄漏排查与分流设置', 'Gemini网络问题指南'],
  ['Cloudflare验证循环', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['国内网站打开慢', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['手机代理连接失败', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['电脑代理无法连接', '故障排查', 'P3', '问题解决', '/troubleshooting/', '故障排查中心', '机场故障排查中心：节点超时、订阅失败、DNS与地区限制排错手册｜机场世界', '机场故障排查中心'],
  ['Clash订阅导入失败', '故障排查', 'P3', '问题解决', '/guides/subscription-update-failed/', '风险与教程', '机场订阅更新失败排查：UA标识、证书校验、代理环路与格式修复', '机场订阅更新失败排查'],
  ['Shadowrocket订阅失败', '故障排查', 'P3', '问题解决', '/guides/subscription-update-failed/', '风险与教程', '机场订阅更新失败排查：UA标识、证书校验、代理环路与格式修复', '机场订阅更新失败排查'],
  ['v2rayN连接失败', '故障排查', 'P3', '问题解决', '/guides/v2rayn-airports/', '客户端专题', 'v2rayN机场推荐：Windows多内核切换、订阅更新与路由配置', 'v2rayN机场推荐'],
];

// 3. Extract additional non-brand keywords from competitor crawled pages
function containsExcludedBrand(text) {
  for (const name of excludedNamesSet) {
    if (name.length >= 2 && text.includes(name)) return true;
  }
  return false;
}

const competitorKeywords = [];
const kwDedup = new Set();

// First add all seed keywords
for (const row of SEED_KEYWORDS) {
  const kw = row[0];
  kwDedup.add(kw.toLowerCase());
  competitorKeywords.push({
    keyword: kw,
    source_page: '核心词库+参考站需求验证',
    search_intent: row[3],
    keyword_cluster: row[1],
    priority: row[2],
    target_page: row[4],
    page_type: row[5],
    title_candidate: row[6],
    h1_candidate: row[7],
    content_status: '已规划建站交付',
    internal_links: '/recommend/ | /ranking/ | /brands/ | /tools/',
  });
}

// Extract additional topic keywords from non-review competitor pages (main + guides)
for (const r of raw) {
  if (r.sourceSitemap === 'sitemap-reviews.xml') continue; // strictly skip competitor brand reviews
  const baseTopic = (r.h1 || r.title || '')
    .split(/[｜|：:（(]/)[0]
    .replace(/202\d年?/g, '')
    .trim();
  if (!baseTopic || baseTopic.length < 3 || baseTopic.length > 26) continue;
  if (containsExcludedBrand(baseTopic)) continue;
  if (kwDedup.has(baseTopic.toLowerCase())) continue;

  kwDedup.add(baseTopic.toLowerCase());
  // Map to appropriate canonical page on jichangshijie.blog
  let target = '/encyclopedia/';
  let pType = '知识百科页';
  let cluster = r.cluster || '技术百科';
  let prio = 'P3';
  if (/客户端|Clash|Shadowrocket|v2ray|Quantumult|sing-box|Stash|FlClash|Hiddify|Windows|Mac|Android|iOS|iPhone|Linux/i.test(baseTopic)) {
    target = '/clients/'; pType = '客户端中心'; cluster = '客户端专题'; prio = 'P2';
  } else if (/AI|ChatGPT|Claude|Gemini|Cursor|Copilot|Perplexity/i.test(baseTopic)) {
    target = '/guides/ai-airports/'; pType = '场景专题'; cluster = '使用场景'; prio = 'P2';
  } else if (/Netflix|Disney|TikTok|YouTube|流媒体/i.test(baseTopic)) {
    target = '/guides/streaming-airports/'; pType = '场景专题'; cluster = '使用场景'; prio = 'P2';
  } else if (/排查|超时|失败|卡顿|无法|DNS|验证/i.test(baseTopic)) {
    target = '/troubleshooting/'; pType = '故障排查中心'; cluster = '故障排查'; prio = 'P3';
  } else if (/跑路|风险|预警|避坑|免费/i.test(baseTopic)) {
    target = '/risk-watch/'; pType = '风险观察站'; cluster = '风险与避坑'; prio = 'P3';
  } else if (/优惠码|折扣/i.test(baseTopic)) {
    target = '/guides/airport-promo-code-guide/'; pType = '风险与教程'; cluster = '价格与套餐'; prio = 'P2';
  } else if (/工具|计算器|估算|对比/i.test(baseTopic)) {
    target = '/tools/'; pType = '实用工具中心'; cluster = '实用工具'; prio = 'P2';
  } else if (/排行|排名|榜单/i.test(baseTopic)) {
    target = '/ranking/'; pType = '排行榜中心'; cluster = '核心推荐'; prio = 'P1';
  } else if (/推荐|便宜|性价比|月付|年付|不限时|专线|稳定/i.test(baseTopic)) {
    target = '/recommend/'; pType = '专题导航页'; cluster = '核心推荐'; prio = 'P1';
  } else if (/协议|SS|SSR|V2Ray|VMess|VLESS|Trojan|Hysteria/i.test(baseTopic)) {
    target = '/protocols/'; pType = '协议中心'; cluster = '技术百科'; prio = 'P3';
  } else if (/线路|IPLC|IEPL|BGP|中转|直连|原生IP|家宽|住宅IP/i.test(baseTopic)) {
    target = '/routes/'; pType = '线路探索页'; cluster = '稳定与线路'; prio = 'P2';
  } else if (/测评方法|关于|免责|更新/i.test(baseTopic)) {
    target = '/methodology/'; pType = '核验方法论'; cluster = '站点治理'; prio = 'P3';
  }

  competitorKeywords.push({
    keyword: baseTopic,
    source_page: r.url,
    search_intent: r.intent || '信息知识',
    keyword_cluster: cluster,
    priority: prio,
    target_page: target,
    page_type: pType,
    title_candidate: `${baseTopic}｜机场世界`,
    h1_candidate: baseTopic,
    content_status: '已映射至规范目标页',
    internal_links: '/recommend/ | /encyclopedia/ | /guides/airport-recommendation-2026-2027/',
  });
}

// Write research/competitor-keyword-inventory.csv
const invHeader = ['keyword', 'source_page', 'search_intent', 'keyword_cluster', 'priority'];
const invRows = [invHeader.join(',')];
for (const k of competitorKeywords) {
  invRows.push([k.keyword, k.source_page, k.search_intent, k.keyword_cluster, k.priority].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(RESEARCH_DIR, 'competitor-keyword-inventory.csv'), '\uFEFF' + invRows.join('\n'), 'utf8');

// Write research/keyword-mapping.csv
const mapHeader = [
  'keyword', 'source_page', 'search_intent', 'keyword_cluster', 'priority',
  'target_page', 'page_type', 'title_candidate', 'h1_candidate', 'content_status', 'internal_links'
];
const mapRows = [mapHeader.join(',')];
for (const k of competitorKeywords) {
  mapRows.push([
    k.keyword, k.source_page, k.search_intent, k.keyword_cluster, k.priority,
    k.target_page, k.page_type, k.title_candidate, k.h1_candidate, k.content_status, k.internal_links
  ].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(RESEARCH_DIR, 'keyword-mapping.csv'), '\uFEFF' + mapRows.join('\n'), 'utf8');

console.log(`Excluded competitor brands: ${excludedBrands.length}`);
console.log(`Total deduplicated keywords mapped: ${competitorKeywords.length}`);
