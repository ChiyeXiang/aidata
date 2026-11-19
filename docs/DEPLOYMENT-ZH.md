# 部署说明 · Release 25

## 1. 原官网 Nginx /ai/data/

1. 备份当前网站目录和原 Nginx 配置。
2. 把 deploy-ai-data/ 的全部内容上传到 /var/www/ziwuxx.com/ai/data/（按实际站点根目录调整）。不要只覆盖 index.html，也不要混用 deploy-root 的 assets。
3. 参考 config/nginx-ai-data.conf 配置路由；这是 server 内的片段，不是可直接替换整份 nginx.conf 的文件。
4. 检查配置后 reload；清理 HTML/CDN 缓存。MP4 保持 video/mp4 MIME 与 Range 支持；缺失素材应返回 404，不能回退到 HTML。
5. 验收 /ai/data/、/ai/data/en/、/ai/data/zh/products/、/ai/data/acquisition/ 及深层刷新。核对主视觉自动切换、子午台、视频、图片比例与手机排版。

config/nginx-root.conf 对应独立域名根目录。两份配置均不提供数据库服务。默认将未配置的 API 请求明确返回 503，避免错误的 HTML 回退伪装成成功。

## 2. 完整根域名部署：Cloudflare Worker + D1

此方案包含网页和数据库表单，与本次线上后端模型一致。先安装 Node.js 22.12+，在解压目录的 backend/ 执行：

```sh
npx wrangler login
npx wrangler d1 create axisx-requests
```

将创建结果中的 database_id 填入 backend/wrangler.jsonc 的 YOUR_D1_DATABASE_ID；按需要修改 name/database_name，然后执行：

```sh
npx wrangler d1 migrations apply axisx-requests --remote
npx wrangler deploy
```

配置使用 ../deploy-root 作为全部静态资源，ASSETS 作为资源绑定，DB 作为数据库绑定。API 为 POST /api/acquisition 和 POST /api/procurement。源码 worker/index.js 与 backend/index.js 内容一致。backend/entry.js 仅增加对 /ai/data/api/ 前缀的适配。

数据库已存在时，先检查两个表及迁移状态，避免再次执行 CREATE TABLE。包内只有 schema，不包含线上提交记录。已有记录请由有权限的管理员单独导出迁移。

本地开发可先执行 `npx wrangler d1 migrations apply axisx-requests --local`，再运行 `npx wrangler dev`。测试表单时使用测试资料。

## 3. 给现有 Nginx 站点接上表单

前端会请求同源 /ai/data/api/acquisition 和 /ai/data/api/procurement。部署人员需要将这两个路径接到有 DB 绑定的 Worker 或兼容服务，不能指向静态 HTML。

若原域名已由 Cloudflare 代理，可将该域名的 /ai/data/api/* 路由绑定到上述 Worker：entry.js 会剥离前缀后交给原后端，Origin 校验仍使用原域名。此时网页继续由原 Nginx 提供。未使用此代理模式时，需要服务端反向代理或自行部署兼容的 API，并正确保留/校验请求来源；不要直接把浏览器端接口改成跨域地址，现有后端不开放跨域提交。

API 请求体字段：key（UUID）、contact、category、summary、consent（true）。成功为 HTTP 201 与 {"id":"..."}；重试相同 key 不重复入库。表单页面已有失败提示及邮件/摘要方式；“提交成功”只在后端返回有效编号后显示。

当前后端负责保存请求，不包含自动邮件通知、CRM 或工作人员后台。工作人员可通过部署账户的 D1 管理界面/查询工具查看 acquisition_requests 和 procurement_requests；包内不增加公开查询接口。

## 4. 修改后重新构建

source/ 包含完整已发布源码，不含平台相关 node_modules。进入 source/：

```sh
npm ci
npm run qa
npm run build
```

默认 dist/ 为根目录版本；不要对普通 Nginx 包执行 scripts/package-hosted.mjs（这是当前托管平台的专用重排脚本）。

Linux/macOS 为原官网构建：

```sh
AXISX_BASE_PATH=/ai/data/ AXISX_OUT_DIR=dist-ai-data VITE_PUBLIC_SITE_URL=https://www.ziwuxx.com/ai/data npm run build
```

Windows PowerShell：

```powershell
$env:AXISX_BASE_PATH='/ai/data/'
$env:AXISX_OUT_DIR='dist-ai-data'
$env:VITE_PUBLIC_SITE_URL='https://www.ziwuxx.com/ai/data'
npm run build
```

根域名迁移时请把 VITE_PUBLIC_SITE_URL 设置为实际域名后构建，以更新 canonical、分享元数据和 sitemap。附件 deploy-root 保留已发布版本原始字节；浏览访问不依赖这些元数据的域名。

## 5. 素材与验证

source/public 是原始运行素材；source/src/fonts 是应用字体；source/scripts/assets 包含字体处理原件。源代码中的 CSS、SVG、Canvas 和 React 动效也都已包含。两份 deploy 目录各自带齐其运行素材。

素材清单见 docs/ASSET-INVENTORY.csv，交付检查见 docs/PACKAGE-VALIDATION.json。图片与视频为站点当前使用版本，不进行二次压缩；无需使用外部素材 CDN。技术文档中的外部参考链接仍需联网访问。

本次检查：同一发布提交导出源码；根目录静态产物一致性；原官网子目录重新构建；本地 HTML/CSS 资源链接；图片解码、视频解码；ZIP 完整性与 SHA-256。本版已检查桌面首页及窄屏中文、英文和评估页，完整验证范围见 source/docs/release-r25.md。新的服务器证书、域名路由、D1 权限和真实收件验收需要在目标环境配置后检查。

部署配置参考：
- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/d1/wrangler-commands/
- https://developers.cloudflare.com/d1/reference/migrations/
