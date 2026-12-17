import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'src/content/articles');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Load our 6 verified own brands to embed 100% factual tables
const airportsDir = path.resolve(process.cwd(), 'src/data/airports');
const brands = fs
  .readdirSync(airportsDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(airportsDir, f), 'utf8')))
  .sort((a, b) => a.display_order - b.display_order);

const brandSummaryTable = [
  '| 档案编号 | 品牌名称 | 计费形态 | 折前价格概览 | 官方优惠码 | 核验状态 |',
  '| --- | --- | --- | --- | --- | --- |',
  ...brands.map(
    (b) =>
      `| ${b.archive_code} | [${b.name}](/brands/${b.slug}/) | ${b.billing_type.join(' / ')} | ${b.pricing} | \`${b.promo_code}\` | ${b.verification_status.split('（')[0]} |`
  ),
].join('\n');

const brandDeepTable = [
  '| 综合排名 | 品牌 | 月付起步 | 25元–35元主力档 | 500G–1.2T 大流量档 | 年付 / 不限时 | 优惠码 | 线路与IP核验 |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  '| 第 1 名 | [光年梯](/brands/guangnianti/) | 18元/120G | 34元/220G（晋级版） | 68元/450G、130元至尊版（待核验） | 89元/年(50G/月) · 89元/200G不限时 | `GNT80` | 官网标称 IPLC + 原生IP |',
  '| 第 2 名 | [极连云](/brands/jilianyun/) | 18元/100G | 32元/200G（进阶套餐） | 60元/500G、122元/1T | 96元/年(60G/月) · 399元/600G不限时 | `JLY888` | 待核验 |',
  '| 第 3 名 | [快狸](/brands/kuaili/) | 15元/50G | 22元/100G · 35元/250G（灵狸） | 95元/500G、180元/1T | 暂无公开档位 | `kl888` | 待核验 |',
  '| 第 4 名 | [速界](/brands/sujie/) | 15元/50G | 25元/130G（极速版） | 99元/550G、200元/1T | 暂无公开档位 | `sujie888` | 待核验 |',
  '| 第 5 名 | [边缘节点](/brands/bianyuan-jiedian/) | 25元/100G | 25元/100G（单档） | 暂无公开档位 | 暂无公开档位 | `xk808` | 待核验 |',
  '| 第 6 名 | [可信云](/brands/kexinyun/) | 15元/60G | 25元/150G（基础版） | 100元/600G、200元/1.2T | 暂无公开档位 | `kxy80` | 待核验 |',
].join('\n');

