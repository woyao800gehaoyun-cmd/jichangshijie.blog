# jichangshijie.blog｜机场世界 上线部署与 Bing / Google / Sitemap / IndexNow 提交手册

> 仓库地址：`https://github.com/woyao800gehaoyun-cmd/jichangshijie.blog.git`（分支：`main`）  
> 正式域名：`https://jichangshijie.blog/`

---

## 一、Cloudflare Pages 部署填写参数（直接复制粘贴）

在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**：

| 配置项 | 填写值 |
| --- | --- |
| GitHub 仓库 | `woyao800gehaoyun-cmd/jichangshijie.blog` |
| Production branch（生产分支） | `main` |
| Framework preset（框架预设） | `Astro`（或 `None`） |
| Build command（构建命令） | `npm run build` |
| Build output directory（输出目录） | `dist` |
| Root directory（根目录） | 留空（`/`） |
| 环境变量（Environment variables） | `NODE_VERSION` = `22` |

### 自定义域名与 DNS 配置
1. 部署成功后进入项目 → **Custom domains** → **Set up a custom domain**，输入：`jichangshijie.blog`。
2. 如需同时兼容 `www.jichangshijie.blog`，建议在 Cloudflare Redirect Rules 中配置 `www.jichangshijie.blog/*` → **301 永久重定向**至 `https://jichangshijie.blog/$1`，保持唯一 Canonical 规范域名。
3. SSL/TLS 模式选择 **Full (strict)**，开启 **Always Use HTTPS**。

---

## 二、Bing Webmaster Tools（必应站长工具）接入与提交

入口：https://www.bing.com/webmasters/

1. **添加站点**：输入 `https://jichangshijie.blog/`（推荐优先选择通过 Cloudflare DNS 自动添加 TXT 记录验证，或直接导入已验证的 Google Search Console 属性）。
2. **提交 Sitemap**：进入 **Sitemaps → Submit sitemap**，填入：
   ```text
   https://jichangshijie.blog/sitemap.xml
   ```
   （当前共包含 **88 个规范 URL**，自动过滤 404，带真实 `lastmod`。）
3. **验证 Robots.txt**：在 **Robots.txt Tester** 检查：
   ```text
   https://jichangshijie.blog/robots.txt
   ```
4. **IndexNow 即时推送**：
   - 密钥验证文件已随站部署：`https://jichangshijie.blog/jcsj2026indexnow8f4c2a9b1e7d5036.txt`
   - 域名可访问后，在本地终端执行一次全量提交：
     ```powershell
     npm run indexnow
     ```
   - 后续每次推送至 `main` 分支，GitHub Actions（`.github/workflows/indexnow.yml`）会自动触发 IndexNow 推送。

---

## 三、Google Search Console（GSC）接入与提交

入口：https://search.google.com/search-console

1. **添加资源**：选择「网域（Domain）」填入 `jichangshijie.blog`，在 Cloudflare DNS 添加 Google 提供的 TXT 验证记录。
2. **提交站点地图（Sitemaps）**：提交 `https://jichangshijie.blog/sitemap.xml`。
3. **首批核心 URL 手动请求编入索引（URL Inspection）**：
   - `https://jichangshijie.blog/`
   - `https://jichangshijie.blog/recommend/`
   - `https://jichangshijie.blog/ranking/`
   - `https://jichangshijie.blog/brands/`
   - `https://jichangshijie.blog/packages/`
   - `https://jichangshijie.blog/tools/`
   - `https://jichangshijie.blog/guides/airport-recommendation-2026-2027/`
   - `https://jichangshijie.blog/guides/tizi-recommendation-2026-2027/`

---

## 四、上线后 3 分钟健康自检清单

部署完成后直接访问以下 5 个地址确认全部返回 `200 OK`：
1. `https://jichangshijie.blog/`（首页 V2.0 编辑部报纸版面正常）
2. `https://jichangshijie.blog/sitemap.xml`（88 个规范 URL）
3. `https://jichangshijie.blog/robots.txt`（指向 Sitemap 且允许 Bingbot / Googlebot）
4. `https://jichangshijie.blog/jcsj2026indexnow8f4c2a9b1e7d5036.txt`（纯文本返回 `jcsj2026indexnow8f4c2a9b1e7d5036`）
5. 按 `Ctrl+K` 输入「光年梯」，确认 Pagefind 中文全文检索正常返回结果。
