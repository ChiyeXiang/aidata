# R23 视觉与动效资产

## 新增图片

两张图片由 OpenAI 图像生成工具制作，用作数据关系的品牌视觉隐喻，不代表真实仪器、客户项目或产品截图。

| 主题 | 原始文件 | 网页素材 | 使用位置 |
| --- | --- | --- | --- |
| 证据档案 | public/visuals/originals/evidence-r23.png | evidence-r23-1440.webp、evidence-r23-720.webp | 首页证据与验证场景、导航预览 |
| 长程记忆 | public/visuals/originals/memory-r23.png | memory-r23-1440.webp、memory-r23-720.webp | 首页时序场景、Axis Edge 数据实验室、导航预览 |

原始尺寸为 1672 × 941。网页版本按等比例压缩，使用 responsive srcset；展示区域可裁切，但不拉伸。

### Evidence prompt

Use case: stylized-concept. Asset type: premium enterprise AI data website editorial visual for AxisX. Create a cinematic landscape 16:9 high-end studio photograph-like CGI of an evidence archive as a precise sculptural object. Seven thin smoked optical glass planes are suspended in parallel, staggered vertically above a charcoal machined titanium base, a fine silver filament traversing and linking the planes. The surfaces contain delicate etched abstract linework, never any readable UI, letters, labels or numbers. One restrained icy cyan glint, almost monochrome graphite, platinum and mist. Physical optical depth, authentic refraction, fine brushed material, shadows with detail. Object occupies center-right, generous black negative space around it, seamless very dark navy background. Architectural museum exhibition quality, macro lens, subtle film grain, beautiful side lighting. Avoid neon rainbow, excessive bloom, sci-fi spaceship, circuit-board clichés, spheres, large X logos, grids of cards, words, watermarks. This is a visual metaphor for data provenance, not a screenshot or diagram.

### Memory prompt

Use case: stylized-concept. Asset type: landscape 16:9 hero visual for Axis Edge Data Lab, an elite AI task data research studio. Premium editorial physical CGI rendered with photographic realism: an open circular precision instrument, three thin incomplete arcs of brushed platinum suspended at different angles above a graphite surface, each arc composed of small aligned smoked glass segments, and one fine pale icy blue line joining the segments through depth. The object represents long-horizon memory and evolving evidence. Gallery-quality sculptural composition, off-center right with beautiful depth, deep dark ink navy seamless background, subtle haze only at distance, razor-sharp foreground optical edges, restrained cold softbox reflections, no oversaturated colors. Contemporary scientific instrument meets architectural sculpture. The surfaces must be elegant and tactile. No words, letters, labels, numbers, logos, HUD, dashboard UI, spaceship, chrome balloon, excessive bloom, neon purple, rainbow or large X. Wide negative space left for live webpage typography. Match a luxury enterprise website using graphite, ivory, muted silver and tiny icy cyan highlights.

## 视频

本次重新处理 32 个既有工作台演示视频：20 个双语行业场景、10 个背景、2 个合集。不是新增实拍或生成式视频。输出为 1280 × 720、24 fps、无音轨 H.264；场景约 6.67 秒，合集约 14.58 秒。采用交叠淡化，并将最后一段接回首帧。移除原视频底部时间线。

`scripts/refine-films-r23.py` 用于在原始视频生成后再次处理；先执行原项目视频生成脚本，使用 12 秒原始场景母片。`.video-r23/` 为本地中间缓存，不作为网页素材交付。

## 交互与可访问性

- 首页三段视觉每 3.6 秒切换，手动选择及键盘聚焦暂停，可继续播放。
- 视口外及后台页面暂停；遵循 prefers-reduced-motion。
- 导航采用共享光线、磨砂背板、分组渐入和离场过渡。Escape 收起并返回触发按钮。
- 低于 480 px 的视觉选择器为两列，避免英文标签裁切。
- 视频解码首帧准备好后才淡出封面，隐藏播放控件，保留失败回退。

## 本次检查

自动检查：52 条路由、目录与样例、导航、双语文本、媒体回退、三段视觉选择；32 个修改视频完整解码通过。
浏览器检查：桌面三段视觉与导航快速切换、Escape 焦点恢复；390/320 px 容器中的中英页面与手机导航；子午台视频可见时静音自动播放。