const ARTICLES = [
  // ======================== 核心推荐 (1-7) ========================
  {
    slug: 'airport-recommendation-2026-2027',
    title: '2026–2027年机场推荐完整指南：按预算、计费周期与线路架构选型｜机场世界',
    h1: '2026–2027年机场推荐完整指南',
    description: '从真实月流量估算、每GB折前单价拆解到月付/年付/不限时选型策略，系统呈现2026–2027年已核验自有品牌档案与避坑核对表。',
    category: '核心推荐',
    priority: 'P0',
    intent: '商业调查/综合选型',
    keywords: ['2026–2027年机场推荐', '机场推荐', '好用的机场推荐', '靠谱机场推荐'],
    relatedSlugs: ['tizi-recommendation-2026-2027', 'airport-ranking-2027', 'airport-buying-guide', 'cheap-airports'],
    answerFirst: '挑选 2026–2027 年网络代理机场，核心不是盲信夸张测速图，而是先匹配「计费周期 + 真实月流量 + 本地宽带适配度」。在本站首批 6 个已核验自有品牌中：需要百元内年付或不限时备用可重点核对光年梯（89元/年或89元/200G不限时）与极连云（96元/年或122元/1T大流量）；偏好 15 元低门槛纯月付试水可看快狸、速界与可信云；追求极简 100G 单档月付可看边缘节点。首次入手一律建议先用单月低价档完成本地运营商验证。',
    focusAngle: '综合年度选型框架、六大自有品牌计费矩阵、预算分层决策树与透明核验标准',
    targetChars: 5600,
    faqs: [
      { q: '2026–2027年第一次买机场，应该直接买年付还是先买月付？', a: '无论任何品牌，首次选购都建议先用 15–25 元的单月入门档测试自家宽带（电信/联通/移动）在晚高峰 20:00–23:30 的实际连通度，确认无误后再考虑年付或不限时套餐。' },
      { q: '机场世界的推荐序号和客观数据排名有什么区别？', a: '本站严格区分「合作推广序列」与「客观折前数据排序」。推广序列已明确标注合作关系；客观榜单仅按已核验的折前月付起步价、每 GB 单价与资料完整度计算，不编造测速分。' },
      { q: '为什么部分品牌的底层线路或协议标注为“待核验”？', a: '对于官方公开页未明确披露或本站尚未完成独立复核的参数，机场世界统一标注“待核验”，绝不为了页面好看而凭空填写 IPLC 或原生 IP。' },
    ],
  },
  {
    slug: 'tizi-recommendation-2026-2027',
    title: '2026–2027年梯子推荐完整指南：协议演进、客户端搭配与选型策略｜机场世界',
    h1: '2026–2027年梯子推荐完整指南',
    description: '面向中文用户的2026–2027年梯子推荐手册：拆解机场订阅与传统VPN的区别、VLESS/Hysteria2协议选择、五端客户端配置与自有品牌套餐对比。',
    category: '核心推荐',
    priority: 'P0',
    intent: '商业调查/入门到进阶',
    keywords: ['2026–2027年梯子推荐', '梯子推荐', '2026梯子推荐', '2027梯子推荐'],
    relatedSlugs: ['airport-recommendation-2026-2027', 'beginner-airports', 'clash-airports', 'vless-protocol-guide'],
    answerFirst: '2026–2027 年选择“梯子”已从早期的单一闭源 VPN 客户端，全面转向「标准代理订阅（机场） + 开源跨平台客户端（Clash Verge Rev / Shadowrocket / sing-box）」的解耦组合。这种架构不仅支持精细化的国内直连、海外分流（Rule 模式），还能在 AI 工具、流媒体与日常办公之间独立指定地区出口。选购时应先确认预算档位与设备系统，再结合本站套餐单价表与客户端图鉴完成配置。',
    focusAngle: '代理订阅与传统VPN架构差异、主流协议演进路线、跨端客户端搭配及分流规则思路',
    targetChars: 5400,
    faqs: [
      { q: '机场订阅和传统一键式 VPN 软件有什么核心区别？', a: '传统 VPN 多为全局隧道、分流粒度粗且易拖慢国内网站访问；机场订阅配合 Clash/Shadowrocket 等客户端可按域名与 GeoIP 精细分流，国内直连、海外走代理，体验更均衡。' },
      { q: '手机和电脑可以共用同一个梯子订阅吗？', a: '大多数机场允许在合理个人多端范围内共用同一订阅链接，但部分套餐对同时在线设备数或 IP 数有限制（如光年梯官网不限时页标注不限设备数，其余品牌以官网面板说明为准）。' },
    ],
  },
  {
    slug: 'airport-ranking-2027',
    title: '2027年机场排行榜：公开透明的评分维度与套餐单价拆解｜机场世界',
    h1: '2027年机场排行榜',
    description: '机场世界2027年排行榜公开说明：如何将合作推广排序与每GB折前单价、起步月费、计费完整度等客观数据指标完全分离。',
    category: '核心推荐',
    priority: 'P1',
    intent: '商业对比/榜单查询',
    keywords: ['2027年机场排行榜', '机场排行榜', '机场天梯榜', '机场排名'],
    relatedSlugs: ['airport-recommendation-2026-2027', 'airport-comparison-guide', 'cost-effective-airports', 'cheap-airports'],
    answerFirst: '一份可信的 2027 年机场排行榜必须回答“按什么排”。本站拒绝黑箱打分，将榜单拆分为两条透明主线：其一为明确披露合作关系的推广序列；其二为完全由客观字段驱动的数据榜——按月付最低门槛看，快狸、速界、可信云同为 15 元/月起步；按大流量折前单价看，极连云 122 元/1T（约 0.119 元/GB）与 60 元/500G（0.120 元/GB）领先；按百元内年付/不限时覆盖看，光年梯与极连云最完整。',
    focusAngle: '排行榜方法论、推广榜与数据榜双轨机制、各档位客观冠军解析',
    targetChars: 4800,
    faqs: [
      { q: '为什么排行榜里没有给每个机场打 9.8 分或标出 800Mbps 测速？', a: '跨境网络受本地运营商、省市出口、晚高峰时段与单日波动影响极大，静态写死的测速高分极易误导读者。本站仅对可复核的资费、配额、计费形态与公开条款进行量化对比。' },
    ],
  },
  {
    slug: 'airport-brand-directory',
    title: '机场品牌大全：已收录自有品牌档案、计费结构与核验说明｜机场世界',
    h1: '机场品牌大全',
    description: '集中展示机场世界数字档案馆已收录的6个授权自有品牌完整档案、优惠码、套餐结构及未来持续扩容的数据模型。',
    category: '核心推荐',
    priority: 'P1',
    intent: '目录导航/品牌查询',
    keywords: ['机场品牌大全', '机场大全', '机场品牌库'],
    relatedSlugs: ['airport-deep-reviews', 'airport-comparison-guide', 'airport-promo-code-guide', 'airport-ranking-2027'],
    answerFirst: '机场世界品牌库采用独立 JSON 档案模型，首批收录 6 个经过用户授权与资费复核的自有品牌（光年梯、极连云、边缘节点、快狸、速界、可信云），覆盖 28 档折前套餐，并严格隔离任何外部参考站推荐品牌。每个品牌均标注档案编号、最后核验日期、资料完整度与待核验项，后续新增品牌只需写入独立档案文件即可全站同步更新。',
    focusAngle: '六大自有品牌全景档案、计费形态分类与数据库可扩展机制',
    targetChars: 4600,
    faqs: [
      { q: '未来品牌库会增加新品牌吗？', a: '会。本站采用无上限动态加载架构（src/data/airports/*.json），只要新增品牌完成授权与资费核验，即可自动同步至首页、排行榜、对比器与搜索索引。' },
    ],
  },
  {
    slug: 'airport-deep-reviews',
    title: '机场深度评测方法与已收录品牌逐项拆解（2026–2027）｜机场世界',
    h1: '机场深度评测',
    description: '拒绝虚构测速与情绪化种草：逐一拆解光年梯、极连云、边缘节点、快狸、速界与可信云的套餐结构、单价曲线、优势与局限。',
    category: '核心推荐',
    priority: 'P1',
    intent: '商业调查/深度评测',
    keywords: ['机场深度评测', '机场测评', '机场评测'],
    relatedSlugs: ['airport-brand-directory', 'airport-comparison-guide', 'airport-buying-guide', 'cost-effective-airports'],
    answerFirst: '真正的机场深度评测应该把“已核验事实”和“未核验风险”同等摊在桌面。本篇逐项剖析 6 个自有品牌：光年梯胜在三形态齐全且公开 IPLC/原生 IP 标称，但明确不退款；极连云 500G/1T 单价领先，但底层线路暂标待核验；边缘节点极简单档省心；快狸 35 元/250G 中档甜点突出；速界 25 元/130G 梯度工整；可信云 15 元/60G 与 200 元/1.2T 覆盖两极。',
    focusAngle: '六大品牌逐项优劣势拆解、价格阶梯弹性分析与购前核验清单',
    targetChars: 5200,
    faqs: [
      { q: '评测里的价格是折前价还是折后价？', a: '本站所有表格与单价计算一律以公开折前价为基准，避免因优惠码活动期变动导致对比失真；各品牌可用优惠码均单独标注供结算参考。' },
    ],
  },
  {
    slug: 'airport-comparison-guide',
    title: '机场对比指南：6大维度横向比较月付、年付、不限时与每GB单价｜机场世界',
    h1: '机场对比指南',
    description: '手把手教你用6个量化维度横向对比机场套餐：起步价、有效每GB成本、倍率折损、周期风险、客户端兼容与退款条款。',
    category: '核心推荐',
    priority: 'P1',
    intent: '商业对比',
    keywords: ['机场对比指南', '机场对比', '机场套餐比较'],
    relatedSlugs: ['airport-deep-reviews', 'multiplier-calculation-guide', 'cost-effective-airports', 'airport-buying-guide'],
    answerFirst: '横向对比两家机场，最容易掉进“只看月费不看流量”或“只看名义流量不算倍率”的误区。科学对比必须同时比对六项指标：① 折合月费；② 考虑常用节点倍率后的真实每 GB 单价；③ 重置周期（月重置 vs 不限时）；④ 退款与试用政策；⑤ 订阅格式与客户端兼容性；⑥ 资料透明度。',
    focusAngle: '六维对比框架、同价位档横向实算与套餐对比器联动指引',
    targetChars: 4500,
    faqs: [
      { q: '同样是 25 元/月，边缘节点、速界和可信云怎么选？', a: '从已核验折前配额看：边缘节点 25 元含 100G（单档）、速界 25 元含 130G、可信云 25 元含 150G；三者线路均待核验，若看重纯配额可优先对比可信云与速界，并结合各自优惠码试水。' },
    ],
  },
  {
    slug: 'airport-buying-guide',
    title: '机场选购指南：从预算、流量估算到避坑核验的完整决策流｜机场世界',
    h1: '机场选购指南',
    description: '零废话五步机场选购决策流：先估算月流量、再定计费周期、核对客户端与优惠码、规避退款与年付陷阱。',
    category: '核心推荐',
    priority: 'P1',
    intent: '信息/商业决策',
    keywords: ['机场选购指南', '机场如何选择', '机场退款政策'],
    relatedSlugs: ['airport-recommendation-2026-2027', 'airport-runaway-risk', 'free-airport-risk-guide', 'beginner-airports'],
    answerFirst: '挑选机场只需遵循五步决策流：第一步用流量估算器算出月均真实消耗（多数办公用户仅需 50G–120G）；第二步决定计费形态（主力选月付、低频备用选不限时或百元内年付）；第三步确认设备客户端是否兼容；第四步核查退款政策与待核验项；第五步先以 15–25 元单月小额试水，不盲目囤长周期。',
    focusAngle: '五步选购决策树、不同预算带配置方案、退款政策与风控边界',
    targetChars: 4700,
    faqs: [
      { q: '买机场后发现本地宽带连不上能退款吗？', a: '多数机场采取不退款或严格条件退款政策（例如光年梯官网套餐页已明确写明不提供退款服务）。因此永远不要在未测试前一次性大额充值。' },
    ],
  },

  // ======================== 场景专题 (8-22) ========================
  {
    slug: 'cheap-airports',
    title: '便宜机场推荐（2026–2027）：低门槛月付、百元内年付与低单价拆解｜机场世界',
    h1: '便宜机场推荐',
    description: '区分“总价低”与“每GB便宜”两种便宜逻辑，对比15元月付入门档与89–96元百元内年付小包，拆解低价机场常见陷阱。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/预算优先',
    keywords: ['便宜机场推荐', '低价机场', '便宜机场的常见陷阱'],
    relatedSlugs: ['cost-effective-airports', 'student-airports', 'annual-airports', 'free-airport-risk-guide'],
    answerFirst: '“便宜机场”分为两类：追求单次投入最低，可看快狸（15元/50G）、速界（15元/50G）与可信云（15元/60G）的月付入门档；追求折合月费最低，可看光年梯（89元/年，月均 7.42 元，50G/月）与极连云（96元/年，月均 8 元，60G/月）。同时需警惕市面上超低价“一元无限流量”背后的高倍率扣流与晚高峰瘫痪陷阱。',
    focusAngle: '起步价低 vs 月均低 vs 单价低三维拆分、低价机场隐性成本拆解',
    targetChars: 4200,
    faqs: [
      { q: '为什么有些机场标价 5 元 1000G，实际上并不划算？', a: '超低价大流量往往伴随极度超售、晚高峰严重丢包或将唯一可用节点设为 5x–10x 倍率，实际可用体验远不如明码标价的常规档位。' },
    ],
  },
  {
    slug: 'cost-effective-airports',
    title: '性价比机场推荐：按每GB真实单价与配额梯度横向对比｜机场世界',
    h1: '性价比机场推荐',
    description: '用每GB折前单价量化“性价比”：覆盖50G入门、120G–150G主力、250G中档甜点与500G–1.2T大流量全区间对比。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/性价比',
    keywords: ['性价比机场推荐', '性价比机场', '机场每GB单价'],
    relatedSlugs: ['cheap-airports', 'high-traffic-airports', 'airport-comparison-guide', 'multiplier-calculation-guide'],
    answerFirst: '按已核验折前单价横向测算，不同流量区间的性价比甜点各有归属：120G 档位光年梯 18 元/120G（0.150 元/GB）突出；150G 档位可信云 25 元/150G（0.167 元/GB）配额扎实；250G 中档快狸灵狸 35 元/250G（0.140 元/GB）领先；500G 与 1T 大流量区间则由极连云 60 元/500G（0.120 元/GB）与 122 元/1T（0.119 元/GB）领跑。',
    focusAngle: '各流量梯度每GB单价曲线、折扣码叠加测算与理性性价比定义',
    targetChars: 4200,
    faqs: [
      { q: '性价比高是不是只看每 GB 单价最低？', a: '不是。如果你每月只用 40G，买 122 元/1T 虽然单价 0.119 元/GB，但 96% 流量会被月底清零浪费，反而不如 15–18 元小档或年付小包划算。' },
    ],
  },
  {
    slug: 'stable-airports',
    title: '稳定机场推荐：如何评估晚高峰稳定性、冗余线路与续费周期｜机场世界',
    h1: '稳定机场推荐',
    description: '剖析影响机场晚高峰稳定性的四大底层因素，提供不依赖虚假测速的稳定性评估清单与主备双机场搭配方案。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/稳定性',
    keywords: ['稳定机场推荐', '高速机场推荐', '晚高峰稳定机场', '办公机场推荐'],
    relatedSlugs: ['dedicated-line-airports', 'onetime-airports', 'bgp-airport-guide', 'node-timeout-troubleshooting'],
    answerFirst: '跨境网络不存在绝对 100% 永不波动的单一家服务商，真正的“稳定”来自两点：一是优先选择入口架构清晰、线路冗余充足的主力服务，二是搭配一份低成本不限时流量包（如 89 元/200G）作为热备份。选购主力前务必先买单月套餐，连续 7 天在晚高峰 20:00–23:30 实测本地运营商连通度。',
    focusAngle: '晚高峰波动成因、运营商差异、主备双订阅高可用架构设计',
    targetChars: 4200,
    faqs: [
      { q: '为什么同一家机场，朋友电信宽带很稳，我的移动宽带却卡顿？', a: '不同运营商对国内中转入口的互联互通质量不同，缺乏多线 BGP 入口的节点容易在跨网传输时出现高丢包，因此必须以自己本地网络实测为准。' },
    ],
  },
  {
    slug: 'dedicated-line-airports',
    title: '专线机场推荐：IPLC与IEPL内网专线原理、成本与适用场景｜机场世界',
    h1: '专线机场推荐',
    description: '讲透IPLC与IEPL专线为何成本更高、如何辨别真假专线宣传，以及当前自有品牌档案中的专线核验情况。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/专线',
    keywords: ['专线机场推荐', '低延迟机场', 'IPLC机场', 'IEPL机场'],
    relatedSlugs: ['iepl-vs-iplc', 'bgp-airport-guide', 'relay-airport-guide', 'stable-airports'],
    answerFirst: 'IPLC/IEPL 专线通过租用点对点国际私有电路绕开拥堵的公网国际出口，在跨海段延迟与抖动控制上具备架构优势，但带宽成本显著高于普通直连。在本站当前 6 个自有品牌中，光年梯官网套餐页公开标称全程 IPLC 专线与 X1 倍率；其余 5 个品牌线路属性均如实标注“待核验”，购买前建议结合本地延迟体验理性判断。',
    focusAngle: '专线物理路径解析、成本构成、宣传话术甄别与适用人群',
    targetChars: 4200,
    faqs: [
      { q: '专线机场是不是就一定不会受国内网络波动影响？', a: '专线优化的是“国内入口机房到境外落地机房”这一段跨海链路；如果你本地宽带到国内入口机房之间发生抖动，或落地机超载，仍会出现卡顿。' },
    ],
  },
  {
    slug: 'ai-airports',
    title: 'AI机场推荐（2026–2027）：面向ChatGPT、Claude、Gemini与AI编程的选型｜机场世界',
    h1: 'AI机场推荐',
    description: '针对ChatGPT、Claude、Gemini、Cursor与Perplexity的地区限制与IP风控规则，系统讲解AI上网场景的机场选型与分流配置。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/AI场景',
    keywords: ['AI机场推荐', 'Perplexity使用', 'AI上网'],
    relatedSlugs: ['chatgpt-airport-guide', 'claude-network-guide', 'gemini-network-guide', 'ai-coding-network-config'],
    answerFirst: 'AI 场景选机场的核心痛点不是带宽上限，而是「支持地区覆盖 + 出口 IP 纯净度 + 客户端分流规则」。香港节点普遍受多数主流 AI 平台地区限制，因此需要具备日本、新加坡、台湾或美国出口的订阅，并在 Clash/Shadowrocket 中为 AI 域名单独建立策略组固定节点，减少频繁切换 IP 触发账号风控。',
    focusAngle: '主流AI平台地区策略差异、出口IP风控机制、客户端策略组分流实践',
    targetChars: 4400,
    faqs: [
      { q: '使用 AI 工具每个月大概消耗多少代理流量？', a: '纯文本对话与代码补全（ChatGPT/Claude/Cursor）流量消耗极低，重度开发者每天使用 4–6 小时通常每月也仅需 15G–40G，因此 50G–120G 档位已绰绰有余。' },
    ],
  },
  {
    slug: 'streaming-airports',
    title: '流媒体机场推荐：Netflix、Disney+、YouTube与跨区解锁机制｜机场世界',
    h1: '流媒体机场推荐',
    description: '解析流媒体版权锁区原理、4K流量消耗核算与大流量月付套餐对比，帮助影音用户合理规划带宽与配额。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/流媒体',
    keywords: ['流媒体机场推荐', 'YouTube机场推荐', 'Netflix机场推荐'],
    relatedSlugs: ['netflix-disney-node-guide', 'tiktok-network-guide', 'high-traffic-airports', 'native-ip-airports'],
    answerFirst: '流媒体用户面临双重门槛：高画质流量消耗大（4K 视频每小时约 7GB，1080P 约 2.2GB）以及平台版权地区检测。日常看 YouTube 1080P 可选 150G–260G 档（如可信云 25元/150G、快狸 35元/250G）；高频 4K 观影建议直接看 500G–1.2T 大流量档（如极连云 60元/500G、122元/1T 或可信云 200元/1.2T）。解锁状态随平台动态变动，不建议迷信永久解锁承诺。',
    focusAngle: '视频码率流量估算、流媒体锁区与DNS解锁机制、大流量套餐匹配',
    targetChars: 4200,
    faqs: [
      { q: '为什么节点连上了，打开 Netflix 却只看得到自制剧？', a: '当 Netflix 检测到出口为常见代理或数据中心 IP 时，会隐藏第三方版权剧集而仅展示 Netflix Originals，需切换至原生 IP 或已配置流媒体解锁的地区节点。' },
    ],
  },
  {
    slug: 'beginner-airports',
    title: '新手机场推荐：零基础从选套餐、装客户端到导入订阅全流程｜机场世界',
    h1: '新手机场推荐',
    description: '专为第一次接触代理订阅的新手编写：解释订阅链接、节点与规则模式概念，给出15–18元低门槛试错与五步上手流程。',
    category: '场景专题',
    priority: 'P2',
    intent: '教程/新手选型',
    keywords: ['新手机场推荐', '订阅链接怎么用', '机场新手教程'],
    relatedSlugs: ['tizi-recommendation-2026-2027', 'clash-airports', 'shadowrocket-airports', 'subscription-update-failed'],
    answerFirst: '新手上手只需理解三个概念：「机场」提供境外线路与订阅链接，「客户端」装在手机或电脑上负责连接，「规则模式」自动让国内网站直连、海外网站走代理。第一次购买建议直接选 15–18 元的月付基础档（如快狸、速界、可信云 15 元档，或光年梯 18 元/120G），在电脑装 Clash Verge Rev、iPhone 装 Shadowrocket、安卓装 FlClash 或 v2rayNG，复制订阅链接一键导入即可使用。',
    focusAngle: '新手术语翻译、低门槛选型建议、五步标准化导入流程与常见误区',
    targetChars: 4300,
    howToSteps: [
      { name: '选择低门槛月付套餐', text: '优先购入 15–25 元单月基础档，避免初次体验直接投入年付。' },
      { name: '安装对应系统客户端', text: 'Windows/macOS 选用 Clash Verge Rev，iOS 选用 Shadowrocket 或 Stash，Android 选用 FlClash 或 v2rayNG。' },
      { name: '复制个人专属订阅链接', text: '在机场用户面板的仪表盘或订阅页复制对应客户端格式的订阅 URL。' },
      { name: '导入配置并开启规则模式', text: '将订阅粘贴到客户端配置栏更新，模式选择 Rule（规则模式）并启用系统代理。' },
      { name: '测试连通性与测速选点', text: '在节点列表执行延迟测试，优先选取香港、日本或新加坡低延迟节点完成首次验证。' },
    ],
    faqs: [
      { q: '导入订阅后应该选“规则模式”还是“全局模式”？', a: '日常 95% 场景选「规则模式（Rule）」即可，避免国内 App 与网盘也绕道海外浪费流量和拖慢速度；仅在排查特定站点无法识别分流时短时切换全局模式。' },
    ],
  },
  {
    slug: 'monthly-airports',
    title: '月付机场推荐：低试错成本的按月续费方案与单价榜单｜机场世界',
    h1: '月付机场推荐',
    description: '全面对比6个自有品牌的纯月付方案，从15元/50G起步到200元/1.2T旗舰档，帮你找到最契合月均消耗的灵活方案。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/月付',
    keywords: ['月付机场推荐', '月付机场'],
    relatedSlugs: ['cheap-airports', 'cost-effective-airports', 'annual-airports', 'high-traffic-airports'],
    answerFirst: '按月付费是控制机场跑路风险与网络变更风险最有效的方式。本站全部 6 个自有品牌均提供月付套餐：15 元入门档可看可信云（60G）、快狸（50G）、速界（50G）；18 元档可看光年梯（120G）与极连云（100G）；25 元档可看可信云（150G）、速界（130G）与边缘节点（100G）；中大流量看快狸 35 元/250G 与极连云 60 元/500G、122 元/1T。',
    focusAngle: '月付风险优势、全价位段月付清单横向对比与续费节奏建议',
    targetChars: 4200,
    faqs: [
      { q: '月付套餐没用完的流量会结转到下个月吗？', a: '常规月付套餐均采用“按月重置”机制，到期或重置日未用完流量会自动清零；若希望流量不按月过期，应选择一次性不限时流量包。' },
    ],
  },
  {
    slug: 'annual-airports',
    title: '年付机场推荐：百元内年付小包对比与年付风险控制指南｜机场世界',
    h1: '年付机场推荐',
    description: '对比光年梯89元/年（50G/月）与极连云96元/年（60G/月）两款百元内年付小包，深入剖析年付机场的潜在风险与止损底线。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/年付',
    keywords: ['年付机场推荐', '年付机场风险'],
    relatedSlugs: ['monthly-airports', 'onetime-airports', 'airport-runaway-risk', 'cheap-airports'],
    answerFirst: '年付小包适合月均流量稳定在 50G–60G 以内、希望将月均成本压至 8 元以下的轻度办公或学生群体。当前已核验自有品牌中，光年梯提供 89 元/年（月均 7.42 元，50G/月重置，优惠码 GNT80），极连云提供 96 元/年（月均 8 元，60G/月重置，优惠码 JLY888）。切记：任何年付方案都存在跨年度运营不确定性，单笔年付支出建议控制在百元内可承受范围。',
    focusAngle: '两款百元内年付小包详评、年付折损算账与风险控制守则',
    targetChars: 4100,
    faqs: [
      { q: '百元内年付小包和不限时套餐哪个更适合轻度用户？', a: '若每月稳定消耗 30G–50G，年付小包（全年可用 600G–720G）总流量远高于 89 元/200G 不限时；若每月仅用 3G–8G，不限时包反而能跨年使用更省钱。' },
    ],
  },
  {
    slug: 'onetime-airports',
    title: '不限时机场推荐：按量一次性流量包对比与低频备用选型｜机场世界',
    h1: '不限时机场推荐',
    description: '拆解不限时（一次性按量）机场套餐的适用边界，横向对比光年梯89元/200G与极连云399元/600GB两款已核验不限时流量包。',
    category: '场景专题',
    priority: 'P1',
    intent: '商业调查/不限时',
    keywords: ['不限时机场推荐', '按量付费机场', '备用机场推荐', '机场永久套餐'],
    relatedSlugs: ['annual-airports', 'monthly-airports', 'stable-airports', 'airport-runaway-risk'],
    answerFirst: '不限时套餐（一次性流量包）最大的价值在于“流量不按月清零”，特别适合两类人：每月仅查资料耗流不足 15G 的低频用户，以及需要第二条线路防主力故障的办公/研发人群。本站已核验两款不限时方案：光年梯 89 元/200G（官网标称 IPLC、X1 倍率、不限设备、明确不退款，优惠码 GNT80）与极连云 399 元/600GB（大容量按量包，优惠码 JLY888）。',
    focusAngle: '不限时套餐经济学、主备双机搭配法、理性看待“永久”二字',
    targetChars: 4200,
    faqs: [
      { q: '“不限时”等于“永久有效”吗？', a: '不限时指的是流量包不设月度到期清零规则，前提依然是服务商正常运营。理性用户应将单次不限时投入视为 1–2 年内的按量储备，而非无限期资产。' },
    ],
  },
  {
    slug: 'residential-ip-airports',
    title: '家宽机场推荐：住宅IP特征、适用场景与核验注意事项｜机场世界',
    h1: '家宽机场推荐',
    description: '理性解析家宽IP（住宅IP）与普通机房IP的区别、适用业务边界及市面上伪家宽宣传的识别方法。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业/技术百科',
    keywords: ['家宽机场推荐', '住宅IP机场'],
    relatedSlugs: ['native-ip-airports', 'native-ip-vs-residential-ip', 'tiktok-network-guide', 'claude-network-guide'],
    answerFirst: '家宽 IP（ISP 住宅 IP）由海外宽带运营商分配给真实家庭用户，在反欺诈数据库中信任度远高于数据中心 IP，常见于跨境电商店铺维护、TikTok 运营与高风控账号登录。需明确说明：本站当前 6 个已核验自有品牌中暂无明确标注“家宽/住宅 IP”的公开档案，选购此类服务切勿轻信口头宣传，务必通过 ASN 类型与 IP 欺诈分工具自行复核。',
    focusAngle: '家宽IP定义与获取成本、适用与不适用场景、ASN核验实操方法',
    targetChars: 4100,
    faqs: [
      { q: '普通日常上网或看 YouTube 需要买昂贵的家宽机场吗？', a: '完全不需要。家宽 IP 带宽小、单价高，日常网页浏览、开发文档与普通视频使用常规机房或原生 IP 节点即可。' },
    ],
  },
  {
    slug: 'native-ip-airports',
    title: '原生IP机场推荐：原生IP与广播IP差异及实际验证思路｜机场世界',
    h1: '原生IP机场推荐',
    description: '拆解原生IP与广播IP在地区归属、流媒体及AI访问中的差异，结合自有品牌核验状态给出理性选购与验证方法。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业/技术百科',
    keywords: ['原生IP机场', '原生IP机场推荐'],
    relatedSlugs: ['native-ip-vs-residential-ip', 'residential-ip-airports', 'streaming-airports', 'ai-airports'],
    answerFirst: '原生 IP 指 IP 段的 RIR 注册国家与当前物理机房所在国家完全一致，在流媒体锁区与部分地区化服务识别中表现更自然；广播 IP 则是将他国 IP 段通过 BGP 广播至本地机房。在当前 6 个自有品牌中，光年梯官网不限时套餐页公开标称提供原生 IP，其余 5 家 IP 类型暂标待核验。',
    focusAngle: '原生IP与广播IP技术定义、流媒体与AI场景影响、用户自检手段',
    targetChars: 4000,
    faqs: [
      { q: '原生 IP 就一定能解锁所有流媒体和 AI 平台吗？', a: '不一定。如果某个原生 IP 段长期被大量共享用户高频请求，依然可能被目标站点纳入风控名单，因此原生 IP 是加分项而非永久免死金牌。' },
    ],
  },
  {
    slug: 'veteran-airports',
    title: '老牌机场推荐：如何辨别长期稳定运营特征与避免年付陷阱｜机场世界',
    h1: '老牌机场推荐',
    description: '剖析“老牌机场”的真实评估维度：工单响应、域名维护、套餐定价逻辑与避免盲信所谓“十年老牌”营销话术。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/信任评估',
    keywords: ['老牌机场推荐', '靠谱机场推荐'],
    relatedSlugs: ['airport-runaway-risk', 'stable-airports', 'annual-airports', 'airport-buying-guide'],
    answerFirst: '搜索“老牌机场”背后真实诉求是降低跑路与突然断联的风险。但单纯依靠成立年份宣传并不可靠，真正值得观察的是：资费体系是否克制合理（不靠超低价无限流量圈钱）、公告与工单维护是否连续、是否支持低门槛月付试错。无论面对新品牌还是老品牌，坚持“月付为主 + 备用分流”永远是最可靠的防线。',
    focusAngle: '老牌服务商健康度观察指标、防跑路资金管理策略',
    targetChars: 4000,
    faqs: [
      { q: '老牌机场就不会跑路或关停吗？', a: '历史上亦有个别运营多年的老牌服务因上游线路变更、政策压力或团队解散而退出，因此绝不能因为“老牌”标签就一次性囤积多年大额套餐。' },
    ],
  },
  {
    slug: 'high-traffic-airports',
    title: '大流量机场推荐：500G、1T与1.2T高配月付套餐单价横评｜机场世界',
    h1: '大流量机场推荐',
    description: '面向4K影音、家庭多终端、海外云备份与大文件同步人群，横向对比450G至1.2T高配月付套餐的真实每GB成本。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/大流量',
    keywords: ['大流量机场', '多设备机场', '大流量机场推荐'],
    relatedSlugs: ['cost-effective-airports', 'streaming-airports', 'monthly-airports', 'airport-comparison-guide'],
    answerFirst: '月均消耗超过 300G 的重度影音、家庭多端或开发者用户，选型核心是盯紧大流量档的折前单价与单月上限。在已核验自有品牌中：极连云 60 元/500G（0.120 元/GB）与 122 元/1T（0.119 元/GB）折前单价最低；可信云 200 元/1.2T 旗舰版是首批档案中唯一突破单月 1T 的档位；光年梯 68 元/450G（0.151 元/GB）亦在中高配区间保持均衡。',
    focusAngle: '450G–1.2T各品牌单价精确测算、多设备并发与家庭软路由注意事项',
    targetChars: 4100,
    faqs: [
      { q: '家里多台手机、电脑和电视共用一个大流量订阅，需要注意什么？', a: '首先确认该品牌是否限制同时在线设备数（如光年梯官网标注不限同时在线客户端数，其余品牌以面板为准），其次避免在后台开启 BT/P2P 代理下载以免触发滥用风控。' },
    ],
  },
  {
    slug: 'student-airports',
    title: '学生党与轻度用户机场推荐：15–18元档及百元内年付解析｜机场世界',
    h1: '学生党机场推荐',
    description: '面向高校学生、科研查文献与轻度日常浏览群体，精选月费7–18元区间的高性价比方案与校园网代理避坑要点。',
    category: '场景专题',
    priority: 'P2',
    intent: '商业调查/学生群体',
    keywords: ['学生党机场推荐', '小流量机场'],
    relatedSlugs: ['cheap-airports', 'annual-airports', 'beginner-airports', 'ai-airports'],
    answerFirst: '学生党日常查 Google Scholar、GitHub、AI 论文辅助与轻度视频，月均流量普遍在 30G–80G。预算极度敏感且能接受年付周期，可看光年梯 89 元/年（每月 50G，月均 7.42 元）或极连云 96 元/年（每月 60G，月均 8 元）；希望随用随停不绑定全年，可看可信云 15 元/60G、快狸/速界 15 元/50G 或光年梯 18 元/120G 月付档。',
    focusAngle: '高校科研流量画像、月费18元以下方案横评、校园网认证与代理冲突排查',
    targetChars: 4000,
    faqs: [
      { q: '校园网环境下连不上机场节点怎么办？', a: '先确保已完成校园网 Web 认证，再在客户端中把校园网认证域名/网关 IP 加入直连绕过列表，若校园网封锁 UDP 则切换至 TCP/TLS 节点。' },
    ],
  },

  // ======================== 客户端专题 (23-32) ========================
  {
    slug: 'clash-airports',
    title: 'Clash机场推荐：Clash Verge Rev、mihomo与订阅兼容指南｜机场世界',
    h1: 'Clash机场推荐',
    description: '全面梳理原版Clash停更后的生态现状：为何推荐Clash Verge Rev与mihomo内核、订阅导入步骤与规则覆写技巧。',
    category: '客户端专题',
    priority: 'P2',
    intent: '客户端教程/导航',
    keywords: ['Clash机场推荐', 'Clash订阅', 'Clash Verge机场', 'Clash Verge Rev机场', 'Clash Meta机场', 'mihomo机场'],
    relatedSlugs: ['windows-airport-clients', 'mac-airport-clients', 'subscription-update-failed', 'sing-box-airports'],
    answerFirst: '原版 Clash 内核与 Clash for Windows 均已停止维护，2026–2027 年桌面端标准演进路线是「Clash Verge Rev + mihomo（原 Clash.Meta）内核」。mihomo 原生支持 VLESS、Hysteria2、TUIC 与现代规则集，且与本站 6 个自有品牌的主流 Clash YAML 订阅格式良好兼容。',
    focusAngle: 'mihomo内核演进、Clash Verge Rev安装配置、TUN模式与规则覆写实操',
    targetChars: 4000,
    howToSteps: [
      { name: '获取官方开源安装包', text: '前往 Clash Verge Rev 官方 GitHub Release 下载与系统架构匹配的稳定版本。' },
      { name: '导入机场 Clash 订阅链接', text: '打开“订阅”页面粘贴订阅 URL 点击导入，确认节点与流量信息正常拉取。' },
      { name: '切换规则模式并启用代理', text: '在设置中开启“系统代理”，命令行或游戏需求再按需开启 TUN 虚拟网卡模式。' },
    ],
    faqs: [
      { q: '还在用旧版 Clash for Windows 有什么问题？', a: '旧版内核既不再修复安全漏洞，也不支持 Hysteria2、VLESS Reality 等新协议，导入新机场订阅时常报错，建议尽快迁移至 Clash Verge Rev。' },
    ],
  },
  {
    slug: 'shadowrocket-airports',
    title: '小火箭（Shadowrocket）机场推荐与iOS订阅导入配置教程｜机场世界',
    h1: '小火箭机场推荐',
    description: '详解iPhone与iPad安装Shadowrocket（小火箭）的前置条件、订阅导入、规则分流配置与省电设置技巧。',
    category: '客户端专题',
    priority: 'P2',
    intent: '客户端教程/iOS',
    keywords: ['小火箭机场推荐', 'Shadowrocket机场'],
    relatedSlugs: ['ios-airport-clients', 'quantumult-x-airports', 'subscription-update-failed', 'beginner-airports'],
    answerFirst: 'Shadowrocket（俗称小火箭）是 iOS 端兼容性最广的代理客户端，支持通用 Base64、Clash YAML 与单节点二维码导入，适配现代 SS-2022、VMess、VLESS、Trojan 与 Hysteria2 协议。在 iPhone 上需使用非中国大陆区 Apple ID 于 App Store 正版购买下载，切勿使用来历不明的共享账号登录 iCloud。',
    focusAngle: '安全获取正版App、一键订阅导入、全局路由配置与按需连接自动化',
    targetChars: 3900,
    howToSteps: [
      { name: '通过非国区 App Store 下载正版', text: '仅在 App Store（而非系统设置 iCloud）登录对应区域 Apple ID 完成购买下载。' },
      { name: '添加机场订阅链接', text: '点击右上角加号，类型选择 Subscribe，粘贴订阅链接并打开“打开时更新”。' },
      { name: '选择配置模式与测速节点', text: '将全局路由设为“配置”，点击连通性测试后选取低延迟节点开启连接。' },
    ],
    faqs: [
      { q: '小火箭连接后国内微信、淘宝变慢怎么解决？', a: '检查首页“全局路由”是否误选为“代理（全局）”，将其改回“配置”即可恢复国内直连分流。' },
    ],
  },
  {
    slug: 'v2rayn-airports',
    title: 'v2rayN机场推荐：Windows多内核切换、订阅更新与路由配置｜机场世界',
    h1: 'v2rayN机场推荐',
    description: '全面讲解Windows平台经典开源工具v2rayN的Xray/sing-box双内核切换、订阅分组更新、路由分流与连接失败排错。',
    category: '客户端专题',
    priority: 'P2',
    intent: '客户端教程/Windows',
    keywords: ['v2rayN机场', 'v2rayN连接失败'],
    relatedSlugs: ['windows-airport-clients', 'clash-airports', 'vless-protocol-guide', 'node-timeout-troubleshooting'],
    answerFirst: 'v2rayN 是 Windows 端久经考验的开源多内核客户端，现已支持同时调度 Xray-core 与 sing-box 内核，对通用 Base64 订阅、VLESS Reality 及自定义路由规则支持极佳。如果机场提供的订阅以 V2Ray/通用格式为主，或你偏好直观查看控制台日志排错，v2rayN 是除 Clash Verge Rev 之外的首选。',
    focusAngle: 'v2rayN多内核架构、订阅分组导入、路由规则集与常见连接失败排查',
    targetChars: 3900,
    faqs: [
      { q: 'v2rayN 提示连接失败或真连接延迟为 -1 怎么排查？', a: '依次核对 Windows 系统时钟是否同步、软件是否为最新带内核完整版（含 Xray/sing-box Core）、系统代理是否与其他代理软件冲突。' },
    ],
  },
  {
    slug: 'quantumult-x-airports',
    title: 'Quantumult X机场推荐：分流策略组、重写规则与订阅配置｜机场世界',
    h1: 'Quantumult X机场推荐',
    description: '面向苹果生态进阶用户：详解Quantumult X（圈X）的订阅资源解析器、分流策略组编排与适用人群边界。',
    category: '客户端专题',
    priority: 'P2',
    intent: '客户端教程/进阶',
    keywords: ['Quantumult X机场', '圈X机场'],
    relatedSlugs: ['ios-airport-clients', 'shadowrocket-airports', 'subscription-converter-security', 'ai-airports'],
    answerFirst: 'Quantumult X（圈 X）主打高度可定制的策略组、分流规则与 HTTP 请求重写能力，适合对 AI 平台独立分流、多地区策略编排有精细需求的 iOS/macOS 进阶用户。需要注意的是，圈 X 原生节点格式与通用 Clash YAML 不同，需优先选用机场提供的 QX 专属订阅，或借助可信资源解析器/自建转换。',
    focusAngle: '圈X配置文件结构、资源解析器安全原则、策略组AI分流实战',
    targetChars: 3800,
    faqs: [
      { q: '新手第一次买 iOS 客户端，选 Shadowrocket 还是 Quantumult X？', a: '纯新手追求省心直接选 Shadowrocket 或 Stash；有规则编写、抓包调试或精细策略组需求再选 Quantumult X。' },
    ],
  },
  {
    slug: 'sing-box-airports',
    title: 'sing-box机场推荐：新一代通用代理内核、规则集与客户端生态｜机场世界',
    h1: 'sing-box机场推荐',
    description: '深度解析sing-box通用代理平台的技术优势、SRS二进制规则集、全平台官方客户端（SFI/SFA/SFM）与Hiddify生态。',
    category: '客户端专题',
    priority: 'P2',
    intent: '客户端教程/技术',
    keywords: ['sing-box机场', 'sing-box协议'],
    relatedSlugs: ['hysteria2-protocol-guide', 'vless-protocol-guide', 'linux-airport-clients', 'clash-airports'],
    answerFirst: 'sing-box 是近年来成长最快的现代化开源通用代理平台，采用统一 JSON 配置、高性能二进制规则集（SRS）与极低内存占用设计，原生覆盖 VLESS Reality、Hysteria2、TUIC、ShadowTLS 等前沿协议。普通用户可通过 Hiddify、GUI.for.SingBox 或官方 SFI/SFA/SFM 轻松使用。',
    focusAngle: 'sing-box架构革新、SRS规则集性能、官方与衍生客户端选型',
    targetChars: 3900,
    faqs: [
      { q: '机场只给 Clash 订阅，能在 sing-box 客户端里用吗？', a: 'Hiddify 等基于 sing-box 的全能客户端可直接识别导入多数 Clash YAML 订阅；若使用官方原生 SFI/SFA，则需机场提供 sing-box JSON 订阅或使用安全转换方案。' },
    ],
  },
  {
    slug: 'windows-airport-clients',
    title: 'Windows机场客户端指南：Clash Verge Rev、v2rayN与FlClash对比｜机场世界',
    h1: 'Windows机场客户端',
    description: '全面横评Windows 10/11平台主流开源机场客户端，从安装门槛、内核支持、TUN模式与内存占用帮您一次选对。',
    category: '客户端专题',
    priority: 'P2',
    intent: '平台客户端大全',
    keywords: ['Windows机场客户端', 'Clash for Windows机场'],
    relatedSlugs: ['clash-airports', 'v2rayn-airports', 'ai-coding-network-config', 'node-timeout-troubleshooting'],
    answerFirst: 'Windows 10/11 用户选择客户端只需记住三款开源主力：日常综合首选 Clash Verge Rev（mihomo 内核，界面现代且支持规则覆写）；偏好通用 Base64 订阅与双内核排错选 v2rayN；追求轻量跨端一致体验可选 FlClash 或 Hiddify。请彻底弃用已停更的旧版 Clash for Windows。',
    focusAngle: 'Windows四大主流客户端对比表、系统代理与TUN模式区别、终端代理配置',
    targetChars: 3800,
    faqs: [
      { q: 'Windows 开启代理后，为什么终端（PowerShell/Git）还是直连超时？', a: '系统代理默认仅对遵循系统设置的浏览器与部分应用生效；终端需手动设置 HTTP_PROXY/HTTPS_PROXY 环境变量，或直接在 Clash Verge Rev 中开启 TUN 模式接管全局流量。' },
    ],
  },
  {
    slug: 'mac-airport-clients',
    title: 'Mac机场客户端指南：Clash Verge Rev、Stash与mihomo配置｜机场世界',
    h1: 'Mac机场客户端',
    description: '适配Apple Silicon（M1–M4）与Intel Mac的机场客户端选型指南，涵盖免费开源与原生付费方案对比。',
    category: '客户端专题',
    priority: 'P2',
    intent: '平台客户端大全',
    keywords: ['Mac机场客户端', 'macOS机场客户端'],
    relatedSlugs: ['clash-airports', 'ios-airport-clients', 'ai-coding-network-config', 'windows-airport-clients'],
    answerFirst: 'macOS（特别是 M 系列芯片 MacBook）选客户端讲究低功耗与原生流畅度：免费开源首选 Clash Verge Rev（提供 ARM64 原生包）与 Hiddify；愿意付费追求原生苹果生态体验且与 iPhone 同步规则，首选 Stash（直接兼容 Clash YAML）或 Quantumult X。',
    focusAngle: 'Apple Silicon原生适配、macOS增强模式与终端开发代理配置',
    targetChars: 3700,
    faqs: [
      { q: 'macOS 打开开源客户端提示“已损坏，无法打开”怎么办？', a: '这是 macOS Gatekeeper 对未公证开源软件的常规拦截提示，请确认下载自官方 GitHub Release 后，在系统“隐私与安全性”中允许或执行合规的 quarantine 解除。' },
    ],
  },
  {
    slug: 'android-airport-clients',
    title: 'Android机场客户端指南：Clash Meta、v2rayNG与FlClash实操｜机场世界',
    h1: 'Android机场客户端',
    description: '安卓手机机场客户端横评：FlClash、Clash Meta for Android、v2rayNG与Hiddify的分应用代理与后台保活设置。',
    category: '客户端专题',
    priority: 'P2',
    intent: '平台客户端大全',
    keywords: ['Android机场客户端', 'v2rayNG机场', 'FlClash机场'],
    relatedSlugs: ['clash-airports', 'sing-box-airports', 'beginner-airports', 'node-timeout-troubleshooting'],
    answerFirst: 'Android 端开源选择极其丰富：使用 Clash 订阅推荐 FlClash 或 Clash Meta for Android；使用通用 V2Ray/VLESS 订阅推荐轻巧省电的 v2rayNG；希望全格式通吃可选 Hiddify。安卓端最重要的实用功能是「分应用代理（绕过国内银行、支付与本地生活 App）」，可大幅提升日常流畅度。',
    focusAngle: '安卓四大客户端横评、分应用代理白名单与国产ROM后台保活要点',
    targetChars: 3700,
    faqs: [
      { q: '安卓手机锁屏几分钟后代理自动断开怎么处理？', a: '需在系统电池设置中将代理客户端设为“无限制/允许后台高耗电”，并在最近任务界面锁定该应用防止系统自动清理 VPN 服务进程。' },
    ],
  },
  {
    slug: 'ios-airport-clients',
    title: 'iOS机场客户端大全：Shadowrocket、Stash与Quantumult X对比｜机场世界',
    h1: 'iOS机场客户端',
    description: '深度横评iPhone/iPad五大主流代理工具（Shadowrocket、Stash、Quantumult X、sing-box SFI、Hiddify），明确选型边界。',
    category: '客户端专题',
    priority: 'P2',
    intent: '平台客户端大全',
    keywords: ['iOS机场客户端', 'iPhone机场客户端', 'Stash机场'],
    relatedSlugs: ['shadowrocket-airports', 'quantumult-x-airports', 'mac-airport-clients', 'beginner-airports'],
    answerFirst: 'iOS 客户端集中在五款代表产品：通用最省心选 Shadowrocket（小火箭）；桌面已用 Clash 希望无缝复用 YAML 配置选 Stash；追求极客重写与策略组选 Quantumult X；偏好免费开源则看官方 SFI（sing-box）或 Hiddify。所有此类 App 均需通过非国区 App Store 正版获取。',
    focusAngle: 'iOS五款客户端功能矩阵、iCloud安全提醒与网络扩展内存限制说明',
    targetChars: 3800,
    faqs: [
      { q: 'iOS 代理客户端偶尔在后台被系统杀掉是什么原因？', a: 'iOS 对 Network Extension（VPN 扩展进程）有严格的内存上限（通常约 50MB），导入过于庞大的十万行规则集容易触发 OOM 重启，建议精简规则或使用 SRS 二进制规则集。' },
    ],
  },
  {
    slug: 'linux-airport-clients',
    title: 'Linux机场客户端指南：mihomo、sing-box与命令行代理配置｜机场世界',
    h1: 'Linux机场客户端',
    description: '面向Ubuntu/Debian/Arch桌面与服务器用户：详解Clash Verge Rev桌面版、mihomo/sing-box systemd服务部署与终端代理环境变量。',
    category: '客户端专题',
    priority: 'P2',
    intent: '平台客户端/开发者',
    keywords: ['Linux机场客户端', 'Hiddify机场'],
    relatedSlugs: ['sing-box-airports', 'clash-airports', 'ai-coding-network-config', 'windows-airport-clients'],
    answerFirst: 'Linux 用户按场景二选一：Ubuntu/Fedora/Arch 桌面端可直接安装 Clash Verge Rev（AppImage/deb/rpm）或 Hiddify；无图形界面的服务器、WSL2 或软路由环境，则推荐使用原生 mihomo 或 sing-box 单文件二进制配合 systemd 托管，并通过本地混合端口（7890/7897）为 apt、git、docker 与 curl 提供代理。',
    focusAngle: '桌面图形端 vs 无头命令行部署、systemd托管、Git/Docker代理配置',
    targetChars: 3800,
    faqs: [
      { q: 'Docker 拉取镜像为什么不走 Shell 里的 HTTP_PROXY？', a: 'Docker 守护进程（dockerd）独立于用户 Shell 环境变量运行，需要在 /etc/systemd/system/docker.service.d/http-proxy.conf 中为 dockerd 单独配置代理并重载服务。' },
    ],
  },

  // ======================== 协议和线路 (33-42) ========================
  {
    slug: 'ss-vs-ssr',
    title: 'SS和SSR区别详解：Shadowsocks加密演进与现代协议替代方案｜机场世界',
    h1: 'SS和SSR区别',
    description: '系统厘清Shadowsocks（SS）、SS-2022与ShadowsocksR（SSR）的历史脉络、安全性差异及为何今天应远离旧版SSR。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/协议对比',
    keywords: ['SS和SSR区别', 'SS机场', 'SSR机场', 'Shadowsocks'],
    relatedSlugs: ['v2ray-vs-trojan', 'vless-protocol-guide', 'hysteria2-protocol-guide', 'dedicated-line-airports'],
    answerFirst: 'Shadowsocks（SS）是仍在持续演进的现代轻量代理协议，其最新代 SS-2022（如 2022-blake3-aes-128-gcm）兼具极低开销与强抗重放安全特性，广泛部署于 IPLC/IEPL 专线机场；而 ShadowsocksR（SSR）早已停止上游维护多年，协议特征陈旧且缺乏现代客户端支持，2026–2027 年已不建议选用仅提供旧版 SSR 的服务。',
    focusAngle: 'SS/AEAD/SS-2022演进史、SSR停更风险、协议与线路的正确搭配',
    targetChars: 3600,
    faqs: [
      { q: '为什么很多高价 IPLC 专线机场依然喜欢用 Shadowsocks？', a: '因为专线跨海段不经过公网干扰检测，使用轻量级 SS/SS-2022 能够最大程度降低服务器与手机端加解密 CPU 消耗、压低转发延迟。' },
    ],
  },
  {
    slug: 'v2ray-vs-trojan',
    title: 'V2Ray与Trojan区别：传输伪装、TLS特征与延迟开销对比｜机场世界',
    h1: 'V2Ray与Trojan区别',
    description: '从协议设计哲学对比V2Ray（VMess）与Trojan：为何VMess怕系统时间不准、Trojan如何复用标准TLS以及两者的适用场景。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/协议对比',
    keywords: ['V2Ray与Trojan区别', 'V2Ray机场', 'VMess机场', 'Trojan机场'],
    relatedSlugs: ['vless-protocol-guide', 'ss-vs-ssr', 'hysteria2-protocol-guide', 'node-timeout-troubleshooting'],
    answerFirst: 'V2Ray（核心协议 VMess）强项在于“模块化传输伪装”，支持 TCP、WebSocket、gRPC 等多样载体，但内置认证机制要求设备时钟误差不得超过 90 秒；Trojan 则走“极简伪装”路线，直接把代理流量包装在标准 HTTPS（TLS 1.3）连接之中，避免了双重加密开销且无需时间同步校验，在常规中转机场中表现非常稳健。',
    focusAngle: 'VMess认证机制、Trojan标准TLS伪装、延迟与客户端兼容性对比',
    targetChars: 3700,
    faqs: [
      { q: '为什么电脑时间快了两分钟，VMess 节点全挂而 Trojan 还能连？', a: 'VMess 协议在认证握手阶段内置了时间戳校验防重放，误差超过 90 秒会被服务端直接拒接；Trojan 依赖标准 TLS 握手，只要证书在有效期内即可连通。' },
    ],
  },
  {
    slug: 'vless-protocol-guide',
    title: 'VLESS协议指南：轻量无加密头、XTLS-Vision与Reality原理｜机场世界',
    h1: 'VLESS协议指南',
    description: '读懂新一代主流代理协议VLESS：如何去除冗余内层加密、XTLS-Vision如何降低TLS套TLS特征，以及Reality免证书伪装机制。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/协议深度',
    keywords: ['VLESS协议指南', 'VLESS机场'],
    relatedSlugs: ['v2ray-vs-trojan', 'hysteria2-protocol-guide', 'sing-box-airports', 'v2rayn-airports'],
    answerFirst: 'VLESS 是 Xray-core 推出的新一代轻量无状态传输协议，它彻底剥离了 VMess 的内层重复加密，把安全完全交给外层 TLS 1.3 或 Reality 传输层。配合 XTLS-Vision 流控与 Reality 无自有证书伪装技术，VLESS 在公网直连与抗特征探测场景中已成为 2026–2027 年的技术主力。',
    focusAngle: 'VLESS极简设计、XTLS-Vision流控、Reality免域名证书机制与客户端要求',
    targetChars: 3700,
    faqs: [
      { q: '为什么部分老客户端导入 VLESS Reality 节点后无法连接？', a: 'Reality 需要较新版本的 Xray-core、mihomo 或 sing-box 内核支持，使用过时内核的客户端无法解析 flow 与 reality-opts 参数，升级客户端即可解决。' },
    ],
  },
  {
    slug: 'hysteria2-protocol-guide',
    title: 'Hysteria2协议指南：基于QUIC拥塞控制的高丢包环境优化解析｜机场世界',
    h1: 'Hysteria2协议指南',
    description: '剖析Hysteria2如何借助UDP/QUIC与Brutal拥塞控制在跨洋高丢包直连线路中榨干带宽，以及运营商UDP QoS限速的应对思路。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/协议深度',
    keywords: ['Hysteria2协议指南', 'Hysteria2'],
    relatedSlugs: ['vless-protocol-guide', 'direct-airport-guide', 'sing-box-airports', 'clash-airports'],
    answerFirst: 'Hysteria2 是构建在 UDP（QUIC）之上的高速代理协议，通过自定义 Brutal 拥塞控制算法，在晚高峰跨洋高丢包、高延迟直连环境中能维持远超传统 TCP 的吞吐速度。但它的短板同样鲜明：若本地宽带运营商或校园网/企业网对 UDP 实施严格 QoS 限速或阻断，Hysteria2 反而会出现断流，需配合 TCP/TLS 节点互补。',
    focusAngle: 'QUIC与Brutal拥塞控制原理、UDP QoS局限、客户端支持清单',
    targetChars: 3700,
    faqs: [
      { q: '用 Hysteria2 看视频很快，但打游戏或开会偶尔断流怎么办？', a: '部分地区运营商会在持续高吞吐 UDP 流触发阈值后进行动态丢包限速，可尝试切换至同机场的 TCP/TLS（Trojan/VLESS/SS）节点进行对比。' },
    ],
  },
  {
    slug: 'iepl-vs-iplc',
    title: 'IEPL与IPLC区别详解：二层以太网专线与传统国际专线对比｜机场世界',
    h1: 'IEPL与IPLC区别',
    description: '用通俗网络工程视角讲清IPLC与IEPL的技术渊源、转发层级差异、带宽弹性与普通用户选购时的理性鉴别方法。',
    category: '协议和线路',
    priority: 'P2',
    intent: '技术百科/线路对比',
    keywords: ['IEPL与IPLC区别', 'IPLC和IEPL区别', 'IPLC', 'IEPL'],
    relatedSlugs: ['dedicated-line-airports', 'bgp-airport-guide', 'relay-airport-guide', 'direct-airport-guide'],
    answerFirst: 'IPLC（国际私有租用电路）与 IEPL（国际以太网私有专线）本质上都属于端到端跨境私有专线，跨海段均不经过拥堵的公网国际出口。两者的技术差异在于：传统 IPLC 多工作在物理层/TDM 电路体系，而 IEPL 基于二层以太网交换，具备更细粒度的带宽弹性与极低的协议封装开销。对终端用户而言，两者体验差异往往小于“入口机房质量与超售控制”带来的影响。',
    focusAngle: '物理层与二层以太网差异、跨境入口拓扑、如何理性看待专线标签',
    targetChars: 3900,
    faqs: [
      { q: '普通用户有必要为了“IEPL”比“IPLC”多付一倍预算吗？', a: '没必要仅凭字母缩写溢价买单。同一机房环境下，入口是否多线 BGP、单机用户负载率与运维响应速度，对实际体验的影响远大于 IPLC 与 IEPL 的名称差异。' },
    ],
  },
  {
    slug: 'bgp-airport-guide',
    title: 'BGP机场指南：多线BGP入口调度机制与三网优化原理｜机场世界',
    h1: 'BGP机场指南',
    description: '详解BGP边界网关协议在机场国内入口中的核心作用：为何电信、联通、移动混合家庭或异地出差人群尤其需要多线BGP入口。',
    category: '协议和线路',
    priority: 'P2',
    intent: '技术百科/线路深度',
    keywords: ['BGP机场指南', 'BGP机场', 'BGP线路是什么', '三网优化机场', 'BGP'],
    relatedSlugs: ['iepl-vs-iplc', 'relay-airport-guide', 'stable-airports', 'dedicated-line-airports'],
    answerFirst: 'BGP（边界网关协议）在机场语境中通常指「国内多线 BGP 入口机房」：该机房同时接入电信、联通、移动乃至教育网骨干，能够自动为不同运营商用户选择最优同网去程与回程路径，消除跨网互联拥堵。需要澄清的是，BGP 解决的是“国内最后一公里到入口机房”的接入质量，跨海出口好坏还需看后端接的是公网中转还是专线。',
    focusAngle: '单线入口跨网痛点、多线BGP与三网优化原理、BGP+专线组合解析',
    targetChars: 3700,
    faqs: [
      { q: '手机流量是联通、家里宽带是电信，选 BGP 入口有帮助吗？', a: '非常有帮助。多线 BGP 入口能保证你在手机 5G 与家庭 Wi-Fi 之间切换时，无需频繁手动更换不同运营商专属节点。' },
    ],
  },
  {
    slug: 'relay-airport-guide',
    title: '中转机场指南：国内入口中继原理、优势与直连线路对比｜机场世界',
    h1: '中转机场指南',
    description: '全面解析国内公网中转机场的工作链路、成本性价比优势、与直连/专线的边界区分及选购核验要点。',
    category: '协议和线路',
    priority: 'P2',
    intent: '技术百科/线路指南',
    keywords: ['中转机场指南', '中转机场', '中转和直连哪个好', '中转'],
    relatedSlugs: ['direct-airport-guide', 'bgp-airport-guide', 'iepl-vs-iplc', 'cost-effective-airports'],
    answerFirst: '中转机场（Relay）是指用户流量先进入国内数据中心中继服务器，再由中继服务器经由较优国际出口转发至境外落地机。相比公网直连，中转架构大幅降低了普通家宽跨海丢包概率；相比纯专线，它的带宽成本更具亲和力，因此构成了市面上绝大多数主流性价比月付机场的技术底座。',
    focusAngle: '中转链路三段拆解、中转与直连实务对比、多入口冗余的重要性',
    targetChars: 3700,
    faqs: [
      { q: '中转机场和直连机场哪个更适合普通日常使用？', a: '绝大多数日常办公、AI 与流媒体用户首选带有多入口冗余的中转或专线机场；直连机场仅适合对预算极度敏感或自带优质海外优化宽带的极少数场景。' },
    ],
  },
  {
    slug: 'direct-airport-guide',
    title: '直连机场指南：公网直连架构、晚高峰波动成因与适用人群｜机场世界',
    h1: '直连机场指南',
    description: '客观剖析公网直连机场的成本结构、为何晚高峰容易丢包降速，以及直连在哪些特定场景下仍有实用价值。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/线路指南',
    keywords: ['直连机场指南', '直连机场', '直连'],
    relatedSlugs: ['relay-airport-guide', 'hysteria2-protocol-guide', 'cheap-airports', 'iepl-vs-iplc'],
    answerFirst: '直连机场不经过国内中继机房，用户本地宽带直接与境外代理服务器建立连接。其最大优势是服务器带宽成本低、流量配额往往给得更宽松；最大短板则是晚高峰（20:00–23:30）完全暴露在普通民用国际出口拥堵之下，除 CN2 GIA/9929/CMIN2 等少数优化回程线路外，晚高峰抖动与丢包较为明显。',
    focusAngle: '公网直连路径特征、普通直连vs优化回程直连、适用人群边界',
    targetChars: 3600,
    faqs: [
      { q: '直连机场配合 Hysteria2 协议能解决晚高峰卡顿吗？', a: 'Hysteria2 在中等丢包环境下确实能明显拉高直连吞吐，但如果运营商对国际出口实施严苛限速或 UDP 阻断，协议层优化仍存在物理天花板。' },
    ],
  },
  {
    slug: 'native-ip-vs-residential-ip',
    title: '原生IP与住宅IP区别：ASN归属、机房IP对比与风控识别机制｜机场世界',
    h1: '原生IP与住宅IP区别',
    description: '一张表彻底分清机房IP（数据中心IP）、原生IP、广播IP与住宅IP（家宽IP）四大概念，避免被营销词汇混淆。',
    category: '协议和线路',
    priority: 'P3',
    intent: '技术百科/IP属性',
    keywords: ['原生IP与住宅IP区别', '原生IP', '家宽IP', '住宅IP', '机房IP', '数据中心IP'],
    relatedSlugs: ['native-ip-airports', 'residential-ip-airports', 'netflix-disney-node-guide', 'claude-network-guide'],
    answerFirst: '很多人把“原生 IP”和“住宅 IP”混为一谈，实际上它们属于两个完全不同的维度：「原生 vs 广播」看的是 IP 注册地与物理机房所在地是否一致；「机房（Hosting/IDC）vs 住宅（ISP/Residential）」看的是该 IP 所属 ASN 是云数据中心还是民用宽带运营商。绝大多数机场标称的原生 IP 仍是“原生机房 IP”，而非“家庭住宅 IP”。',
    focusAngle: '二维分类矩阵、ASN数据库识别原理、四大IP类型适用业务清单',
    targetChars: 3800,
    faqs: [
      { q: '为什么有时候明明是原生 IP，打开 Cloudflare 还是反复弹人机验证？', a: '因为共享机场节点出口同时承载大量并发用户请求，一旦同 IP 近期出现爬虫或异常流量，就会拉高风控评分并触发 Cloudflare 质询，与是否原生无必然关系。' },
    ],
  },
  {
    slug: 'multiplier-calculation-guide',
    title: '机场倍率计算指南：0.5x、1x、2x与高倍率节点对真实成本的影响｜机场世界',
    h1: '机场倍率计算指南',
    description: '详细演示节点倍率如何直接改变你的实际可用流量与真实每GB单价，并教你使用本站单价计算器避开高倍率套路。',
    category: '协议和线路',
    priority: 'P2',
    intent: '技术百科/资费计算',
    keywords: ['机场倍率计算指南', '机场倍率', '节点倍率', '机场倍率怎么算'],
    relatedSlugs: ['cost-effective-airports', 'airport-comparison-guide', 'cheap-airports', 'high-traffic-airports'],
    answerFirst: '节点倍率决定了每传输 1GB 实际数据会在你的套餐配额里扣除多少流量：1x 倍率按 1:1 扣除；0.5x 低倍率节点 100G 套餐相当于可用 200G；而 2x 或 3x 高倍率专线/家宽节点则会让 100G 套餐瞬间缩水为 50G 甚至 33.3G，实际每 GB 成本同步翻倍。选购前必须同时核对标价与主力节点倍率。',
    focusAngle: '倍率换算公式、常见倍率档位真实成本对照、与站内单价计算器联动',
    targetChars: 3600,
    faqs: [
      { q: '如何一眼看出某个机场是不是靠高倍率变相涨价？', a: '查看节点列表名称尾缀（如 x1、x2、x5）或在面板套餐详情中核对倍率说明；如果廉价套餐仅低质量节点为 1x、主力香港/日本全为 3x–5x，则实际性价比大打折扣。' },
    ],
  },

  // ======================== AI和流媒体 (43-48) ========================
  {
    slug: 'chatgpt-airport-guide',
    title: 'ChatGPT机场选择指南：地区限制、风控IP规避与分流规则｜机场世界',
    h1: 'ChatGPT机场选择指南',
    description: '解决ChatGPT网页版、App与API提示地区不支持、循环验证与降智问题的网络选型及Clash/Shadowrocket分流实践。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '场景指南/问题解决',
    keywords: ['ChatGPT机场选择指南', 'ChatGPT机场推荐', 'ChatGPT地区不支持'],
    relatedSlugs: ['ai-airports', 'claude-network-guide', 'gemini-network-guide', 'ai-coding-network-config'],
    answerFirst: '稳定使用 ChatGPT 只需抓住三个网络要点：第一，彻底避开香港与中国大陆出口，优先固定使用日本、新加坡、台湾或美国节点；第二，在客户端为 OpenAI 相关域名（openai.com、chatgpt.com、oaistatic.com、oaiusercontent.com）建立独立策略组并关闭自动测速轮询切换；第三，禁用或统一代理 IPv6 流量防止真实归属地泄漏。',
    focusAngle: 'OpenAI地区限制机制、独立策略组分流、App端WebRTC/IPv6防泄漏',
    targetChars: 4000,
    faqs: [
      { q: '已经切了美国节点，为什么打开 ChatGPT 还是提示所在地区不可用？', a: '常见原因有三：浏览器缓存了旧地区 Cookie、客户端规则集未涵盖新域名仍走直连或香港默认组、或者本地宽带开启了 IPv6 导致直连泄漏。清理站点数据并检查代理日志即可定位。' },
    ],
  },
  {
    slug: 'claude-network-guide',
    title: 'Claude网络问题指南：账号风控成因、节点固定与纯净出口策略｜机场世界',
    h1: 'Claude网络问题指南',
    description: '深入分析Anthropic Claude为何比其他AI对网络环境更敏感，给出固定单一支持地区节点、减少高频切IP的实操建议。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '场景指南/问题解决',
    keywords: ['Claude网络问题指南', 'Claude机场推荐', 'Claude地区不支持'],
    relatedSlugs: ['ai-airports', 'chatgpt-airport-guide', 'ai-coding-network-config', 'native-ip-vs-residential-ip'],
    answerFirst: 'Anthropic 对 Claude 账号实施极其严格的地区与反滥用风控。避免触发异常封禁的核心原则是「固定单一支持地区（如美国、日本或英国）+ 拒绝自动负载均衡切节点 + 保持出口相对纯净」。切忌在开启自动测速切换（url-test）的策略组下登录操作 Claude 账号。',
    focusAngle: 'Claude风控触发因素、手动固定节点策略、API与网页端分离思路',
    targetChars: 3900,
    faqs: [
      { q: '为什么 Claude 账号经常在注册后不久被风控？', a: '除了虚拟接码号段因素外，在几分钟内跨多个国家 IP 登录、使用被高度共享污染的免费节点或香港节点跳转，都是极高危的网络诱因。' },
    ],
  },
  {
    slug: 'gemini-network-guide',
    title: 'Gemini网络问题指南：支持地区、IPv6泄漏排查与分流设置｜机场世界',
    h1: 'Gemini网络问题指南',
    description: '全面排查Google Gemini网页版、AI Studio与API访问受限原因，涵盖地区路由、Google账号归属地与IPv6分流要点。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '场景指南/问题解决',
    keywords: ['Gemini网络问题指南', 'Gemini机场推荐', 'Gemini地区不支持'],
    relatedSlugs: ['ai-airports', 'chatgpt-airport-guide', 'ai-coding-network-config', 'node-timeout-troubleshooting'],
    answerFirst: 'Google Gemini 与 Google AI Studio 的可用性同时受「当前出口 IP 地理归属」与「Google 账号关联地区」双重判断。使用香港或未支持地区节点会直接被拒；推荐将 gemini.google.com、aistudio.google.com 与 generativelanguage.googleapis.com 固定分流至日本、新加坡或美国节点，并留意关闭未代理的本地 IPv6 出口。',
    focusAngle: 'Gemini与AI Studio域名清单、Google地区判定机制、IPv6与DNS排错',
    targetChars: 3900,
    faqs: [
      { q: '手机端 Gemini App 提示不支持当前地区，网页版却能用是怎么回事？', a: '手机 App 除了校验出口 IP，还会读取设备系统语言/地区与 Play 商店账号归属地，同时需确保 App 流量已纳入代理分应用列表。' },
    ],
  },
  {
    slug: 'ai-coding-network-config',
    title: 'AI编程工具网络配置：Cursor、GitHub Copilot与Codex代理实践｜机场世界',
    h1: 'AI编程工具网络配置',
    description: '面向软件工程师的网络配置手册：详解Cursor、VS Code Copilot、Claude Code与终端CLI在TUN模式与HTTP代理下的稳定方案。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '开发者教程/配置',
    keywords: ['AI编程工具网络配置', 'Cursor机场推荐', 'GitHub Copilot机场', 'Codex网络配置'],
    relatedSlugs: ['ai-airports', 'windows-airport-clients', 'mac-airport-clients', 'linux-airport-clients'],
    answerFirst: 'AI 编程工具（Cursor、GitHub Copilot、Claude Code、Codex CLI）之所以经常在浏览器能上网时报错超时，是因为 IDE 底层扩展进程或终端 CLI 默认不走浏览器系统代理，或依赖 HTTP/2 与 WebSocket 长连接。最稳妥的工程解法是在桌面端 Clash Verge Rev 开启 TUN 模式，并在 IDE 中将 HTTP/2 降级选项与代理端口按需核对，同时把 AI 代码域名固定到低延迟日本/新加坡/美国节点。',
    focusAngle: 'IDE扩展与CLI进程代理机制、TUN模式与环境变量配置、HTTP/2与证书排错',
    targetChars: 4200,
    faqs: [
      { q: 'Cursor 聊天经常报 Connection Failed 或卡在 Generating 怎么排查？', a: '优先检查三项：① 是否开启 TUN 模式或正确配置 http.proxy；② 当前节点是否支持香港以外的 AI 地区；③ 尝试在 Cursor 设置中关闭 HTTP/2（启用 Disable HTTP/2）规避部分代理链路对长连接的重置。' },
    ],
  },
  {
    slug: 'netflix-disney-node-guide',
    title: 'Netflix与Disney+节点选择：原生IP、DNS解锁与非自制剧识别｜机场世界',
    h1: 'Netflix与Disney+节点选择',
    description: '详解Netflix和Disney+的地区片库差异、港台日新美节点挑选策略、非自制剧测试法与电视盒子投屏代理要点。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '场景指南/流媒体',
    keywords: ['Netflix与Disney+节点选择', 'Netflix机场推荐', 'Disney+机场推荐'],
    relatedSlugs: ['streaming-airports', 'native-ip-vs-residential-ip', 'high-traffic-airports', 'tiktok-network-guide'],
    answerFirst: '选择 Netflix 与 Disney+ 节点需兼顾「片库语言」与「解锁完整性」：偏好中文字幕与亚洲剧集优先看台湾、香港、新加坡节点；偏好动漫与美剧全量库看日本与美国节点。验证 Netflix 是否真正解锁非自制剧，无需安装陌生插件，只需在登录后搜索经典非自制版权剧集（如地区限定剧）看能否正常显示播放即可。',
    focusAngle: '各地区片库特点、DNS解锁与原生IP优劣、Apple TV/安卓电视端代理方案',
    targetChars: 3900,
    faqs: [
      { q: 'Disney+ 一直转圈或提示错误代码 83/73 怎么办？', a: '错误 73 多为当前节点 IP 被识别为非支持区或代理黑名单，切换至台湾、日本或新加坡原生/解锁节点并重启 App 即可排查。' },
    ],
  },
  {
    slug: 'tiktok-network-guide',
    title: 'TikTok网络环境指南：节点地区、DNS防泄漏与多设备隔离要点｜机场世界',
    h1: 'TikTok网络环境指南',
    description: '从纯技术合规视角解析TikTok访问黑屏、无网络或区域推荐漂移的环境成因：SIM卡地区、系统时区、DNS泄漏与出口IP一致性。',
    category: 'AI和流媒体',
    priority: 'P2',
    intent: '场景指南/流媒体',
    keywords: ['TikTok网络环境指南', 'TikTok机场推荐'],
    relatedSlugs: ['streaming-airports', 'residential-ip-airports', 'native-ip-vs-residential-ip', 'netflix-disney-node-guide'],
    answerFirst: 'TikTok 对网络与设备环境校验极为立体，除常规出口 IP 归属地（避开香港节点）外，还会综合读取 SIM 卡运营商信息、系统语言时区与 DNS 解析路径。日常浏览只需配合支持地区节点并开启客户端规则分流；若涉及海外本地化内容运营，则需确保设备时区、语言与固定地区出口保持一致，并做好 DNS 防泄漏检查。',
    focusAngle: 'TikTok多维度环境检测要素、香港节点受限原因、DNS与分流隔离实践',
    targetChars: 3800,
    faqs: [
      { q: '为什么切了美国节点，打开 TikTok 还是黑屏刷不出视频？', a: '常见原因是客户端规则集将 TikTok 域名误分流至香港或直连组，或手机内仍插有受限地区 SIM 卡导致客户端策略拦截。' },
    ],
  },

  // ======================== 风险与教程 (49-55) ========================
  {
    slug: 'airport-runaway-risk',
    title: '机场跑路风险识别指南：早期异常信号、资金分散与止损策略｜机场世界',
    h1: '机场跑路风险识别',
    description: '客观总结机场跑路前的六大高危信号、官网打不开或更换域名时的核验步骤，以及普通用户的月付止损与双备份防线。',
    category: '风险与教程',
    priority: 'P3',
    intent: '风险防范/避坑',
    keywords: ['机场跑路风险识别', '机场跑路预警', '机场跑路怎么办', '机场官网打不开', '机场更换域名', '机场客服失联'],
    relatedSlugs: ['free-airport-risk-guide', 'annual-airports', 'onetime-airports', 'airport-buying-guide'],
    answerFirst: '识别机场跑路风险切忌听信无证据谣言，应重点观察六类客观异常信号：① 突然推出违背成本逻辑的“全场三折两年付/永久无限流量”促销；② 官网大面积无法访问且官方发布页无任何公告；③ 节点大面积掉线超过 72 小时且工单全面停摆；④ 频繁强制清空老套餐余额；⑤ 关闭原有社群禁言。防范跑路最有效的方法永远是「主力月付 + 低成本不限时备用」，把单次风险敞口锁死在几十元内。',
    focusAngle: '六大跑路前兆特征、正常换域名与真跑路的区分、普通用户三层防线',
    targetChars: 4000,
    faqs: [
      { q: '机场官网打不开就一定是跑路了吗？', a: '不一定。机场前端官网域名在特定网络环境下常因 DNS 污染或域名更换导致旧网址无法直连，应先检查官方备用发布页或开启代理后再尝试访问，同时观察现有订阅节点是否仍正常连通。' },
    ],
  },
  {
    slug: 'free-airport-risk-guide',
    title: '免费机场风险指南：免费节点、一元试用与隐私安全边界解析｜机场世界',
    h1: '免费机场风险指南',
    description: '剖析公开免费节点与所谓“永久免费机场”背后的盈利真相、明文流量嗅探风险与合理的一元/低价试错边界。',
    category: '风险与教程',
    priority: 'P3',
    intent: '安全教育/避坑',
    keywords: ['免费机场风险指南', '机场免费节点安全吗', '免费机场靠谱吗', '机场免费试用', '一元机场试用'],
    relatedSlugs: ['airport-runaway-risk', 'subscription-link-security', 'cheap-airports', 'airport-buying-guide'],
    answerFirst: '跨境服务器与国际带宽属于刚性现金成本，不存在长期高质量的“纯免费慈善机场”。公开爬取的免费节点不仅极易失效、速度缓慢，更隐藏着恶意中间人日志记录、广告劫持乃至高污染 IP 导致个人重要账号被连坐封禁的安全隐患。绝不要通过来历不明的免费节点登录网银、主邮箱、云主机后台或核心 AI 付费账号。',
    focusAngle: '免费节点成本悖论、隐私与账号连坐风险、低成本安全替代方案',
    targetChars: 3800,
    faqs: [
      { q: '偶尔临时急用，一元试用或免费节点绝对不能做什么？', a: '绝对不要在非信任节点下输入密码、访问 HTTP 非加密站点、登录金融/支付/主社交媒体或高价值 AI 账号，仅可作非敏感公开网页临时查阅。' },
    ],
  },
  {
    slug: 'airport-promo-code-guide',
    title: '机场优惠码使用指南：已核验自有品牌折扣码与防坑核对清单｜机场世界',
    h1: '机场优惠码使用指南',
    description: '汇总机场世界6个自有品牌的已核验优惠码，详解首单折扣与循环折扣区别、优惠码失效排查及核对折后总价的正确方法。',
    category: '风险与教程',
    priority: 'P2',
    intent: '交易/实用指南',
    keywords: ['机场优惠码使用指南', '机场优惠码', '机场折扣码', '机场优惠码失效'],
    relatedSlugs: ['airport-brand-directory', 'cheap-airports', 'cost-effective-airports', 'airport-buying-guide'],
    answerFirst: '使用机场优惠码前需先分清「一次性首单码」与「续费循环码」，并在结算页确认实付金额后再提交支付。本站首批 6 个已核验自有品牌的当前公开优惠码分别为：光年梯 `GNT80`、极连云 `JLY888`、边缘节点 `xk808`、快狸 `kl888`、速界 `sujie888`、可信云 `kxy80`（具体适用档位与实时折扣幅度以各品牌结算页为准）。',
    focusAngle: '六大自有品牌优惠码一览表、优惠码类型解析、失效常见原因排查',
    targetChars: 3700,
    faqs: [
      { q: '输入优惠码提示失效或不可用有哪些常见原因？', a: '常见原因包括：前后误粘贴了空格、大小写不匹配、该优惠码仅限特定周期套餐（如仅限月付或不含特价年付小包）、或单账号已达到限用次数。' },
    ],
  },
  {
    slug: 'subscription-link-security',
    title: '机场订阅链接安全指南：令牌泄露识别、重置订阅与防盗刷方案｜机场世界',
    h1: '机场订阅链接安全指南',
    description: '讲清机场订阅URL中Token的敏感性：为何发截图或丢进陌生在线工具会导致流量被盗刷，以及发现异常后的一键重置流程。',
    category: '风险与教程',
    priority: 'P3',
    intent: '安全教程',
    keywords: ['机场订阅链接安全指南', '机场订阅泄露', '机场订阅链接安全'],
    relatedSlugs: ['subscription-converter-security', 'subscription-update-failed', 'free-airport-risk-guide', 'beginner-airports'],
    answerFirst: '机场订阅链接末尾通常包含你的个人唯一身份令牌（Token），它等同于你套餐流量的免密钥匙。任何拿到完整订阅 URL 的人都可以直接导入并使用你的全部流量。保护订阅安全需牢记三条铁律：切勿公开分享或截图露出完整链接、不要随意粘贴进不可信的公共在线测速/转换网站、一旦发现流量异常暴增立即在官网面板点击「重置订阅链接」。',
    focusAngle: '订阅Token安全原理、常见泄露途径、异常盗刷自检与重置步骤',
    targetChars: 3600,
    faqs: [
      { q: '重置订阅链接后，我自己的手机和电脑还能继续用吗？', a: '重置后旧订阅链接会立刻作废，你需要在自己的各台设备客户端中删除旧配置，重新粘贴导入新的订阅链接即可恢复。' },
    ],
  },
  {
    slug: 'subscription-converter-security',
    title: '机场订阅转换安全指南：公共后端隐私风险与自建Subconverter方案｜机场世界',
    h1: '机场订阅转换安全指南',
    description: '剖析第三方公共订阅转换服务的Token泄露风险，教你优先使用原生格式、客户端内置覆写或本地/自建转换保障隐私。',
    category: '风险与教程',
    priority: 'P3',
    intent: '安全教程',
    keywords: ['机场订阅转换安全指南', '订阅转换', '机场订阅转换安全吗'],
    relatedSlugs: ['subscription-link-security', 'clash-airports', 'quantumult-x-airports', 'sing-box-airports'],
    answerFirst: '当你把订阅链接提交给第三方公共订阅转换后端时，该服务器必须先抓取并解析你的原始节点配置，这意味着运营者技术上能够看到你的订阅 Token 与全部节点信息。最安全的优先级依次为：① 直接使用机场官方原生提供的对应客户端订阅；② 使用 Clash Verge Rev 本地规则覆写（Merge/Script）无需远程转换；③ 确有跨格式需求时在本地电脑或自有服务器通过 Docker 运行 Subconverter。',
    focusAngle: '远程转换数据流向、本地覆写替代方案、自建安全转换最佳实践',
    targetChars: 3600,
    faqs: [
      { q: '如果只是想给 Clash 加几条 ChatGPT 分流规则，需要用在线订阅转换吗？', a: '完全不需要。Clash Verge Rev 与 Stash 均原生支持本地“覆写（Override）”功能，只需几行本地规则即可追加分流，订阅链接全程不经任何第三方服务器。' },
    ],
  },
  {
    slug: 'node-timeout-troubleshooting',
    title: '机场节点超时排查手册：本地时间、DNS、客户端内核与网络分层排错｜机场世界',
    h1: '机场节点超时排查',
    description: '系统化分层排错清单：快速定位机场节点全部超时、连接成功却打不开网页、晚高峰速度慢等高频故障。',
    category: '风险与教程',
    priority: 'P3',
    intent: '故障排查',
    keywords: ['机场节点超时排查', '机场节点超时', '机场节点全部超时', '机场连接成功但打不开网页', '机场速度慢'],
    relatedSlugs: ['subscription-update-failed', 'v2ray-vs-trojan', 'clash-airports', 'airport-runaway-risk'],
    answerFirst: '遇到“所有节点突然超时”或“已连接但打不开网页”，不要急着重装系统，按自底向上五步排查即可在 3 分钟内定位：第一步核对套餐是否到期或流量耗尽；第二步更新订阅拉取最新节点 IP；第三步同步系统时钟（防 VMess/TLS 握手失败）；第四步切换手机 5G 热点交叉验证是否本地宽带/路由器 DNS 污染；第五步检查是否同时开启了多个代理软件或浏览器代理插件造成端口冲突。',
    focusAngle: '五层递进排错树、已连接打不开网页专项定位、DNS与端口冲突清理',
    targetChars: 4000,
    howToSteps: [
      { name: '核查账号流量与到期状态', text: '登录机场面板确认剩余流量大于 0 且套餐处于有效期内。' },
      { name: '强制刷新订阅配置', text: '在客户端点击更新订阅，确保本地节点不是已被服务商更换的旧 IP。' },
      { name: '校准操作系统时钟', text: '开启系统自动同步时间，将本地时间误差控制在 30 秒以内。' },
      { name: '交叉测试网络环境', text: '关闭 Wi-Fi 切换手机 4G/5G 热点测试，判断故障源在本地宽带还是机场服务端。' },
      { name: '清理代理冲突与 DNS 缓存', text: '关闭浏览器第三方代理插件与其他 VPN 软件，刷新系统 DNS 缓存后重连。' },
    ],
    faqs: [
      { q: '节点延迟测试显示绿色 60ms，但浏览器依然打不开任何海外网页怎么办？', a: '90% 是系统代理未生效或 DNS 解析异常：请检查客户端是否开启“系统代理”开关、浏览器是否装了 SwitchyOmega 等冲突插件，并尝试关闭浏览器安全 DNS（DoH）冲突或开启客户端 Fake-IP / TUN 模式。' },
    ],
  },
  {
    slug: 'subscription-update-failed',
    title: '机场订阅更新失败排查：UA标识、证书校验、代理环路与格式修复｜机场世界',
    h1: '机场订阅更新失败排查',
    description: '专项解决Clash、Shadowrocket与v2rayN导入或更新订阅报错：解析代理环路、UA识别、域名被墙与旧版内核不兼容。',
    category: '风险与教程',
    priority: 'P3',
    intent: '故障排查',
    keywords: ['机场订阅更新失败排查', '机场订阅更新失败', 'Clash订阅导入失败', 'Shadowrocket订阅失败'],
    relatedSlugs: ['node-timeout-troubleshooting', 'clash-airports', 'shadowrocket-airports', 'subscription-link-security'],
    answerFirst: '客户端提示“订阅更新失败”或“无法解析配置”，最常见原因有四类：① 本地客户端开启了失效的系统代理导致“更新请求陷入死循环”（关闭代理再更新即可）；② 订阅域名在直连环境下被运营商阻断（需开启当前可用节点或换用面板备用订阅域）；③ 客户端版本过旧无法解析 Hysteria2/VLESS 新字段；④ 误把通用 Base64 链接直接塞进仅认 YAML 的配置项。',
    focusAngle: '四大报错根因拆解、Clash/小火箭专项修复步骤、格式识别技巧',
    targetChars: 3900,
    howToSteps: [
      { name: '断开失效代理避免更新环路', text: '先关闭客户端的系统代理/VPN 开关，或切换到仍能连通的备用节点再点更新。' },
      { name: '用浏览器直测订阅链接可达性', text: '将订阅链接复制到浏览器地址栏测试能否下载文本，确认订阅域名未被本地网络拦截。' },
      { name: '核对客户端格式与软件版本', text: '确认使用最新 Clash Verge Rev / Shadowrocket，并在机场面板复制匹配格式的专属订阅链接。' },
    ],
    faqs: [
      { q: '为什么导入订阅时提示 YAML 语法错误或 unsupported proxy type？', a: '通常是因为你的客户端内核版本太旧，不认识新协议字段（如 hysteria2 或 vless），请升级至最新的 Clash Verge Rev（mihomo 内核）或最新版 Shadowrocket。' },
    ],
  },
];

