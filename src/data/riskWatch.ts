export interface RiskIncident {
  id: string;
  date: string;
  brand: string;
  severity: '观察' | '警示' | '高风险';
  status: string;
  summary: string;
  evidenceSource: string;
}

export interface SiteUpdateRecord {
  date: string;
  version: string;
  scope: string;
  changes: string[];
}

/**
 * 风险观察站严格遵循“无核验不编造”原则：
 * 仅收录经过真实核验的异常事件；当前首批 6 个自有品牌暂无经过核验的跑路、失联或大规模异常事件，
 * 因此数组保持为空，并在页面明确展示“暂无已核验异常事件”，绝不虚构跑路预警。
 */
export const VERIFIED_RISK_INCIDENTS: RiskIncident[] = [];

export const SITE_UPDATES: SiteUpdateRecord[] = [
  {
    date: '2026-12-17',
    version: 'V1.0',
    scope: '机场世界全站首版上线与档案库建档',
    changes: [
      '完成 6 个用户授权自有品牌（光年梯、极连云、边缘节点、快狸、速界、可信云）独立 JSON 档案建档与 28 档折前套餐校验。',
      '完成参考站（jichangu.wiki）126 个公开页面信息架构研究，并将 37 个参考站评测品牌隔离至 research/brand-exclusion.json，零导入本项目。',
      '上线世界探索地图集互动地图（支持缩放、拖动、图层切换与真实收录地区绑定）及 6 项本地浏览器实用工具。',
      '发布 55 篇全原创中文深度指南、场景专题、客户端教程、协议线路百科与故障排查手册。',
      '完成 Bing / Google 结构化数据（JSON-LD）、分模块 Sitemap、IndexNow 推送脚本、索引日志与 Pagefind 中文全文检索配置。',
    ],
  },
];
