export interface ProtocolItem {
  id: string;
  name: string;
  era: string;
  transport: string;
  encryption: string;
  characteristics: string;
  bestFor: string;
  guideSlug: string;
}

export interface RouteTypeItem {
  id: string;
  name: string;
  layer: string;
  costLevel: string;
  peakStability: string;
  mechanism: string;
  caveats: string;
  guideSlug: string;
}

export const PROTOCOLS: ProtocolItem[] = [
  {
    id: 'shadowsocks',
    name: 'Shadowsocks (SS / SS-2022)',
    era: '经典演进',
    transport: 'TCP / UDP',
    encryption: 'AEAD / 2022-blake3-aes-gcm',
    characteristics: '协议头极简、加解密开销低，SS-2022 进一步修复了旧版重放与抗探测弱点，常与专线/中转搭配使用。',
    bestFor: 'IPLC/IEPL 专线环境或追求极低 CPU 占用的路由器与移动端',
    guideSlug: '/guides/ss-vs-ssr/',
  },
  {
    id: 'vmess',
    name: 'VMess (V2Ray)',
    era: '主流过渡',
    transport: 'TCP / WebSocket / gRPC + TLS',
    encryption: 'AEAD（依赖系统时钟同步）',
    characteristics: '拥有完整动态认证与多路传输伪装能力，但强依赖客户端与服务器时间差在 90 秒以内。',
    bestFor: '常规中转机场与需要 WebSocket+TLS 穿透复杂企业内网的场景',
    guideSlug: '/guides/v2ray-vs-trojan/',
  },
  {
    id: 'trojan',
    name: 'Trojan',
    era: '主流稳健',
    transport: 'TCP + 标准 TLS 1.3',
    encryption: '依赖外层标准 TLS（无重复加密）',
    characteristics: '将代理流量伪装为标准 HTTPS 握手，避免了双重加密开销，在常规中转与直连中兼顾隐蔽与效率。',
    bestFor: '追求稳定兼容性、跨客户端通用度高的日常主力节点',
    guideSlug: '/guides/v2ray-vs-trojan/',
  },
  {
    id: 'vless',
    name: 'VLESS (+ XTLS-Vision / Reality)',
    era: '新一代主力',
    transport: 'TCP / gRPC / HTTPUpgrade + TLS / Reality',
    encryption: '轻量无内层加密，依赖 TLS/Reality',
    characteristics: '去除冗余加密头，配合 XTLS-Vision 与 Reality 技术可显著降低特征暴露与握手延迟。',
    bestFor: '公网直连优化、高抗干扰需求与 Xray/sing-box 现代客户端',
    guideSlug: '/guides/vless-protocol-guide/',
  },
  {
    id: 'hysteria2',
    name: 'Hysteria2',
    era: '高速 QUIC',
    transport: 'UDP (QUIC)',
    encryption: 'TLS 1.3 + 自定义 Brutal 拥塞控制',
    characteristics: '在跨洋高延迟、高丢包链路中能维持较高吞吐，但部分运营商对 UDP 存在 QoS 限速。',
    bestFor: '高丢包直连线路、大文件下载与流媒体缓冲优化',
    guideSlug: '/guides/hysteria2-protocol-guide/',
  },
];

export const ROUTE_TYPES: RouteTypeItem[] = [
  {
    id: 'direct',
    name: '公网直连（Direct）',
    layer: '普通国际公网出口',
    costLevel: '低成本',
    peakStability: '晚高峰易受国际出口拥堵影响',
    mechanism: '用户本地宽带直接访问境外代理服务器，中间不经过国内中继机房。',
    caveats: '价格通常低廉，但晚高峰（20:00–23:30）丢包与延迟波动较大，对运营商路线敏感。',
    guideSlug: '/guides/direct-airport-guide/',
  },
  {
    id: 'relay',
    name: '国内中转（Relay）',
    layer: '国内公网机房中继 + 境外落地',
    costLevel: '中等成本',
    peakStability: '优于普通直连，取决于中转机房出口质量',
    mechanism: '流量先接入国内优化机房，再经由优质国际路由转发至目标境外落地机。',
    caveats: '中转入口若遇机房维护或波动需依赖多入口冗余，不能与内网专线混为一谈。',
    guideSlug: '/guides/relay-airport-guide/',
  },
  {
    id: 'bgp',
    name: '多线 BGP 入口',
    layer: '电信/联通/移动多网融合接入',
    costLevel: '中偏高',
    peakStability: '跨运营商接入一致性高',
    mechanism: '国内入口同时接入三大运营商骨干网，通过 BGP 协议自动选择最优回程与去程。',
    caveats: 'BGP 解决的是「国内入口最后一公里」接入质量，跨海段仍需看搭配的是公网还是专线。',
    guideSlug: '/guides/bgp-airport-guide/',
  },
  {
    id: 'iplc',
    name: 'IPLC 国际专线',
    layer: '点对点端到端国际私有电路',
    costLevel: '高成本',
    peakStability: '跨海段隔离公网拥堵，延迟稳定',
    mechanism: '租用运营商跨国私有电路，数据经由国内入口直达香港/新加坡等境外对端，不走拥堵公网国际出口。',
    caveats: '带宽成本高，市面上存在以普通中转冒充专线的营销话术，选购时应保留理性核验意识。',
    guideSlug: '/guides/iepl-vs-iplc/',
  },
  {
    id: 'iepl',
    name: 'IEPL 国际以太网专线',
    layer: '二层以太网跨境私有专线',
    costLevel: '高成本',
    peakStability: '物理层/链路层独立保障，晚高峰抖动低',
    mechanism: '在 IPLC 基础上演进的以太网专线形态，弹性带宽配置更灵活、端到端转发延迟更低。',
    caveats: '同样受限于国内入口与落地机负载，专线架构不等于永不故障，仍需备用方案。',
    guideSlug: '/guides/iepl-vs-iplc/',
  },
];
