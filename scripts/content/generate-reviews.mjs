import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'src/content/articles');
fs.mkdirSync(OUT_DIR, { recursive: true });

const airportsDir = path.resolve(process.cwd(), 'src/data/airports');
const brands = fs
  .readdirSync(airportsDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(airportsDir, f), 'utf8')))
  .sort((a, b) => a.display_order - b.display_order);

const exclusion = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'research/brand-exclusion.json'), 'utf8'));
const allowedOwn = new Set(exclusion.allowed_own_brands || []);
const forbiddenNames = exclusion.excluded_brands
  .map((b) => b.brand_name_detected)
  .filter((n) => n && n.length >= 2 && !allowedOwn.has(n));

const REVIEW_SPECS = [
  {
    slug: 'guangnianti',
    rank: 1,
    rankLabel: '第 1 名',
    headline: '光年梯深度测评（2026–2027）：为什么它稳居第 1？89元/年与89元/200G不限时全拆解',
    h1: '光年梯深度测评：综合第 1 名',
    compareAbove: '作为本次六个自有品牌里的头名，光年梯赢的不是某一句漂亮广告词，而是它把普通人最容易纠结的三种买法一次给全了。',
    compareBelow: '比起排在第二的极连云，光年梯在“百元以内搞定不限时备用”这件事上优势太明显——极连云不限时起步要 399 元/600G，光年梯只要 89 元就能拿 200G 用完为止（折前 0.445 元/GB），而且 18 元月付给 120G 也比极连云同价位多 20G，官网公开的地区与 IPLC/原生 IP 说明也更完整。',
    killerTier: '主推双王牌：89 元/年限时年付小包（每月 50G 重置，摊下来 7.42 元/月） + 89 元/200G 不限时流量套餐（用完为止，折前 0.445 元/GB）。',
    whoShouldBuy: '预算卡在 100 元以内、想买一年轻度办公或备一条 200G 不限时救急线路的人；或者想先花 18 元拿到 120G 宽裕流量试水本地宽带的学生和上班族。',
    whoShouldSkip: '每个月动不动看 4K 视频用掉 500G–1T 的重度影音党（那种需求直接去对比第二名极连云 60 元/500G、122 元/1T 单价会更省），以及完全无法接受“不提供退款服务”条款的人。',
  },
  {
    slug: 'jilianyun',
    rank: 2,
    rankLabel: '第 2 名',
    headline: '极连云深度测评（2026–2027）：为什么排第 2？96元/年首推小包与122元/1T大流量账本',
    h1: '极连云深度测评：综合第 2 名',
    compareAbove: '排在第一名光年梯后面，极连云其实只差在两个很具体的门槛上：一是它的不限时包起步要 399 元（600G），对只想花几十块钱买条备用线的轻度用户不太友好；二是它目前公开档案里底层线路、地区与 IP 属性都还标着“待核验”，透明度暂时不如光年梯官网写得细。',
    compareBelow: '但它稳稳压过后面四家纯月付品牌（快狸、速界、边缘节点、可信云），理由硬得没话说：极连云同样配齐了年付、月付、不限时三种形态，首推的 96 元/年限时年付每月给 60G（比 89 元年付只多 7 块钱，一年多出 120G），到了 500G（60 元）和 1T（122 元）更是直接把折前单价打到 0.119 元/GB，全场最低。',
    killerTier: '首推 96 元/年限时年付套餐（每月 60G 重置，月均 8 元）；大流量党必看 60 元/500G 旗舰档与 122 元/1T 尊享档。',
    whoShouldBuy: '想在百元内买全年每月 60G 稳定余量的办公/学习用户；以及每个月消耗 500G 到 1T、精打细算每 GB 成本的家庭共享或 4K 流媒体重度用户。',
    whoShouldSkip: '只打算花不到一百块买不限时流量包的人（看第一名光年梯 89 元/200G 更合适），或者习惯先花 15 元极低门槛试错的用户（看第三名快狸或第四名速界）。',
  },
  {
    slug: 'kuaili',
    rank: 3,
    rankLabel: '第 3 名',
    headline: '快狸深度测评（2026–2027）：为什么排第 3？15元试水与35元/250G灵狸甜点档解析',
    h1: '快狸深度测评：综合第 3 名',
    compareAbove: '快狸没进前二的原因非常坦白：它是纯月付路线，没有光年梯和极连云那种百元内年付小包，也没有不限时流量包，对低频备用党来说少了一层灵活性。',
    compareBelow: '但把快狸放在第三、排在全部四家纯月付品牌的第一位，是因为它把大多数人真正在乎的两个价位做绝了：入门 15 元/50G，花一杯奶茶钱就能测完自家宽带；中档“灵狸”35 元直接给 250G（折前 0.140 元/GB），比起第四名速界 50 元/260G 便宜了整整 15 块钱，顶配 1T 180 元也比速界 200 元更低。',
    killerTier: '王牌甜点档：灵狸套餐 35 元/月 250G（折前 0.140 元/GB），配合 15 元/50G 低门槛试水档，结算叠优惠码 kl888。',
    whoShouldBuy: '坚决只买月付、不想提前掏一年钱的务实派；尤其是每个月实际流量落在 150G–250G 之间的个人主力用户。',
    whoShouldSkip: '一年用不了几十 G、只想买不限时或百元内年付放着备用的轻度用户；或者需要 500G–1T 极低单价的大户（极连云 60 元/500G 更香）。',
  },
  {
    slug: 'sujie',
    rank: 4,
    rankLabel: '第 4 名',
    headline: '速界深度测评（2026–2027）：为什么排第 4？25元/130G极速版与五档纯月付实算',
    h1: '速界深度测评：综合第 4 名',
    compareAbove: '速界排在第三名快狸之后，核心差距就在 250G 中档和 1T 顶配的价格上：速界超速版 50 元给 260G（0.192 元/GB），快狸灵狸只要 35 元就给 250G（0.140 元/GB）；顶配 1T 速界要 200 元，快狸是 180 元。',
    compareBelow: '而速界排在第五名边缘节点之前，账面优势一清二楚：同样掏 25 元/月，速界极速版给 130G，比边缘节点 25 元/100G 多出整整 30G 缓冲；更关键的是速界有 15 元/50G 试水小档，往上还能无缝升到 260G、550G、1T，不像边缘节点目前只有一个单档。',
    killerTier: '最顺手的主力档：极速版 25 元/月 130G（折前 0.192 元/GB），搭配 15 元/50G 入门档，结算支持优惠码 sujie888。',
    whoShouldBuy: '月流量稳定在 100G–130G 左右、想用 25 元拿到比常规 100G 多 30G 缓冲空间，同时看重五档自由升降的纯月付用户。',
    whoShouldSkip: '250G 左右主力用户（直接对比第三名快狸 35 元/250G 更省），以及追求百元内年付或不限时备用的读者。',
  },
  {
    slug: 'bianyuan-jiedian',
    rank: 5,
    rankLabel: '第 5 名',
    headline: '边缘节点深度测评（2026–2027）：为什么排第 5？极简25元/100G单档的利与弊',
    h1: '边缘节点深度测评：综合第 5 名',
    compareAbove: '把边缘节点放在第五位，是对它极简单档模式最客观的定位。前面四家要么有三形态计费（光年梯、极连云），要么有 15 元低价试水加五档阶梯（快狸、速界）。边缘节点在当前公开清单里就只有 25 元/月/100G 一档，起步门槛偏高、折前单价 0.250 元/GB 也是六家最高，灵活性明显不如前四名。',
    compareBelow: '之所以把它排在第六名可信云之前，一方面是结合了本站当前综合合作推广序列，另一方面对于讨厌对着五六个名字算来算去、每个月就稳定用 60G–100G 的上班族来说，单档直给 100G 反而降低了选型心智负担，结算叠加优惠码 xk808 拿完就走。',
    killerTier: '唯一公开标准档：基础套餐 25 元/月 100G（折前 0.250 元/GB），结算支持优惠码 xk808。',
    whoShouldBuy: '不想研究复杂阶梯、每个月固定用 60G–100G 查资料和用 AI、习惯使用优惠码 xk808 直接续费标准月付的个人用户。',
    whoShouldSkip: '价格极度敏感、想花 15 元先试水的人，或者月流量动辄超过 150G、需要大流量/年付/不限时方案的人群。',
  },
  {
    slug: 'kexinyun',
    rank: 6,
    rankLabel: '第 6 名',
    headline: '可信云深度测评（2026–2027）：为什么排第 6？15元/60G、25元/150G与1.2T旗舰全剖析',
    h1: '可信云深度测评：综合第 6 名',
    compareAbove: '很多人一看可信云的价目表会奇怪：它 15 元给 60G、25 元给 150G、顶配还有 200 元/1.2T，为什么反而排第六？其实摊开整张大表看就懂了：第一，它没有年付小包也没有不限时包；第二，它走的是严格线性倍增（从 25 元到 200 元单价几乎一直锁死在 0.163–0.167 元/GB，买大流量没有像极连云那样掉到 0.119 元/GB）；第三，综合合作推广序列将它排在第 6 位。',
    compareBelow: '排在第六绝不等于不能买——恰恰相反，如果你盯紧的是“15 元买 60G”、“25 元买 150G”或者“单月必须超过 1T 上限（1.2T）”这三个非常精准的痛点，可信云反而是纯月付阵营里非常实用的一张牌，结算还能叠优惠码 kxy80。',
    killerTier: '三大特色档位：15 元/60G 入门小包、25 元/150G 基础版（25 元档配额最高）、200 元/1.2T 旗舰版（全场最高单月上限）。',
    whoShouldBuy: '精准需要 150G 月流量（预算刚好 25 元）或单月必须用到 1.2T 的纯月付务实用户。',
    whoShouldSkip: '需要百元内年付小包、不限时流量包，或者 500G–1T 区间想追求最低单价的人（极连云同档位折前更低）。',
  },
];

