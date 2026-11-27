# AxisX R32 完整部署说明

## 直接上传：原官网 /ai/data/

1. 备份服务器现有 `/ai/data/` 目录。
2. 将压缩包 `deploy-ai-data/` **里面的全部文件和目录**上传至网站 `/ai/data/`，不要把 `deploy-ai-data` 这一层一起嵌套上传。
3. 保留完整的 assets、acquisition、meridian、research、visuals、brand 等目录。不得只上传 index.html。
4. 按 `nginx.example.conf` 将 location 规则合并到原网站 server 配置。原域名的证书与其他业务路由保持原有配置。
5. 使用 `nginx -t` 检查配置，再重新加载服务并清理 HTML 缓存。
6. 打开 `/ai/data/zh/`、`/ai/data/en/`、`/ai/data/acquisition/` 和一个专题深层链接，检查语言切换、导航、视频与邮件草稿。

## 部署到域名根目录

上传 `deploy-root/` 内的全部文件。使用 `nginx-root.example.conf` 的路由规则。两套构建不得混用。

根目录版的 canonical/sitemap 示例域名为 `https://www.ziwuxx.com`。换到另一个域名时，建议用下面的 VITE_PUBLIC_SITE_URL 重新构建，以同步搜索引擎元数据；页面和素材链接本身使用本地部署路径。

## 本包的表单行为

两套即用版都是**静态部署版**，无需数据库或邮件服务配置。

- 采购需求：打开邮件草稿、复制需求、下载清单。
- 数据评估：三步填写、参考估值、生成发往 `Kevin@ziwuxx.com` 的评估邮件、复制或下载摘要。
- 邮件由访客在自己的邮件应用中确认发送。静态版不会声称服务器已经收到，也不会伪造申请编号。
- 交互实验在浏览器计算。实验快照仅在当前演示打开期间保留，最多四条；JSON 下载包含当前输入、结果、参考条件与快照。
- 此包不含生产数据库内容、客户资料、API 密钥或登录凭据。

## 完整源码与重新构建

进入 `source/`，需要 Node.js 22 或更高版本及 npm：

```bash
npm ci
npm run dev
```

部署到原官网子路径：

```bash
VITE_STATIC_EXPORT=true AXISX_BASE_PATH=/ai/data/ AXISX_OUT_DIR=dist-custom VITE_PUBLIC_SITE_URL=https://www.ziwuxx.com/ai/data npm run build
```

部署到域名根目录：

```bash
VITE_STATIC_EXPORT=true AXISX_BASE_PATH=/ VITE_PUBLIC_SITE_URL=https://www.ziwuxx.com npm run build
```

Windows PowerShell 请先用 `$env:变量名="值"` 设置相同变量，然后运行 `npm run build`。构建输出使用 HTTP(S) 服务访问，不能双击 HTML 的 file:// 地址运行。

源码的默认构建保留现有线上接口模式。自行进行静态部署时务必设置 `VITE_STATIC_EXPORT=true`。

## 可选：服务器收件接口

`source/worker/index.js` 和 `source/drizzle/*.sql` 保留完整现有收件接口源码及表结构。接口使用 Cloudflare Worker、ASSETS 静态资源绑定和名为 DB 的 D1 绑定。若自行接入，需创建数据库、执行两份 SQL，并配置根目录路由 `/api/acquisition` 与 `/api/procurement`，之后以 `VITE_STATIC_EXPORT=false` 重新构建。

该接口将申请保存至数据库，**本身不发邮件、不含管理后台**。子路径部署如要启用接口，须将 `/ai/data/api/*` 正确代理/重写至后端 `/api/*`。本包即用静态版不依赖这些配置。

## 素材、缓存与上线验收

全部实际使用的图片、字体和 MP4 视频随包提供，无需外部素材 CDN。预渲染包含 72 条中英文页面、首页及兼容入口。浏览器仍需支持 JavaScript 才能操作演示。

- HTML、未带版本号的 JS/CSS 使用短缓存或重新验证。
- assets/ 的哈希文件可长缓存。
- MP4 使用 video/mp4，并允许 Range 请求；图片保持原比例。
- 找不到的素材返回 404，不能回退成 HTML。
- 手机上检查菜单展开、横向溢出、对照图上下排列；系统减少动态效果开启时应关闭装饰动效。
- 自动检查报告为 `PACKAGE-VALIDATION.json`；所有包内文件的 SHA-256 清单为 `SHA256SUMS.txt`。

验证 zip 完整性可使用解压软件的“测试”功能；SHA256SUMS.txt 用于解压后逐项复核。历史版本说明仅供维护追溯，以本文件为准。
