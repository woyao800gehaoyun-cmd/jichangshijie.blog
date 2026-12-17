# 参考网站 SEO 与内容集群分析（jichangu.wiki）

> 研究日期：2026-12-17｜研究对象：jichangu.wiki（公开页面元数据、结构化数据、Sitemap 与信息架构）

## 1. 技术 SEO 观察

- **Robots 策略**：开放主流搜索引擎（Google、Bing、百度等）与 AI 检索爬虫（GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot），屏蔽 `/go/` 跳转路径。
- **Sitemap 拆分**：采用 `sitemap.xml` 索引文件拆分 `sitemap-main.xml`、`sitemap-reviews.xml`、`sitemap-guides.xml`，便于分模块监测收录。
- **结构化数据分布**：Organization (126页)、WebSite (126页)、BreadcrumbList (125页)、FAQPage (124页)、Article (60页)、WebPage (35页)、CollectionPage (28页)、ItemList (20页)、ImageObject (18页)、Dataset (1页)
- **Canonical 与元信息**：单页独立 Title、Description、Canonical、Open Graph 及 `og:updated_time`，404 页明确 `noindex, follow`。

## 2. 搜索意图与内容集群拆解

参考站通过「核心推荐 + 预算/线路/场景专题 + 客户端中心 + 协议百科 + 故障排查 + 风险预警 + 工具与方法论」构建完整搜索意图闭环：

1. **商业调查层（P0–P1）**：机场推荐、梯子推荐、排行榜、便宜/性价比/稳定/专线/月付/不限时/家宽/老牌/新手。
2. **垂直场景层（P2）**：AI上网（ChatGPT/Claude/Gemini/Cursor）、流媒体（Netflix/Disney+/TikTok）、多设备与办公。
3. **客户端与教程层（P2）**：Clash Verge Rev / mihomo、Shadowrocket（小火箭）、v2rayN、Quantumult X、sing-box 及五端（Win/Mac/iOS/Android/Linux）指南。
4. **知识百科与故障层（P3）**：SS/SSR/VMess/VLESS/Trojan/Hysteria2 协议、IPLC/IEPL/BGP/中转/直连线路、节点倍率、原生IP与住宅IP、节点超时与订阅更新失败排查、跑路预警与优惠码防坑。

## 3. 本项目（jichangshijie.blog 机场世界）差异化策略

- **品牌彻底隔离**：已提取并隔离参考站 37 个品牌至 `research/brand-exclusion.json`，本项目 100% 仅收录用户授权的 6 个自有品牌（光年梯、极连云、边缘节点、快狸、速界、可信云）并支持未来无限扩展。
- **视觉范式差异化**：完全摒弃传统评测模板，打造「世界地图集 × 探索杂志 × 数字档案馆」视觉体系（国际蓝 #2546E8 + 荧光柠檬黄 #D9F45B + 地图纸白 #F5F1E8 + 碳墨黑 #202127 + 朱红 #FF6A50）。
- **诚实透明的数据准则**：不编造测速、延迟、解锁率与跑路记录；明确区分「合作推广排序」与「客观折前单价/配额数据排序」；缺失字段统一标注「待核验」。
- **互动体验升级**：提供可缩放/拖动/图层切换的世界线路地图、真实浏览器端工具中心（真实单价计算器、月度流量估算器、多套餐对比器、客户端选择助手、线路知识图谱、单位与倍率换算器）及 Pagefind 中文全文检索（Ctrl+K）。