function buildReviewMarkdown(spec, brand) {
  const pkgRows = brand.packages
    .map((p) => {
      const unit = p.traffic_gb
        ? p.billing_type === '年付' && p.monthly_equivalent
          ? `¥${(p.monthly_equivalent / p.traffic_gb).toFixed(3)}/GB`
          : `¥${(p.price_numeric / p.traffic_gb).toFixed(3)}/GB`
        : '待核验';
      return `| ${p.name} | ${p.billing_type} | ${p.price} | ${p.traffic} | ${unit} | ${p.traffic_period} | ${p.notes} |`;
    })
    .join('\n');

  const allRankTable = brands
    .map(
      (b, idx) =>
        `| 第 ${idx + 1} 名 | [${b.name}](/brands/${b.slug}/) | ${b.billing_type.join(' / ')} | ${b.pricing} | \`${b.promo_code}\` | [阅读测评](/guides/review-${b.slug}/) |`
    )
    .join('\n');

  const otherReviewLinks = brands
    .filter((b) => b.slug !== brand.slug)
    .map((b) => `- [${b.name}深度测评（综合第 ${b.display_order} 名）](/guides/review-${b.slug}/) — ${b.tagline}`)
    .join('\n');

  return `## 一、先说人话：为什么把${brand.name}排在第 ${spec.rank} 名？

写机场测评最怕两件事：一是把所有品牌都夸成“晚高峰秒开 8K 零丢包”的万能神器，二是排个第一到第六却死活不告诉你凭什么这么排。今天这篇关于 **${brand.name}** 的深度测评，咱们不整虚头巴脑的跑分截图，直接把公开能查到的折前价目表、流量配额、计费方式和优惠码摊在桌上，一笔一笔把账算明白。

在机场世界（jichangshijie.blog）2026–2027 年最新一轮综合序列里，六家自有核验品牌的最终排位是：**第 1 名光年梯 → 第 2 名极连云 → 第 3 名快狸 → 第 4 名速界 → 第 5 名边缘节点 → 第 6 名可信云**。${brand.name}这次排在 **${spec.rankLabel}**，核心逻辑分两层看：

- **跟排在前面的比，差在哪？** ${spec.compareAbove}
- **跟排在后面的比，赢在哪？** ${spec.compareBelow}

> **透明披露**：本站这六家品牌均包含官方合作推广入口（${brand.name}专属优惠码为 \`${brand.promo_code}\`）。但我们在排位和写评语时坚持一条底线——不编造没测过的延迟数字，不把“待核验”的线路和 IP 硬吹成顶级专线，每一条推荐理由都必须能用公开价格和真实使用场景对得上账。

## 二、${brand.name}全部折前套餐逐档算账

先把 ${brand.name} 目前在公开资料库里核对过的全部套餐列出来。注意，下面所有单价一律按**折前原价**计算（结算时填优惠码 \`${brand.promo_code}\` 的实付折扣以官网结算页实时显示为准，这样横向比价才最公平）：

| 套餐名称 | 计费周期 | 折前价格 | 流量配额 | 折前每 GB 单价 | 重置规则 | 实话点评 |
| --- | --- | --- | --- | --- | --- | --- |
${pkgRows}

看懂上面这张表，其实你就已经摸清 ${brand.name} 的全部家底了。**${spec.killerTier}**

很多新手挑套餐有个习惯：只看一个月掏多少钱，不算实际每 GB 成本，也不算自己一个月到底能用掉多少流量。举个最常见的例子——如果你平时每天就查查海外文档、用两三个小时 ChatGPT 或 Claude、偶尔刷半小时 1080P 视频，一个月真实流量其实也就 40G 到 90G 之间。买太小容易月底焦虑，买太大（比如 500G）月底清零又白白浪费钱。所以挑 ${brand.name} 的时候，一定要把自己的真实月流量和这张表里的档位对号入座，别为了凑“看起来单价最低”去买自己根本用不完的大包。

## 三、放在六家完整序列里横向看：${brand.name}到底处什么位置？

单独看一家容易产生滤镜，把六家并排摆在一起，优缺点立刻藏不住：

| 综合排名 | 品牌名称 | 计费形态 | 折前价格概览 | 官方优惠码 | 深度测评 |
| --- | --- | --- | --- | --- | --- |
${allRankTable}

从整张六家格局来看，你可以明显看出两个梯队：

1. **第一梯队（第 1 名光年梯、第 2 名极连云）**：两家共同点是把「月付 + 百元内年付小包 + 一次性不限时流量包」三种形态全部打通了。不管你是想按月试水、花不到一百块买全年轻度配额，还是买一份月底不清零的备用包防主力断联，在前两名里都能直接找到落点。其中光年梯把不限时包做到了 89 元/200G（折前仅 0.445 元/GB），门槛极低；极连云则把 96 元/年（60G/月）和 500G/1T 大流量单价压到了全场最低。
2. **第二梯队（第 3 名快狸、第 4 名速界、第 5 名边缘节点、第 6 名可信云）**：这四家清一色走**纯月付路线**。纯月付的好处是风险敞口小，绝不会出现提前付了一年钱心里打鼓的情况；但四家内部差异也很大——快狸胜在 35 元/250G 灵狸中档性价比炸裂；速界胜在 25 元/130G 极速版多给 30G 缓冲且五档齐全；边缘节点胜在 25 元/100G 单档零选择焦虑；可信云胜在 15 元/60G、25 元/150G 与 200 元/1.2T 三个精准档位。

${brand.name} 正是在这套清晰的分工体系里占据 **${spec.rankLabel}** 的位置。如果你刚好踩中了它的主打区间，它用起来会非常顺手；如果你的核心诉求正好落在它的短板上，直接顺着上面的总表换看另一家，反而少走弯路。

## 四、说真话：${brand.name}的真实优势与不能回避的短板

### 4.1 值得掏钱的亮点

${brand.advantages.map((a, i) => `${i + 1}. **${a}**`).join('\n')}

### 4.2 下单前必须看清的局限

${brand.limitations.map((l, i) => `${i + 1}. **${l}**`).join('\n')}

这里顺带提一句很多评测站故意回避的事：**资料核验完整度**。目前 ${brand.name} 的公开核验状态是「${brand.verification_status}」。对于底层线路、具体协议清单或出口 IP 类型里标注“待核验”的部分，我们绝不靠猜、也不拿别的品牌参数来凑数。换句话说，买之前别轻信任何网传“永久不封、晚高峰必跑满千兆”的鬼话，老老实实先花十几二十块钱买一个月基础档，在自己家里的电信、联通或移动宽带上实测一周晚高峰（晚上八点到十一点半），比看一百篇软文都靠谱。

## 五、对号入座：谁适合买${brand.name}？谁劝你直接绕道？

- **闭眼可以重点考虑的人群**：${spec.whoShouldBuy}
- **建议直接看别的品牌的人群**：${spec.whoShouldSkip}

如果你平时重度依赖远程办公、写代码或者高频使用 AI 编程工具（Cursor、Copilot、Claude、ChatGPT），我个人最推荐的稳妥搭配从来不是把所有希望押在一家身上，而是采用「主力月付 + 低成本不限时备用」的组合拳：主力按月续费贴合日常流量，同时在客户端里备一条像光年梯 89 元/200G 这样的不限时流量包平时不动，万一哪天主力机房临时维护，三秒切到备用分组，会议和提交代码完全不受影响。

## 六、客户端搭配与下单避坑实操清单

不管你最后决定入手 ${brand.name} 的哪一档套餐，真正上手前按这五步走一遍，能避开 90% 的新手糟心事：

1. **先领码再核对实付金额**：通过 [官方注册入口](${brand.register_url}) 进入面板选好套餐后，在结算页准确填入优惠码 \`${brand.promo_code}\`（注意别多粘贴前后空格），确认系统已经扣减并核对折后最终金额再支付。
2. **先核实退款与重置条款**：多数机场不支持无理由退款（例如光年梯官网明确标注不提供退款服务），月付套餐到期未用完流量按月清零，只有明确标注“不限时”的套餐才用完为止。
3. **客户端别再用老古董**：Windows 和 macOS 桌面端统一装开源的 **Clash Verge Rev**（mihomo 内核）或 **v2rayN**，彻底告别已经停更的旧版 Clash for Windows；iPhone/iPad 用正版 **Shadowrocket（小火箭）** 或 **Stash**；安卓用 **FlClash** 或 **v2rayNG**；Linux 服务器直接跑 **sing-box** 或 **mihomo**。
4. **日常一定开规则模式（Rule）**：别一上来就开全局模式，否则国内网盘同步、系统更新、刷国内视频全绕道海外，不仅卡慢还会瞬间把套餐流量刷干。AI 工具（ChatGPT/Claude/Gemini）建议单独建一个策略组固定到日本、新加坡或美国节点，千万别挂在自动测速切换组里频繁跳 IP 触发风控。
5. **保护好你的个人订阅链接**：订阅 URL 里的令牌等同于流量钥匙，绝不要完整截图发到微信群、论坛或贴进陌生公共在线转换网站；哪天如果发现剩余流量莫名其妙暴跌，第一时间去官网面板点一下「重置订阅链接」止损。

想更精确地核算加入节点倍率后的真实每 GB 成本，或者估算自己每个月到底要买多少 G，可以直接点开本站的 [实用工具中心](/tools/) 本地验算；也可以继续翻阅其他五家的完整测评横向比一比。

## 七、真实月账本模拟：三种常见用法放在 ${brand.name} 上怎么算？

光看单价表有时候还是抽象，咱们拿身边最常见的三种真实用法，直接套进 ${brand.name} 和另外五家的账本里算一遍，你就知道自己该不该下单了：

1. **轻度查资料 + 日常 AI 对话（月均 25G–50G）**：这类用户每天刷 GitHub、看文档、跟 ChatGPT/Claude 聊两小时，根本用不完大流量。如果你打算买 ${brand.name}，建议先用它最低的月付起步档试一个月；如果后续觉得每个月手动续费太麻烦、想把全年成本压到一百块以内，就可以重点对比第 1 名光年梯（89 元/年每月 50G，或 89 元/200G 不限时用完为止）以及第 2 名极连云（96 元/年每月 60G）。
2. **上班族主力办公 + 每天看一两小时 1080P 视频（月均 100G–220G）**：这是最容易花冤枉钱的区间。很多人买小了月底断粮，买大了 500G 又用不完白清零。在这个区间里，你可以直接把 ${brand.name} 的主力中档跟第 3 名快狸（35 元/250G 灵狸）、第 4 名速界（25 元/130G 极速版）、第 6 名可信云（25 元/150G 基础版）以及第 1 名光年梯（18 元/120G、34 元/220G）放在一起对照折前单价和优惠码实付，哪家刚好卡在你的月流量天花板上方 20% 处，哪家就最省钱。
3. **重度 4K 影音 / 家庭多设备共享 / 大文件同步（月均 450G–1T 以上）**：一旦上了 4K 视频（每小时约 7GB 流量），普通百 G 套餐一周就会见底。这时候就别纠结起步价高低了，直接盯紧 500G–1.2T 高配档的每 GB 单价：第 2 名极连云 60 元/500G（0.120 元/GB）和 122 元/1T（0.119 元/GB）在折前单价上最有杀伤力，单月超过 1T 的刚需则可以看第 6 名可信云 200 元/1.2T 旗舰版。

一句话总结：**排名第 ${spec.rank} 名代表的是“六家横向比较下的综合覆盖面与性价比梯队”，不是说只有第一名能买。** 先算清自己的月流量，再选对周期，最后一定先买一个月试水本地宽带，这才是普通人选机场最稳、最不吃亏的办法。

### 其他五家自有品牌深度测评

${otherReviewLinks}

---

*档案复核日期：2026-12-17｜数据来源：${brand.source}｜声明：${brand.promotion_note}*
`;
}