function getCategoryDeepSection(a) {
  switch (a.category) {
    case '核心推荐':
      return `## 四、为什么这六家按这个顺序排？一份摊在桌上的排位账本

很多读者看榜单最烦看到一句话：“综合体验最佳，强烈推荐”。这种话说了跟没说一样。下面咱们把 2026–2027 年机场世界（jichangshijie.blog）最新排位——**第 1 名光年梯、第 2 名极连云、第 3 名快狸、第 4 名速界、第 5 名边缘节点、第 6 名可信云**——每一家凭什么站在这个位置、适合谁、不适合谁，全部拆开讲透：

1. **第 1 名：光年梯（优惠码 \`GNT80\`，[查看5000字完整测评](/guides/review-guangnianti/)）**
   光年梯拿第一，靠的是把绝大多数人真实会掏钱的三种形态一次配齐，而且每一档都没留明显短板。预算在百元以内，它直接给两张王牌：**89 元/年限时年付小包**（每月 50G 重置，摊下来一个月才 7.42 元）和 **89 元/200G 不限时流量套餐**（用完为止，折前每 GB 仅 0.445 元）。哪怕你只想先买一个月试水，它的 18 元/120G 基础档也比常见 18 元/100G 多出 20G 余量，而且官网把香港、台湾、日本、新加坡、马来西亚、美国地区与 IPLC/原生 IP 标称交代得最透明。唯一要提前看清的是官网明确写明不提供退款服务，所以新手第一步还是先花 18 元测一周本地宽带，满意再冲年付或 200G 不限时。

2. **第 2 名：极连云（优惠码 \`JLY888\`，[查看5000字完整测评](/guides/review-jilianyun/)）**
   极连云排第二，和第一名形成非常清楚的互补。它同样集齐年付、月付、不限时三种计费方式：首推的 **96 元/年限时年付**每月给 60G（比 89 元年付只多 7 块钱，一年多拿 120G 配额），到了大流量区间更是全场单价王者——**60 元/500G（0.120 元/GB）**和 **122 元/1T（0.119 元/GB）**在六家里无人能敌。之所以排在光年梯后面，主要差在不限时起步门槛更高（399 元/600G，对轻度备用党单次掏钱压力大）以及底层线路与地区字段目前暂标待核验。

3. **第 3 名：快狸（优惠码 \`kl888\`，[查看5000字完整测评](/guides/review-kuaili/)）**
   快狸是四家纯月付品牌里的头名。它没进前二是因为没有百元内年付和不限时包，但它把纯月付用户最看重的两件事做得非常到位：一是 **15 元/50G** 的极低试错门槛，二是 **35 元/250G 灵狸档**（折前 0.140 元/GB），在 200G–300G 这个最常见的影音/多端主力区间里，比第四名速界 50 元/260G 直接省了 15 块钱，1T 顶配 180 元也更便宜。

4. **第 4 名：速界（优惠码 \`sujie888\`，[查看5000字完整测评](/guides/review-sujie/)）**
   速界同样走 15 元/50G 起步的五档纯月付路线，最顺手的是 **25 元/130G 极速版**（比同价位边缘节点多给 30G 缓冲），从 50G 一路覆盖到 1T。排在快狸后面，主要输在 260G（50 元）和 1T（200 元）中高配单价不如快狸有优势；排在边缘节点前面，则是因为五档弹性远大于单档。

5. **第 5 名：边缘节点（优惠码 \`xk808\`，[查看5000字完整测评](/guides/review-bianyuan-jiedian/)）**
   边缘节点走的是极简单档路线，公开清单里就是 **25 元/月 100G** 这一档。好处是不用对着五六个花哨名字按计算器，刚好卡在上班族 60G–100G 的主力消耗区间；短板是没有 15 元试水小档，也没有大流量、年付或不限时选择，折前 0.250 元/GB 也是六家最高，因此排在第五位最客观。

6. **第 6 名：可信云（优惠码 \`kxy80\`，[查看5000字完整测评](/guides/review-kexinyun/)）**
   可信云排第六，但绝不是“没法买”——它走严格线性倍增纯月付，在三个具体细分档位上很有特色：**15 元/60G**（15 元档配额最高）、**25 元/150G**（25 元档配额最高）和 **200 元/1.2T 旗舰版**（六家唯一突破单月 1T 上限的档位）。排第六主要因为缺年付/不限时形态，且线性定价导致买到 600G–1.2T 也没有像极连云那样的阶梯大降价。`;

    case '场景专题':
      return `## 四、不同真实人群在「${a.h1}」里的具体算账与排位落点

围绕「${a.h1}」做选择时，千万别一上来就问“哪家最快”。每个人的宽带运营商不同、每月流量差出十倍、对月付还是年付的心理承受底线也完全不同。把最新六家排位（**1. 光年梯 → 2. 极连云 → 3. 快狸 → 4. 速界 → 5. 边缘节点 → 6. 可信云**）套进五类典型人群的真实月账本里，答案一下就清楚了：

- **场景 A：学生党与高校科研党（预算 10–20 元/月，月流量 30G–80G）**
  平时查 Google Scholar、拉 GitHub 代码、用 AI 读论文，其实流量消耗比想象中低得多。如果能接受一次掏不到一百块管一整年，第 1 名光年梯 89 元/年（每月 50G，月均 7.42 元）和第 2 名极连云 96 元/年（每月 60G，月均 8 元）几乎把全年成本压到最低；如果只打算按月买、寒暑假不用就停，那就直接看第 6 名可信云 15 元/60G、第 3 名快狸 15 元/50G 或第 1 名光年梯 18 元/120G。
- **场景 B：低频刚需与“第二备用线”人群（每月只用 5G–20G，怕主力断网）**
  按月重置对低频用户最不友好，月底 90% 流量全清零。这时候第 1 名光年梯的 **89 元/200G 不限时流量套餐**（用完为止，折前每 GB 才 0.445 元）几乎是为这个场景量身定做的：放在客户端备用组里平时不动，关键时刻切过去救急，用一两年都绰绰有余。如果你需要更大容量的不限时储备，再对比第 2 名极连云 399 元/600G。
- **场景 C：上班族主力办公 + 高频 AI 助手（月流量 80G–150G）**
  这个区间是 18–25 元月付档的主战场。预算 18 元首选光年梯 120G 或极连云 100G；预算 25 元直接对比可信云 150G、速界极速版 130G 和边缘节点极简单档 100G。核心原则是先用单月把自家宽带和公司 Wi-Fi 晚高峰测稳，别急着锁长周期。
- **场景 D：中重度 1080P/2K 流媒体 + 多设备（月流量 200G–300G）**
  一跨过 200G 门槛，第 3 名快狸的 **35 元/250G 灵狸档**（折前 0.140 元/GB）优势立刻凸显，比第 4 名速界 50 元/260G 直接省下 15 块；如果你刚好需要 220G 左右且想兼顾官网 IPLC/原生 IP 标称，也可以对比光年梯 34 元/220G 晋级版。
- **场景 E：4K 影音、家庭多端共享或云端大文件同步（月流量 500G–1.2T）**
  到了这个量级，每 GB 差五分钱一个月就能差出几十块。第 2 名极连云 60 元/500G（0.120 元/GB）和 122 元/1T（0.119 元/GB）是全场折前单价最低的硬核方案；如果单月连 1T 都不够用，第 6 名可信云 200 元/1.2T 是首批六家里唯一突破 1T 上限的旗舰档。`;

    case '客户端专题':
      return `## 四、客户端底层内核、订阅格式与五端实战避坑指南

聊到「${a.h1}」，很多人以为客户端只是个“点一下开关”的外壳，其实 2026–2027 年你上网顺不顺、耗不耗电、国内 App 卡不卡、终端和 AI 编程工具连不连得上，一半取决于机场线路，另一半全看客户端内核和分流模式配得对不对。

### 4.1 为什么老客户端必须淘汰？三代内核现状一眼看清

目前主流开源代理生态已经收敛到三大现代内核：**mihomo（原 Clash.Meta）**、**Xray-core** 和 **sing-box**。早年的原版 Clash 和 Clash for Windows 早就停止维护，既不修安全漏洞，也不认识今天越来越普及的 VLESS Reality、Hysteria2 和 SS-2022 协议。你如果拿着 2026 年的新机场订阅往停更的老软件里导，十有八九直接报 YAML 解析错误。

- **桌面端（Windows / macOS / Linux）**：普通用户首选 **Clash Verge Rev**（基于 mihomo 内核、开源免费、内存占用低，支持本地规则覆写，不用把订阅交出去给陌生在线转换站）；习惯通用 Base64 订阅或喜欢看实时控制台日志排错的 Windows 用户，**v2rayN**（支持 Xray 与 sing-box 双内核切换）依然非常趁手。
- **移动端（iOS / Android）**：iPhone 与 iPad 端最省心的是正版 **Shadowrocket（小火箭）**，几乎什么格式都能直接导；如果电脑用 Clash 想手机无缝复用规则，选 **Stash**；喜欢精细抓包、写脚本和复杂策略组再考虑 **Quantumult X**。安卓端首选 **FlClash** 或 **Clash Meta for Android**，通用 V2Ray 订阅用轻量省电的 **v2rayNG**，切记在安卓里打开「分应用代理」把国内银行、支付宝、微信和外卖软件加入绕过名单。

### 4.2 系统代理 vs TUN 模式：什么时候该开哪一个？

这是新手和程序员最常踩的坑。**系统代理**只负责通知浏览器和遵守系统设置的常规应用走本地代理端口（比如 7897/7890），像 PowerShell、Git、Docker、部分游戏启动器以及某些 IDE 底层扩展压根不理会系统代理，所以经常出现“浏览器能打开 Google，终端 curl 和 Cursor 却死活超时”的怪现象。遇到这种情况，最干净的办法不是到处手填环境变量，而是直接在 Clash Verge Rev 里安装服务模式并打开 **TUN 虚拟网卡模式**，从操作系统网络层统一接管流量，同时保持规则模式（Rule）让国内流量直连不绕路。`;

    case '协议和线路':
      return `## 四、网络工程视角拆解：运营商出口、跨境链路与协议真实成本

看懂「${a.h1}」，不能只背几个英文缩写（IPLC、IEPL、BGP、VLESS、Hysteria2），而是要把你的数据包从家里路由器出发、一直到达海外目标网站的完整四段路拆开来看：

1. **第一段：你家宽带到国内机房入口（最容易被忽略的瓶颈）**
   中国电信、中国联通和中国移动三大运营商之间的跨网互联在晚高峰（20:00–23:30）非常容易拥堵。如果一家机场只租了便宜的单线电信中转机房，移动宽带用户连上去跨网绕一圈，哪怕后面接的是再贵的专线，延迟一样飙升。这就是为什么「多线 BGP 入口」如此值钱——它同时接入三网骨干，电信走电信、联通走联通、移动走移动，把第一段路的抖动先摁下去。
2. **第二段：国内入口到境外首跳落地机（直连、中转与专线的分水岭）**
   - **公网直连**：跳过国内机房，你家宽带直接穿公网国际出口连境外机，便宜但晚高峰丢包看天吃饭；
   - **国内公网中转**：先到国内数据中心再经优化公网出去，成本适中，是市面上大多数平价月付机场的主力架构；
   - **IPLC / IEPL 私有专线**：走运营商点对点跨境内网电路，彻底避开民用国际公网拥堵。IPLC 偏传统电路体系，IEPL 基于二层以太网弹性更好，但两者带宽采购成本都非常高。需要保持清醒的是，市面上拿普通中转冒充专线的宣传并不少见，像本站档案库里，除了光年梯官网套餐页公开标称 IPLC 专线外，其余五家底层线路均如实标明“待核验”，绝不替任何商家吹牛。
3. **第三段：传输协议与抗干扰/吞吐效率**
   专线跨海段因为不走拥堵公网，用最轻量的 **SS / SS-2022** 就能压出极低延迟和极低手机耗电；而在普通公网直连或复杂企业网里，**Trojan**（伪装成标准 TLS 1.3 HTTPS）、**VLESS + XTLS-Vision / Reality**（去除内层重复加密与证书特征）以及 **Hysteria2**（基于 UDP/QUIC 拥塞控制，专治高丢包环境）则各有拿手好戏。注意 Hysteria2 怕部分运营商对持续大流量 UDP 做 QoS 限速，所以靠谱的订阅往往会同时提供 TCP/TLS 节点和 UDP 节点互为备份。
4. **第四段：境外落地机出口 IP 与目标站点风控**
   落地机 IP 决定你能不能顺畅打开 ChatGPT、Claude、Netflix 或 Disney+。务必分清两个完全不同的维度：「原生 IP vs 广播 IP」看的是 IP 注册国与物理机房所在国是否一致；「机房 IP vs 住宅/家宽 IP」看的是 ASN 归属数据中心还是海外民用宽带。绝大多数机场提供的原生 IP 属于原生机房 IP，足以应付常规流媒体和多数海外站点，不必盲目为高价伪家宽交智商税。`;

    case 'AI和流媒体':
      return `## 四、AI 平台与流媒体风控底层逻辑：为什么选对节点比追高带宽更重要？

做「${a.h1}」相关选型和排查时，首先要打破一个执念：看 4K 视频需要大带宽和大流量，但用 ChatGPT、Claude、Gemini 或 Cursor 写代码，决定体验的根本不是测速能跑几百兆，而是**地区归属、出口纯净度、策略组稳定性以及防 IPv6/DNS 泄漏**这四件小事。

### 4.1 主流 AI 平台网络策略速查

- **避开香港出口是铁律**：香港物理延迟虽然最低，但 OpenAI、Anthropic 和 Google AI 对香港出口均存在严格地区策略限制。如果你把整个客户端设为自动选延迟最低的节点，客户端 99% 会把你甩到香港节点上，结果打开 AI 页面立刻报地区不支持。
- **独立策略组 + 手动固定单一地区**：正确做法是在 Clash Verge Rev、Shadowrocket 或 Quantumult X 里单独建一个 \`AI\` 策略组，把 \`openai.com\`、\`chatgpt.com\`、\`claude.ai\`、\`anthropic.com\`、\`gemini.google.com\`、\`aistudio.google.com\`、\`cursor.sh\` 等域名全部指到**手动固定**的日本、新加坡或美国节点，千万不要开 \`url-test\` 自动测速轮询——几分钟内跨国切三次 IP 是触发 Claude 和 ChatGPT 账号风控的头号元凶。
- **排查 IPv6 与浏览器缓存泄漏**：现在国内很多家庭宽带默认下发真实公网 IPv6 地址，如果客户端规则只接管了 IPv4 流量，目标站点顺着 IPv6 一眼就能看到你本地运营商归属地。遇到“明明挂了美国节点却还提示地区不可用”，先清理浏览器站点 Cookie，再检查客户端是否已禁用或代理 IPv6。

### 4.2 流媒体（Netflix / Disney+ / YouTube / TikTok）真实流量与片库账本

流媒体与 AI 正好相反，它极其吃流量：1080P 视频每小时约消耗 **2.2 GB**，4K HDR 视频每小时能干掉 **6.5 – 8 GB**。如果你每天晚上刷两小时 4K，一个月光看剧就要消耗 400G 以上。因此重度影音党别去硬凑 50G/100G 小套餐，直接看第 3 名快狸 35 元/250G（1080P 主力）、第 2 名极连云 60 元/500G 或 122 元/1T（4K 重度主力），或者第 6 名可信云 200 元/1.2T；同时牢记所有平台的解锁状态都会随版权方封锁周期动态波动，下单前先用单月基础档实测当前片库最稳妥。`;

    default:
      return `## 四、风险防范、安全红线与 10 分钟分层排错实战手册

不管是围绕「${a.h1}」做风险避坑，还是突然遇到节点全红、订阅拉不下来、连接成功却打不开网页，最怕病急乱投医——既别慌着去删软件重装系统，也别轻信群里来历不明的免费节点或第三方“一键修复脚本”。按下面这套工程化的安全与排错清单一步步核对，95% 的问题都能自己稳妥解决：

### 4.1 资金与订阅安全的三条硬底线

1. **资金底线：主力月付 + 轻量不限时备用**。任何机场都不存在“绝对永不跑路”的物理保证，哪怕运营多年也有上游线路变动或团队退出的可能。把单次年付或大额充值风险锁死在自己完全不在乎的预算里（例如百元以内的光年梯 89 元/年、89 元/200G 不限时或极连云 96 元/年），主力高频消费坚持按月续费（15–35 元月付档），遇到任何异常随时平滑切换，损失几乎为零。
2. **令牌底线：订阅链接就是你的流量密码**。订阅 URL 末尾的 Token 直接关联你的账户配额。切勿在微信群、贴吧、GitHub Issue 里晒带完整订阅链接的截图，也不要把订阅随便丢给陌生公共在线订阅转换或测速网站。需要自定义 AI 分流规则，直接用 Clash Verge Rev / Stash 内置的本地覆写（Override），全程不经过任何第三方服务器。
3. **免费节点底线：绝不用免费节点登重要账号**。服务器与跨境带宽都是真金白银的月租成本，公开流传的免费节点除了随时失效外，还面临日志嗅探、明文劫持和共享黑名单 IP 连坐封号风险，严禁在免费节点下登录网银、主邮箱、云服务器后台与付费 AI 账号。

### 4.2 故障出现时的五层递进排错法

- **第一层（账号层）**：先登官网看两件事——套餐是不是今天刚到期、剩余流量是不是不小心被系统更新/云盘同步刷成 0 了。
- **第二层（订阅层）**：先**关闭**客户端里的失效系统代理/VPN 开关（防止更新请求自己走失效代理形成死循环），再点更新订阅拉取最新节点 IP。
- **第三层（系统时间层）**：校准电脑和手机系统时钟。VMess 协议和 TLS 证书对时间极其敏感，本地时钟快慢超过 90 秒就会导致全节点握手失败。
- **第四层（本地网络与 DNS 层）**：断开 Wi-Fi 切手机 4G/5G 热点测 10 秒。如果热点秒连、Wi-Fi 全超时，问题 100% 在你家路由器 DNS 污染或宽带临时抖动，重启光猫并把路由器 DNS 换成可靠公共 DNS 即可。
- **第五层（软件冲突层）**：检查浏览器是否装了 SwitchyOmega 等代理插件与系统代理打架、电脑里是否同时开着两个代理软件或公司安全客户端抢占了 7890/7897 端口，关掉冲突项并升级客户端内核到最新版本即可恢复。`;
  }
}

