export interface AtlasRegion {
  id: string;
  name: string;
  enName: string;
  code: string;
  lat: string;
  lon: string;
  svgX: number;
  svgY: number;
  verifiedInBrands: boolean;
  networkRole: string;
  typicalLatencyNote: string;
  commonUseCases: string[];
  knowledgeSummary: string;
  relatedGuide: string;
}

export const ATLAS_REGIONS: AtlasRegion[] = [
  {
    id: 'hk',
    name: '香港',
    enName: 'Hong Kong',
    code: 'HKG',
    lat: '22.32° N',
    lon: '114.17° E',
    svgX: 735,
    svgY: 258,
    verifiedInBrands: true,
    networkRole: '华南近距核心枢纽 / IPLC 常见首跳落点',
    typicalLatencyNote: '地理距离中国大陆最近，常规跨境链路物理往返时延最低（具体表现以本地运营商为准）',
    commonUseCases: ['高频网页浏览与文档同步', '港台流媒体库访问', '低延迟开发协作与 SSH'],
    knowledgeSummary:
      '香港是亚洲海缆与跨境专线最密集的交汇点之一。需注意部分 AI 平台（如 OpenAI/Claude）对中国香港出口存在地区策略限制，使用 AI 工具时通常需通过规则分流至日本、新加坡或美国节点。',
    relatedGuide: '/guides/iepl-vs-iplc/',
  },
  {
    id: 'tw',
    name: '台湾',
    enName: 'Taiwan',
    code: 'TPE',
    lat: '25.03° N',
    lon: '121.57° E',
    svgX: 758,
    svgY: 248,
    verifiedInBrands: true,
    networkRole: '华语流媒体与东亚低延迟节点区',
    typicalLatencyNote: '华东与东南沿海连接跳数较短，兼具低延迟与中文内容库优势',
    commonUseCases: ['中文流媒体内容（Netflix/Disney+ 台湾区）', '支持台湾地区的 AI 助手服务', '东亚日常办公分流'],
    knowledgeSummary:
      '台湾地区出口常用于访问中文区流媒体与部分对香港受限的海外 AI 服务。选购时应区分原生 IP 与广播 IP，具体归属以实际出口检测结果为准。',
    relatedGuide: '/guides/netflix-disney-node-guide/',
  },
  {
    id: 'jp',
    name: '日本',
    enName: 'Japan',
    code: 'NRT / KIX',
    lat: '35.68° N',
    lon: '139.65° E',
    svgX: 805,
    svgY: 212,
    verifiedInBrands: true,
    networkRole: '东亚国际出口大带宽枢纽（东京/大阪）',
    typicalLatencyNote: '华东、华北直连与中转普遍延迟较低，国际带宽冗余充裕',
    commonUseCases: ['ChatGPT / Claude / Gemini 等 AI 工具常用分流区', '日区动漫流媒体与游戏商店', 'GitHub / Docker / 海外源码仓库拉取'],
    knowledgeSummary:
      '日本东京与大阪机房接入了大量跨太平洋海缆与优质 IX 交换中心，是兼顾延迟、带宽与 AI 平台地区可用性的主力出口区域。',
    relatedGuide: '/guides/ai-airports/',
  },
  {
    id: 'sg',
    name: '新加坡',
    enName: 'Singapore',
    code: 'SIN',
    lat: '1.35° N',
    lon: '103.82° E',
    svgX: 706,
    svgY: 326,
    verifiedInBrands: true,
    networkRole: '东南亚骨干海缆与云服务核心枢纽',
    typicalLatencyNote: '华南地区接入体验通常均衡，国际互联覆盖亚太与欧洲方向',
    commonUseCases: ['AI 服务稳定备选区（ChatGPT/Gemini）', '东南亚跨境电商与 SaaS', '多平台流媒体解锁'],
    knowledgeSummary:
      '新加坡汇聚亚欧及亚太主干海缆，云厂商（AWS、GCP、Azure）节点密集，适合作为日本之外的第二个主力 AI 与云办公分流地区。',
    relatedGuide: '/guides/chatgpt-airport-guide/',
  },
  {
    id: 'my',
    name: '马来西亚',
    enName: 'Malaysia',
    code: 'KUL',
    lat: '3.14° N',
    lon: '101.69° E',
    svgX: 696,
    svgY: 318,
    verifiedInBrands: true,
    networkRole: '东南亚补充出口节点区',
    typicalLatencyNote: '与新加坡邻近，适合作为东南亚业务与轻负载备选节点',
    commonUseCases: ['东南亚区域业务访问', '低拥挤度日常分流备选', '跨区域内容查阅'],
    knowledgeSummary:
      '马来西亚节点通常经由新加坡互联交换，负载往往低于热门美日港节点，在部分晚高峰时段可作为有效冗余出口。',
    relatedGuide: '/guides/bgp-airport-guide/',
  },
  {
    id: 'us',
    name: '美国',
    enName: 'United States',
    code: 'LAX / SJC / SEA',
    lat: '34.05° N',
    lon: '118.24° W',
    svgX: 196,
    svgY: 214,
    verifiedInBrands: true,
    networkRole: '跨太平洋主力内容源地（美西/美东）',
    typicalLatencyNote: '物理跨洋距离决定基础 RTT 较高，但直接贴近多数 AI 与美区内容源站',
    commonUseCases: ['OpenAI / Anthropic / Google AI 原生区域服务', '美区流媒体与学术/开发生态', '需要美国归属地 IP 的 SaaS 应用'],
    knowledgeSummary:
      '美国西海岸（洛杉矶、圣何塞、西雅图）是跨太平洋海缆登陆点，虽然物理延迟高于亚太节点，但对美区 AI 生态与流媒体内容覆盖最全。',
    relatedGuide: '/guides/claude-network-guide/',
  },
  {
    id: 'kr',
    name: '韩国',
    enName: 'South Korea',
    code: 'ICN',
    lat: '37.57° N',
    lon: '126.98° E',
    svgX: 774,
    svgY: 205,
    verifiedInBrands: false,
    networkRole: '东亚短距探索区域（当前暂无已核验自有品牌公开清单）',
    typicalLatencyNote: '地理上邻近华北与东北，实际表现取决于运营商互联路径',
    commonUseCases: ['韩区流媒体与游戏', '东亚近距备选探索'],
    knowledgeSummary:
      '本地区当前作为线路百科探索区域展示。本站首批 6 个自有品牌的已核验公开清单中暂未明确列出韩国节点，后续若有品牌官方核验资料将自动关联显示，绝不虚构节点归属。',
    relatedGuide: '/guides/relay-airport-guide/',
  },
  {
    id: 'eu',
    name: '欧洲',
    enName: 'Europe (FRA / LON / AMS)',
    code: 'FRA / LHR',
    lat: '50.11° N',
    lon: '8.68° E',
    svgX: 486,
    svgY: 162,
    verifiedInBrands: false,
    networkRole: '欧亚骨干探索区域（当前暂无已核验自有品牌公开清单）',
    typicalLatencyNote: '跨欧亚路由跳数较长，适合欧洲区特定服务或合规访问',
    commonUseCases: ['欧洲区流媒体与学术数据库', '欧洲本地化电商与云主机管理'],
    knowledgeSummary:
      '欧洲（法兰克福、伦敦、阿姆斯特丹）是全球重要互联网交换中心（DE-CIX、LINX、AMS-IX）。当前首批自有品牌核验档案中暂未收录明确欧洲节点列表，本卡片仅提供线路百科参考。',
    relatedGuide: '/guides/direct-airport-guide/',
  },
];
