# AxisX V20 内容来源

## 目录与案例

产品范围来自已合并的 V7 目录，保留原始 `catalog.js`、`engineering.js`、`dataset-examples.js`。新增说明是对原规格的采购语言解释，不扩充现货容量或添加未经证实的业绩。自定义数据是需求入口，不被计入 24 个目录产品。

十个案例的文字、规模与原有声明延续 V18 / V17。新工作台图与其中的模拟文本不构成这些案例的项目证据，也不对应实际客户系统。原有 32 段视频保持原文件。

## 企业项目与交付合作方

来源：用户提供的 `AxisX_Pitch_Design_Final(5).pptx`，第 9 页。

原页标题：“参与过的企业项目及交付合作方”。原页说明包含“项目经历包含通过合作伙伴参与的项目”。第 9 页演讲者备注确认企业标识对应参与项目，部分通过合作伙伴。

展示企业：百度、字节跳动、阿里云、高德地图、比亚迪、广汽传祺、中国航空工业、金邦达、多邻国、学而思、威士顿、文思海辉、高新数科、数据堂。

原始标识从该页提取，保存在 `public/project-experience/`，未改造品牌标识。行业筛选仅按机构业务类型分组，不推断具体采购内容、合同关系或交付数量。未把任何企业名称绑定到某个脱敏案例或某种基准数据。未将资本合作表述为投资。

## 领域覆盖与数字

领域覆盖由现有目录及公司内容细分为 12 类，包括从原组合条目中拆开的地学和教育，以及目录已经覆盖的 Agent、知识工作。不是新增客户、资质或业绩承诺。

24 为目录数量；10 为案例数量；6 为质量维度。原官网 102+ 机构触达口径沿用，未独立核验。不得为提高视觉精确感编造 1,750+ 等公司规模数据。

## 视觉

两张抽象品牌配图与十张领域工作台图由内置 image_gen 生成。工作台生成提示词、项目路径及模式记录在 `DESIGN-ASSETS.json`；页面将工作台标为设计示意。图片中的示意文字和计算不用于验收；可操作的核验台使用 `src/verification.js` 的确定性计算。

品牌配图设计简述：
- `public/visuals/axisx-optical-data-v19.png`：浅色精密光学玻璃、深蓝金属和钴蓝光束；右侧主体，左侧留白，作为数据结构抽象品牌视觉。
- `public/visuals/axisx-evidence-layers-v19.png`：深蓝背景中的光纤与叠层玻璃，说明版本化数据和验证依据的连接；没有真实设备或数据指标声明。

配图用于品牌与界面概念展示，不作为科学图表、真实截图或项目业绩证据。字体许可证在 `public/FONT-LICENSE.txt` 与 `src/fonts/OFL.txt`。

## V20 专家网络与 Axis Edge

来源：本次上传的 `AxisX_专家网络与Axis_Edge实验室_新增两页.pptx`（两页），以及用户在本轮给出的 900+ 专家、国际分布、前沿数据研究和持续技术交流说明。

第 1 页：900+ 专家、10 个核心领域、4 类交付角色（Author、Solver、Reviewer、Adjudicator）。该页已声明地区分布与档案记录为示例。网站沿用这一界定，不发布真实个人履历或编造实际国家分布。1+1 模式指一名领域专家配套数据生产小组，不解释为固定只有两个人。

第 2 页：Lifelong EP001、90 天、1,593 条事件、279 份多格式附件、363 道评测题、13 名参与者、4 个工作群与 4 组私聊、8 类任务；题目附答案与证据字段，按题配置数值容差或语义判据。该页说明为虚构化并购场景。原始 Lifelong 数据包未随本轮文件提供，因此这些数字是对公司研究材料的引用，不是本次重新统计结果。

PPT 研究界面中的更新数值 19,991.34、旧值 20,654.64、变更 −663.30 与数值范围 19,991.33–19,991.35 被用于本地简化核验。界面的角色选择与两个证据版本用于说明信息边界，不声明是原始事件回放。

## V20 上传界面

十张 Meridian 图片使用上传文件原始字节，按图中功能分别命名为 finance、legal、medical、stem、trajectory、mle、program、swe、geology、education，保存在 `public/meridian/screens/`。不改变图片内容。所有图均为 DEMO WORKSPACE 概念；不把图中人物、客户材料、运行记录或数值当作真实项目证据。

从上传 PPT 原样提取的 `image2.png` 与 `image4.png` 分别保存为 `public/research/expert-network-v20.png`、`public/research/lifelong-ep001-v20.png`。未为本轮另行生成图片。

## 外部研究参考

以下官方来源于本轮查阅，只支持研究方向说明，不构成 AxisX 的合作、授权或成绩声明：