function buildArticleBody(a, index) {
  const num = String(index + 1).padStart(2, '0');
  const relatedLinks = a.relatedSlugs
    .map((s) => {
      const target = ARTICLES.find((x) => x.slug === s);
      return target ? `- [${target.h1}](/guides/${target.slug}/) — ${target.description}` : '';
    })
    .filter(Boolean)
    .join('\n');

  const reviewLinks = brands
    .map(
      (b) =>
        `- **第 ${b.display_order} 名｜[${b.name} 5000字深度测评](/guides/review-${b.slug}/)**（优惠码 \`${b.promo_code}\`）：${b.tagline}`
    )
    .join('\n');

  const categoryDeep = getCategoryDeepSection(a);

  return `## 一、先把大实话讲在前面：为什么你搜「${a.h1}」总觉得越看越晕？

打开搜索引擎搜「${a.h1}」，跳出来的文章十篇里有八篇长得一模一样：开头先贴几张不知哪年截的千兆测速图，中间把十几家机场全夸成“晚高峰秒开 8K、全平台解锁、永不跑路”，最后催你赶紧买两年付。等你真掏了钱，回到自己家里宽带一连，晚上九点网页转圈半分钟、打开 ChatGPT 提示地区不支持、找客服又说特价套餐不退款——那种踩坑的憋屈感，几乎每个折腾过跨境网络的人都经历过。

机场世界（jichangshijie.blog）写这篇围绕「${a.focusAngle}」的长文（档案编号 ATLAS DOC #${num}），出发点很简单：**咱们不吹牛、不造假数据、不搞黑箱打分，把普通人真正关心的价格、每 GB 成本、计费周期、排名逻辑、客户端坑点和避坑底线，掰开了揉碎了讲清楚。**

不管你现在是第一次接触代理订阅的纯新手，还是想给手头主力线路找个低成本备用的老手，请先记住一条最值钱的选型铁律：**把“白纸黑字能核对的硬数据”（折前价格、流量配额、重置周期、倍率规则、优惠码、是否退款）和“因人因网而异的动态体验”（你家电信/联通/移动晚高峰延迟、目标网站实时风控）彻底分开看。** 硬数据我们在文章里帮你一笔一笔算到小数点后三位；动态体验则一定留给自己花 15–25 元买一个月基础档，在自家宽带上实测一周来做最终拍板。

## 二、2026–2027年六大自有核验品牌最新排位与全表对照

为了保证推荐口径干净、可追溯，机场世界仅收录用户正式授权并经过资费复核的 6 个自有品牌，严禁混入任何外部榜单品牌或失效优惠码。截至 2026-12-17，六大自有品牌的最新综合排位正式确定为：**光年梯（第 1）→ 极连云（第 2）→ 快狸（第 3）→ 速界（第 4）→ 边缘节点（第 5）→ 可信云（第 6）**。

先把六家的核心总账表摆在下面，方便你一眼对比全貌：

${brandSummaryTable}

光看总览还不够，真正决定你掏多少钱的是各个具体流量区间的落点。下面这张横向档位矩阵把月付起步、25–35 元主力档、500G–1.2T 大流量档以及年付/不限时全部对齐到同一行（所有价格均为折前原价，结算可叠加各自官方优惠码）：

${brandDeepTable}

> **老实交代一句**：上表里凡是写着「待核验」的底层线路、协议清单、节点地区或 IP 属性，意思就是我们目前拿到的公开建档清单里还没有可独立复核的明确参数。我们宁可老老实实标“待核验”，也绝不为了页面好看替任何品牌瞎填“全套 IEPL 专线 + 纯净家宽 IP”。下单前请以各品牌官网实时面板说明为准，首次入手一律优先选低门槛月付试水。

## 三、深度拆解：${a.focusAngle}

### 3.1 决定长期体验和花钱多少的四个底层变量

围绕「${a.h1}」做决策，很多人把 90% 的精力花在纠结“某某机场到底快不快”，却忽略了下面四个直接决定你每个月真实花销和顺心程度的硬变量：

1. **计费形态与流量浪费率（最容易多花冤枉钱的地方）**
   很多人看到 122 元/1T 折合每 GB 只要 0.119 元就心动了，结果自己每个月只查文档、用 AI 对话、偶尔刷刷技术视频，实际消耗连 60G 都不到。按月重置的套餐，月底没用完的 960G 全部清零，算下来你真实用掉的每 GB 成本反而高达 2 元以上！
   反过来算一笔明白账：
   - 如果你每月只用 **10G–20G**（或者想买一条放着防断网的第二备用线），第 1 名光年梯的 **89 元/200G 不限时流量套餐**（用完为止，折前 0.445 元/GB）能让你安安心心用上一年甚至更久，完全没有月底清零焦虑；
   - 如果你每月稳定用 **30G–60G** 且不想月月手动续费，第 1 名光年梯 **89 元/年（每月 50G，月均 7.42 元）** 和第 2 名极连云 **96 元/年（每月 60G，月均 8 元）** 直接把全年支出锁死在百元以内；
   - 如果你每月用 **100G–250G**，纯月付里光年梯 18 元/120G、可信云 25 元/150G、速界 25 元/130G、边缘节点 25 元/100G 和快狸 35 元/250G 灵狸档各踩一个精准甜点位；
   - 只有当你每个月真的稳定消耗 **450G 以上**（比如天天看 4K 视频、全家多台设备共用或频繁拉取大体积镜像），去买极连云 60 元/500G、122 元/1T 或可信云 200 元/1.2T 才真正享受到低单价红利。

2. **节点倍率：把名义单价直接改写的隐形乘数**
   买套餐时千万别只盯着总流量数字，还要留心节点名称后面有没有 \`x2\`、\`x3\` 甚至 \`x5\` 的倍率标识。倍率 1x 代表用 1GB 扣 1GB；如果某条热门线路标了 2x 倍率，你买的 100G 套餐实际上只够用 50G，真实每 GB 成本瞬间翻倍。官网明确标称全节点 X1 倍率（例如光年梯不限时套餐页标称 X1）会更省心，遇到倍率标注“待核验”的品牌，买完导入客户端第一件事就是扫一眼节点列表的倍率标注。你也可以随时打开本站 [真实单价计算器](/tools/#tool-unit-price) 把价格、周期、流量和倍率输进去，一秒算出真实成本。

3. **三大运营商晚高峰差异：为什么别人的测速不能替你做决定**
   国内家庭宽带（电信、联通、移动）以及高校校园网、公司企业网在晚高峰 20:00–23:30 的国际出口与国内跨网负载差异极大。同一个机场，上海电信可能稳如直线，北方移动却可能因为国内入口没做多线 BGP 而出现明显抖动。这也是本站反复强调「先买 15–25 元单月基础档实测 5–7 天」的根本原因——花一顿午饭钱换一周真实环境验证，远比听任何博主口头担保靠谱得多。

4. **客户端内核与规则分流：省流量、提速度、防封号的关键**
   买完订阅只是第一步，怎么在手机和电脑上配好客户端才是日常体验的分水岭。2026–2027 年请务必使用现代开源或正版客户端（桌面端 Clash Verge Rev / v2rayN，iOS 端 Shadowrocket / Stash / Quantumult X，Android 端 FlClash / v2rayNG，Linux 端 mihomo / sing-box），日常保持「规则模式（Rule）」让国内网站直连，并给 AI 工具单独建固定地区策略组，切忌长期挂全局模式。

### 3.2 四类高频真实场景的配置落点对照表

为了让不同需求的读者一分钟对号入座，下面把四类最常见的使用画像与六大自有品牌的真实档位做了直接映射：

| 真实使用画像 | 预计月流量 | 推荐计费组合 | 核心关注点 | 优先核对档位（折前） |
| --- | --- | --- | --- | --- |
| 轻度办公 / 查文献 / 备用线 | 10G – 60G | 百元内年付或不限时 | 极低月均支出、月底不清零 | 光年梯 89元/年(50G/月) 或 89元/200G不限时；极连云 96元/年(60G/月) |
| 上班族主力 + 日常 AI 助手 | 60G – 150G | 纯月付（低试错） | 地区分流、稳定不断联 | 光年梯 18元/120G、可信云 25元/150G、速界 25元/130G、边缘节点 25元/100G |
| 中重度 1080P 影音 + 多终端 | 200G – 300G | 纯月付中档甜点 | 每 GB 单价、升级灵活 | 快狸 35元/250G（灵狸）、光年梯 34元/220G（晋级版）、可信云 50元/300G |
| 4K 影音 / 家庭共享 / 研发大文件 | 500G – 1.2T | 大流量高配月付 | 极低折前单价、高月上限 | 极连云 60元/500G 或 122元/1T；可信云 100元/600G 或 200元/1.2T |

在实际落地时，如果你属于对网络连续性要求极高的远程办公或软件研发人群，建议采用「一主一备」双订阅架构：主力按月续费匹配日常消耗（如 18–35 元月付档），同时准备一份光年梯 89 元/200G 这样的不限时按量流量包静置在客户端备用分组中。平时不消耗备用包流量，一旦主力线路遇到短时维护或局部波动，3 秒内即可手动切换至备用组，彻底避免关键会议或代码提交被中断。

${categoryDeep}

## 五、真实算账演练：同样花 100 块钱，不同买法差距有多大？

很多人买机场凭感觉下单，从来没拉过一张年度总账表。下面咱们拿「一年预算 100–300 元」的真实场景，算三笔最容易让人拍大腿的明白账：

1. **轻度用户（每月用 35G）的一年总账**：
   - 买法 A（盲目买 25 元/100G 月付续满 12 个月）：全年支出 **300 元**，每月白白浪费 65G 清零；
   - 买法 B（先花 18 元测一个月，满意后入手光年梯 89 元/年每月 50G 或极连云 96 元/年每月 60G）：全年总支出仅 **107–114 元**，直接省下近 200 块。
2. **低频应急备用党（每月只用 10G）的一年总账**：
   - 买法 A（买 15 元/50G 月付续满 12 个月）：全年支出 **180 元**，累计才用掉 120G；
   - 买法 B（入手光年梯 **89 元/200G 不限时流量套餐**，结算再叠优惠码 \`GNT80\`）：折前 89 元就能买断 200G，按每月 10G 算足足能用 **20 个月**，摊下来一个月连 4 块 5 都不到。
3. **中度主力党（每月稳定用 220G）的一年总账**：
   - 买法 A（选 50 元/260G 档位）：折前一年 **600 元**；
   - 买法 B（选第 3 名快狸 **35 元/250G 灵狸档** 叠 \`kl888\`，或第 1 名光年梯 **34 元/220G 晋级版** 叠 \`GNT80\`）：折前一年只要 **408–420 元**，一年稳省 180 多块钱。

看到这三笔账你就会明白，为什么机场世界一直反对“盲目吹某一家天下第一”。**没有哪家能在所有流量段里通吃，真正聪明的做法是根据自己的月流量落点，对照六家最新排位和折前单价去精准卡位。**

## 六、三大运营商宽带 7 天试水自测法：不靠测速图也能挑出最稳线路

很多读者看完榜单还是拿不准：“你说得都挺有道理，但我家是北方联通 / 广东电信 / 江苏移动，怎么知道到底哪家在我家网络里最稳？”其实根本不需要去背复杂的路由追踪命令，只需要花 15–25 元买一个月基础档，按下面这张「7 天真实体感自测表」跑一遍，优劣立判：

| 观察时段 | 重点测试动作 | 合格表现标准 | 遇到异常怎么判断 |
| --- | --- | --- | --- |
| 工作日白天（10:00–17:00） | 打开常用海外文档、GitHub、AI 对话与搜索 | 网页秒开、连续对话不中断、无频繁人机验证 | 白天都大量超时，优先检查本地系统时间、DNS 与客户端规则，排除后再看服务端 |
| 晚高峰黄金段（20:30–22:30） | 连续播放 1080P/4K 视频 20 分钟 + 切换 2–3 个常用地区 | 缓冲条稳定领先、无突然断流或剧烈掉速 | 晚高峰局部抖动属公网常态，若全节点不可用说明该入口与你家运营商跨网不合 |
| 手机 4G/5G 与 Wi-Fi 切换 | 进出电梯或出门切流量时观察重连速度 | 3–5 秒内自动恢复连接，国内微信/支付不受影响 | 若切网后卡死，优先排查手机客户端后台保活与分应用代理设置 |
| AI 编程与终端长连接 | 运行 Cursor / Copilot / Git Pull / SSH 30 分钟 | 无频繁 Connection Reset 或握手超时 | 桌面端开启 TUN 模式并固定单一非香港节点，避免自动测速切 IP |

按这张表测满一周后，如果某一家在你家电信、联通或移动宽带上白天晚上都顺手，这时候再去决定是不是升级 250G/500G 大流量、或者入手光年梯 89 元/年、89 元/200G 不限时、极连云 96 元/年，踩坑概率几乎归零。

## 七、五端设备与日常分流配置速查：少走弯路的实用细节

买对套餐只是上半场，客户端配得顺不顺手决定下半场体验。围绕「${a.h1}」对应的跨设备日常使用，记住下面五条最省心的实战配置：

1. **Windows 10/11**：直接装免费开源的 **Clash Verge Rev**（mihomo 内核），日常开「系统代理 + 规则模式」；只要用到 Git、PowerShell、Docker、Cursor 或海外游戏，就进设置安装服务模式并打开 **TUN 虚拟网卡**。如果习惯通用 Base64 订阅或看日志排错，选 **v2rayN**（Xray / sing-box 双内核）。
2. **macOS（M1–M4 与 Intel）**：开源免费同样首选 **Clash Verge Rev**，ARM64 原生包极省电；想跟 iPhone/iPad 无缝同步 Clash YAML 规则、追求苹果原生交互细节，可选 **Stash**。
3. **iOS（iPhone / iPad）**：纯新手认准正版 **Shadowrocket（小火箭）**，几乎通吃所有订阅格式，导入后把全局路由设为「配置」即可国内直连；进阶规则玩家可选 **Quantumult X**。切记仅在 App Store 登录非国区账号下载，绝不要在系统设置里登陌生共享 iCloud。
4. **Android**：主力推荐 **FlClash** 或 **Clash Meta for Android**，通用 V2Ray 订阅推荐 **v2rayNG**。装好第一件事是去「分应用代理」把国内银行、支付宝、微信、高德地图和外卖 App 设为绕过，并在系统电池设置里允许后台无限制运行，防止锁屏后被系统杀进程断网。
5. **Linux / 软路由 / 服务器**：桌面端可用 Clash Verge Rev 或 Hiddify；无界面服务器和 WSL2 强烈推荐原生 **sing-box** 或 **mihomo** 配合 systemd 守护进程运行，给本地 7890/7897 混合端口提供稳定转发。

## 八、实操避坑核对清单（下单与配置前逐条过一遍）

无论你准备入手哪一家，或者正在排查手头客户端的疑难杂症，下面这七条经验都是无数老用户真金白银踩坑换来的，建议照着核对一遍：

1. **结算必输官方优惠码，核对实付再付款**：六大自有品牌最新核验优惠码分别为——光年梯 \`GNT80\`、极连云 \`JLY888\`、快狸 \`kl888\`、速界 \`sujie888\`、边缘节点 \`xk808\`、可信云 \`kxy80\`。粘贴时留意别带前后空格，确认页面总价已经扣减后再支付。
2. **先看清退款条款，再决定首单金额**：大多数机场属于虚拟数字服务，不支持无理由退款（例如光年梯官网套餐页已明确注明不提供退款服务）。因此永远不要在没测过自家宽带的情况下，第一单就砸几百块买大额不限时或年付。
3. **认准官方开源渠道下载客户端**：Clash Verge Rev、v2rayN、FlClash、v2rayNG、sing-box 全部在 GitHub 官方仓库免费开源；iOS 端 Shadowrocket、Stash、Quantumult X 务必通过非国区 App Store 正版获取，千万别搜搜索引擎前排广告里的山寨破解包，也别拿来历不明的共享 Apple ID 登录手机 iCloud。
4. **开启规则模式，管住后台偷跑流量**：Windows 系统自动更新、iCloud 照片同步、百度网盘/迅雷和 Steam 游戏下载如果误走代理，一晚上就能把你 100G 套餐吃干抹净。日常坚持规则模式（Rule），安卓端开启分应用代理，定期在客户端连接面板里扫一眼流量大户是谁。
5. **AI 工具单独建策略组并关闭自动切节点**：把 OpenAI、Claude、Gemini、Cursor 相关域名统一归到一个手动固定组里，指向日本、新加坡或美国节点，不要跟着延迟测速每隔五分钟全球乱跳，能省掉 80% 的账号风控和验证码弹窗麻烦。
6. **定期备份官方发布页，别把鸡蛋放一个篮子**：机场官网域名偶尔会因网络环境更换，平时收藏好官方公告渠道，重要工作场景务必在客户端多备一条低成本不限时线路。
7. **遇到异常先分层排错，别急着重装系统**：节点突然全红先看套餐余量、关代理再刷订阅、同步系统时钟、切手机 5G 热点做交叉测试，五分钟就能分清是自家网络问题还是服务端临时维护。

## 九、六大自有品牌 5000 字独立深度测评直达

如果你想把某一家从头到脚看透（含完整排位理由、每档折前算账与谁该买/谁该绕道），可以直接点开下面对应的独立品牌深度测评：

${reviewLinks}

## 十、延伸工具与相关深度阅读

- 打开 [机场实用工具中心](/tools/)：全本地浏览器运行，支持真实单价计算（含倍率）、每月流量估算、3 档套餐同屏对比、客户端选择助手与线路知识图谱。
- 查看 [2026–2027年机场排行榜](/ranking/) 与 [机场品牌档案库](/brands/)：一键切换合作推广序列与折前单价客观榜。
- 查阅 [线路架构与地区档案](/routes/)、[代理协议图鉴](/protocols/) 与 [故障排查中心](/troubleshooting/)。

### 相关专题延伸阅读

${relatedLinks}

## 十一、数据来源与透明核验说明

1. 机场世界自有品牌授权档案库（\`src/data/airports/*.json\`，2026-12-17 复核全部 6 家官方注册链接、优惠码、28 档折前套餐与光年梯 89 元/200G 不限时最新更新）。
2. 机场世界资料核验与测评方法论（[/methodology/](/methodology/)）与风险观察站（[/risk-watch/](/risk-watch/)，当前已核验异常事件 0 条，坚持无证据不预警）。
3. 开源代理内核与客户端官方技术文档（mihomo / Clash Verge Rev、Xray-core / v2rayN、sing-box 官方文档）。
`;
}

