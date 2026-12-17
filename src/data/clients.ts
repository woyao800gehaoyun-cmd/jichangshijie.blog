export interface ClientApp {
  id: string;
  name: string;
  platforms: ('Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux')[];
  core: string;
  subscriptionFormats: string[];
  cost: string;
  difficulty: '新手友好' | '进阶可控' | '极客/开发者';
  summary: string;
  highlights: string[];
  guideSlug: string;
}

export const CLIENT_APPS: ClientApp[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'mihomo (Clash.Meta)',
    subscriptionFormats: ['Clash YAML', 'mihomo YAML'],
    cost: '免费开源',
    difficulty: '新手友好',
    summary: '目前桌面端最主流的开源图形客户端，基于 Tauri 框架与 mihomo 内核，支持系统代理、TUN 虚拟网卡与规则覆写。',
    highlights: ['原生支持 VLESS、Hysteria2、TUIC 等新协议', '内置规则覆写（Merge / Script）便于精细分流', '低内存占用，支持多平台统一体验'],
    guideSlug: '/guides/clash-airports/',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: ['iOS'],
    core: '自研多协议内核',
    subscriptionFormats: ['通用 Base64', 'Clash YAML', 'SIP008', '单节点 URI'],
    cost: 'App Store 付费买断（非国区账号）',
    difficulty: '新手友好',
    summary: 'iOS 与 iPadOS 端装机率最高的代理工具，兼容性极强，几乎支持所有主流机场订阅格式与现代协议。',
    highlights: ['一键扫码或复制链接导入订阅', '支持规则配置、延迟测速与按需自动连接', '兼容 SS、VMess、VLESS、Trojan、Hysteria2 等'],
    guideSlug: '/guides/shadowrocket-airports/',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Xray-core / sing-box / mihomo',
    subscriptionFormats: ['通用 Base64', '单节点 URI', 'Clash YAML（部分内核）'],
    cost: '免费开源',
    difficulty: '进阶可控',
    summary: 'Windows 端经典多内核客户端，支持在 Xray-core 与 sing-box 之间灵活切换，适合进阶路由配置与排错。',
    highlights: ['多内核自由切换，排错日志直观', '支持自定义路由规则与本地多端口入站', '对非 Clash 格式的通用订阅支持完善'],
    guideSlug: '/guides/v2rayn-airports/',
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    platforms: ['iOS', 'macOS'],
    core: '自研高性能网络引擎',
    subscriptionFormats: ['QX 节点列表', '需转换或机场专属 QX 订阅'],
    cost: 'App Store 付费买断',
    difficulty: '进阶可控',
    summary: '面向进阶用户的苹果生态网络调试与分流客户端，具备强大的 HTTP 重写、脚本与策略组编排能力。',
    highlights: ['策略组分流颗粒度极细，适合 AI/流媒体分流', '支持请求抓包分析与自定义脚本', '界面设计现代，规则生态成熟'],
    guideSlug: '/guides/quantumult-x-airports/',
  },
  {
    id: 'stash',
    name: 'Stash',
    platforms: ['iOS', 'macOS'],
    core: 'Clash 协议兼容引擎',
    subscriptionFormats: ['Clash YAML', 'mihomo YAML'],
    cost: 'App Store 付费买断',
    difficulty: '新手友好',
    summary: '苹果生态中对 Clash YAML 配置语法兼容度极高的客户端，适合在桌面使用 Clash Verge Rev、移动端无缝同步规则的用户。',
    highlights: ['直接导入 Clash 订阅无需二次转换', '支持覆写规则、规则集与网络面板监控', 'iOS 与 macOS 体验一致'],
    guideSlug: '/guides/ios-airport-clients/',
  },
  {
    id: 'sing-box',
    name: 'sing-box（含 SFI / SFA / SFM）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    core: 'sing-box',
    subscriptionFormats: ['sing-box JSON', '部分衍生客户端支持 Clash 转换'],
    cost: '免费开源',
    difficulty: '极客/开发者',
    summary: '新一代高性能通用代理平台，采用现代化二进制规则集（SRS）与统一 JSON 架构，是众多新锐客户端的底层基石。',
    highlights: ['全平台原生客户端（SFI/SFA/SFM）内存效率极佳', '原生支持 Hysteria2、Reality、ShadowTLS 等前沿协议', '适合服务器、路由器与 Linux 终端部署'],
    guideSlug: '/guides/sing-box-airports/',
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    platforms: ['Android'],
    core: 'Xray-core',
    subscriptionFormats: ['通用 Base64', '单节点 URI'],
    cost: '免费开源',
    difficulty: '新手友好',
    summary: 'Android 端最轻量、稳定的开源代理客户端之一，支持分应用代理、剪贴板导入与二维码扫描。',
    highlights: ['体积小巧、耗电控制优秀', '支持按 App 分流（分应用绕过国内应用）', '对 Xray / VLESS / Reality 协议支持及时'],
    guideSlug: '/guides/android-airport-clients/',
  },
  {
    id: 'flclash',
    name: 'FlClash / Clash Meta for Android',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    core: 'mihomo (Clash.Meta)',
    subscriptionFormats: ['Clash YAML', 'mihomo YAML'],
    cost: '免费开源',
    difficulty: '新手友好',
    summary: '基于 Flutter 与 mihomo 内核构建的新一代跨平台 Clash 客户端，在 Android 与桌面端提供统一流畅的交互界面。',
    highlights: ['跨端 UI 一致，上手成本低', '原生支持 Clash 订阅与分应用代理', '社区维护活跃，协议覆盖完整'],
    guideSlug: '/guides/android-airport-clients/',
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    core: 'sing-box',
    subscriptionFormats: ['sing-box JSON', 'Clash YAML', '通用 Base64'],
    cost: '免费开源',
    difficulty: '新手友好',
    summary: '基于 sing-box 的多平台一体化开源客户端，兼容多种主流订阅格式，适合不想为不同设备学习不同软件的用户。',
    highlights: ['五端全覆盖，配置迁移方便', '同时兼容 Base64、Clash 与 sing-box 订阅', '界面简洁直观，内置地区分流预设'],
    guideSlug: '/guides/linux-airport-clients/',
  },
];