let count = 0;
for (const spec of REVIEW_SPECS) {
  const brand = brands.find((b) => b.slug === spec.slug);
  if (!brand) throw new Error(`Missing brand JSON for ${spec.slug}`);
  const body = buildReviewMarkdown(spec, brand);

  // Brand isolation verification
  for (const bad of forbiddenNames) {
    if (body.includes(bad)) {
      throw new Error(`Excluded brand leak "${bad}" in review-${spec.slug}`);
    }
  }

  const fm = {
    slug: `review-${brand.slug}`,
    title: `${spec.headline}｜机场世界`,
    h1: spec.h1,
    description: `${brand.name}（综合第 ${spec.rank} 名）深度测评：完整拆解折前套餐、每GB单价、官方优惠码 ${brand.promo_code}、排名原因及适用与不适用人群。`,
    category: '品牌测评',
    priority: spec.rank <= 2 ? 'P1' : 'P2',
    intent: '品牌深度测评/商业调查',
    answerFirst: `${brand.name}在机场世界 2026–2027 年最新六大自有品牌综合序列中位列第 ${spec.rank} 名（优惠码 ${brand.promo_code}）。${brand.ranking_reason}`,
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 10,
    keywords: [`${brand.name}怎么样`, `${brand.name}测评`, `${brand.name}优惠码`, `${brand.name}价格`],
    relatedSlugs: [
      'airport-recommendation-2026-2027',
      'airport-ranking-2027',
      'airport-comparison-guide',
      ...brands.filter((b) => b.slug !== brand.slug).slice(0, 2).map((b) => `review-${b.slug}`),
    ],
    faqs: [
      {
        q: `${brand.name}这次为什么排在第 ${spec.rank} 名？`,
        a: brand.ranking_reason,
      },
      {
        q: `${brand.name}的官方优惠码是什么？折前套餐怎么算单价？`,
        a: `${brand.name}当前已核验官方优惠码为 ${brand.promo_code}，公开折前价格为「${brand.pricing}」。下单前建议用本站单价计算器结合节点倍率核对实际成本，并以官网结算页实时实付金额为准。`,
      },
      {
        q: `第一次买${brand.name}应该怎么避坑？`,
        a: `无论排名第几，首次入手都建议先用最低门槛单月套餐在自家本地宽带（电信/联通/移动）实测 5–7 天晚高峰连通情况，核对好退款条款再决定是否升级大流量、年付或不限时套餐。`,
      },
    ],
  };

  const md = `---\n${JSON.stringify(fm, null, 2)}\n---\n\n${body}\n`;
  fs.writeFileSync(path.join(OUT_DIR, `review-${brand.slug}.md`), md, 'utf8');
  count++;
}

console.log(`Generated ${count} humanized brand review articles in src/content/articles/.`);