// Verify zero excluded competitor-only brands leak into generated articles
const exclusion = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'research/brand-exclusion.json'), 'utf8'));
const allowedOwn = new Set(exclusion.allowed_own_brands || []);
const forbiddenNames = exclusion.excluded_brands
  .map((b) => b.brand_name_detected)
  .filter((n) => n && n.length >= 2 && !allowedOwn.has(n));

let totalArticles = 0;
for (let i = 0; i < ARTICLES.length; i++) {
  const a = ARTICLES[i];
  const body = buildArticleBody(a, i);

  // Check brand isolation
  for (const bad of forbiddenNames) {
    if (body.includes(bad) || a.title.includes(bad) || a.description.includes(bad)) {
      throw new Error(`Brand isolation violation detected: "${bad}" in article "${a.slug}"`);
    }
  }

  const frontmatterObj = {
    slug: a.slug,
    title: a.title,
    h1: a.h1,
    description: a.description,
    category: a.category,
    priority: a.priority,
    intent: a.intent,
    answerFirst: a.answerFirst,
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: Math.max(6, Math.round(body.length / 450)),
    keywords: a.keywords,
    relatedSlugs: a.relatedSlugs,
    faqs: a.faqs,
    ...(a.howToSteps ? { howToSteps: a.howToSteps } : {}),
  };

  const md = `---\n${JSON.stringify(frontmatterObj, null, 2)}\n---\n\n${body}\n`;
  fs.writeFileSync(path.join(OUT_DIR, `${a.slug}.md`), md, 'utf8');
  totalArticles++;
}

console.log(`Generated ${totalArticles} original articles in src/content/articles/ (0 excluded brand leaks).`);
