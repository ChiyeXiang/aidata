# AxisX R32 — Final deployment edition

双语数据产品、数据评估、前沿研究与具身智能官网。

- 29 个交互数据演示，五个数据研究专题、四个具身智能专题。
- 双方案对照、同步检查探针、过程追溯与会话实验记录。
- 统一导航、研究预览、约 580ms 光学转场和减少动态效果支持。
- 本地图片、字体、视频与 72 条双语预渲染路由。

部署见 [DEPLOYMENT.md](DEPLOYMENT.md)。最终发行说明见 [RELEASE-R32.md](RELEASE-R32.md)。

开发：`npm ci`，然后 `npm run dev`。验证：`npm run qa`。

普通静态部署必须使用 `VITE_STATIC_EXPORT=true npm run build`，以启用邮件草稿模式。源码默认构建用于现有带收件接口的线上版本。

所有演示明确区分合成示例、简化计算与真实业务能力；不将浏览器计算标作官方模型成绩。