- LongMemEval-V2 官方仓库：https://github.com/xiaowu0162/LongMemEval-V2 — 长期记忆、动态状态、工作流知识、环境假设。
- Terminal-Bench-Science 官方介绍：https://www.tbench.ai/news/terminal-bench-science-0-1 — 科学研究工作流、执行产物与任务特定验证。
- SciCode 官方页面：https://scicode-bench.github.io/ — 科研知识、代码与领域数值检查。

## V21

无新增公司业绩或规模声明。900+ 及 EP001 数值沿用 V20 来源。首页视窗使用此前上传的子午台图片；没有把它标为真实客户系统。新增英文文本为现有样例的界面译文，原始附件与导出样本不变。实验室时序线为概念示意，并非实验曲线。

## V22 A2A 研究样例与未来页

A2A 概念依据官方文档（2026-10-16 核对）：https://a2a-protocol.org/latest/topics/key-concepts/ 与 https://a2a-protocol.org/latest/specification/ 。协议包含代理能力描述、任务、消息和产物等概念。本站 A2A-001 是为研究展示设计的浏览器交互原型；未接入真实代理或声称协议合规认证。3 类角色、3 种场景、4 个研究维度是本页实际样例范围，不是生产规模或性能数据。JSON 导出是合成研究材料。版本核验通过仅代表版本条件满足，仍需其他验收。

未来页的长期状态、智能体协作和持续评测为 AxisX 的研究方向表达，不添加未经提供的客户合作、成果排名或性能数字。原有 EP001 与专家规模仍沿用公司材料。

## V23 对外展示范围

按用户要求，所有点名客户/合作企业的区块与相应 logo 退出本次发布。历史文档若提到这些素材，仅为版本来源记录。首页四组展示值为 24+、10+、102+、6+。精确任务参数、金额与评测结果保持原值。

30 个专家档案为人工编写的合成能力范例，学术训练、年限、地区、工具和任务背景均属于示例设计；没有从私有人员库取得真实履历，也不指向可识别个人。900+ 的整体网络规模沿用公司口径。界面保留简洁的合成范例标识。

Axis Edge Logo 使用已提供的 Axis Edge Research Lab logo lockup.png；专家网络配图复用此前设计。新视频采用现有 10 张子午台界面图片作为导览底图，新增中英文步骤、区域高亮与任务说明。非真实实时录屏。

## V24 UI and media provenance

No media was regenerated in V24. All supplied Meridian screens, 20 localized workflow walkthroughs, 2 reels and 10 background clips are preserved. The homepage HTML interactions and three-stage delivery structure are explanatory examples, not live project telemetry. The map filters the synthetic capability profiles; it does not assert per-region headcounts. Lifelong shows two illustrative source-version snapshots with values already present in the supplied EP001 material. A2A animates the existing local research fixtures.

## Unified navigation and frontier protocols · R27

- Flex-RSI: https://flex-rsi.github.io/ — budget declaration, traceable iterations and final held-out evaluation inform the RSI protocol. No external benchmark results are presented as AxisX results.
- NVIDIA Cosmos: https://research.nvidia.com/publication/2025-01_cosmos-world-foundation-model-platform-physical-ai — world-model research context. AxisX branch schema and acceptance checklist are proposed project specifications.
- Isaac Lab: https://isaac-sim.github.io/IsaacLab/ — simulation and domain randomization context; mechanical parameters, solver versions and reproducibility are explicit scoping fields.
- Open X-Embodiment: https://robotics-transformer-x.github.io/ — cross-embodiment data context. The episode inspector explicitly distinguishes schema normalization from physical action alignment.
- Research templates are labelled proposals. Placeholder values are not collected records or performance claims; final thresholds and scope require pilot calibration.

## R28 · Focused embodied intelligence references

- RoboTwin 2.0: https://robotwin-platform.github.io/ — official project; bimanual manipulation and domain randomization. https://robotwin-platform.github.io/doc/tasks/handover_block.html — concrete handoff task.
- BEHAVIOR-1K: https://behavior.stanford.edu/ — official project; long-horizon household activities and formal goal conditions.
- FurnitureBench: https://clvrai.github.io/furniture-bench/ and https://clvrai.github.io/furniture-bench/docs/index.html — official project/docs; reproducible real-world assembly and accompanying simulator.
- These are public task-design references, not affiliation claims or inventories of datasets offered for resale. AxisX perspectives are editorial inferences about useful data structure, not published benchmark findings.
- New browser demos are explicit analytical illustrations: timestamp skew, Euler-step 1D friction/reflection, Euler–Bernoulli cantilever, symmetric quasi-static grip conditions. RSI study uses fictional scores to explain validation selection vs held-out testing. No demo is presented as measured robot/model performance or a production physics solver.
