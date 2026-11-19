# AxisX V24 部署说明

## 使用哪个目录

- 原官网 `https://www.ziwuxx.com/ai/data/`：上传 `deploy-ai-data/` 内的**全部内容**到服务器 `/ai/data/`，不要再嵌套一层目录。
- 域名根目录：使用 `deploy-root/` 内的全部内容。
- 开发维护：`source/` 为完整源码，`npm ci` 后 `npm run build`。子目录构建设置 `AXISX_BASE_PATH=/ai/data/ AXISX_OUT_DIR=dist-custom`。

两套部署文件不能混用。请先备份旧站，整体替换目录并清理 HTML 缓存。所有媒体为本地文件，无需外部 CDN 或 API 密钥。

## 本次媒体修复

图片、封面和视频统一从部署根目录解析，深层英文页面不再可能相对 `/en/` 取素材。图片默认可见，不依赖 `onLoad` 事件解除透明状态。播放失败可重试或打开原视频；背景视频不可播放时显示封面。

原官网检查发现仍使用旧构建，新的 V23 媒体 URL 返回了 `text/html` 页面。源码及部署包已修正；本次不直接操作原官网服务器。必须上传完整的新包，不能只覆盖 HTML/JS。

## 媒体路由

`nginx.example.conf` 提供完整参考。关键是给资源设置独立规则：

```nginx
location = /ai/data { return 301 /ai/data/; }
location ^~ /ai/data/assets/ { try_files $uri =404; expires 1y; }
location ^~ /ai/data/meridian/ { try_files $uri =404; gzip off; expires 7d; }
location ^~ /ai/data/research/ { try_files $uri =404; expires 7d; }
location ^~ /ai/data/visuals/ { try_files $uri =404; expires 7d; }
location ^~ /ai/data/brand/ { try_files $uri =404; expires 7d; }
location /ai/data/ { try_files $uri $uri/ /ai/data/index.html; }
```

启用正确 MIME：PNG 为 `image/png`，JPG 为 `image/jpeg`，MP4 为 `video/mp4`。资源缺失应返回 404，不能回退到页面 HTML。静态 MP4 应允许 Range 请求。根目录部署去掉规则中的 `/ai/data` 前缀。

## 页面入口

中英文首页 `/zh/` 与 `/en/`。英文版已取消左侧导航，顶部导航仍保留全部核心页面。

子午台 `/en/meridian/`（中文 `/zh/meridian/`）统一承载：平台概览、交互 Demo、流程视频、工作台界面。`?view=demos&demo=finance` 可直达某个 Demo；旧 `/lab/` 入口兼容此页面。切换语言保留所选标签与 Demo。

## 检查范围

52 条中英文路由、24 产品、30 专家能力范例、Demo/视频切换、媒体重试、地图筛选、时间轴与核验均通过自动检查。全部媒体执行文件格式、图像解码、视频完整解码与 MP4 元数据检查；两套构建逐一检查本地资源和页面链接。详见 VALIDATION.json、MEDIA-VALIDATION.json 和 BUILD-VALIDATION.json。

当前环境没有 Sites 所要求的浏览器控制能力，未完成真实浏览器布局、动画观感与设备播放验收。自动检查不能代替浏览器验收。

## 表单

采购需求在浏览器本地整理，发送按钮打开邮件草稿，由访客确认发送。收件人仍为 `kevin@ziwuxx.com`，无需配置表单后端。
