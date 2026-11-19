import { SITE_EMAIL } from "./content.js";

export const PRODUCT_FAMILIES = [
  { id: "expert", zh: "专家知识数据", en: "Expert knowledge", zhLead: "把专业判断变成可训练、可复核的数据。", enLead: "Specialist judgment, structured for training and independent review." },
  { id: "agent", zh: "Agent 与后训练", en: "Agent & post-training", zhLead: "保留行动过程，也解释失败与修正。", enLead: "Action traces, failure attribution and improved behavior." },
  { id: "benchmark", zh: "可执行评测任务", en: "Executable evaluation", zhLead: "交付任务、环境与验证，而不止一道题。", enLead: "Tasks, environments and verification delivered together." },
];

// Scoping descriptions derived from the ten existing program pages.
// Formats, volumes, access and acceptance thresholds remain project-specific.
export const DATA_PRODUCTS = [
  { id: "finance", family: "expert", caseSlug: "financial-reasoning", image: "finance", demo: "finance", unit: "TASK + EVIDENCE",
    zh: { title: "金融推理与证据", goal: "跨财报、政策和研究材料，训练有依据的专业判断。", object: "长上下文问题、专家答案与来源跨度", output: "题目、专家参考、引用跨度、反证与裁决记录", validation: "期间与版本核对、独立盲审、证据跨度验收", use: "金融 SFT、证据化推理、专家 Golden Set" },
    en: { title: "Financial reasoning", goal: "Ground professional judgment across statements, policy and research.", object: "Long-context questions, expert answers and source spans", output: "Tasks, expert references, citations, counter-evidence and rulings", validation: "Period and version checks, independent review and evidence-span acceptance", use: "Finance SFT, grounded reasoning and expert golden sets" } },
  { id: "legal", family: "expert", caseSlug: "legal-long-context", image: "legal", unit: "CLAIM + SOURCE",
    zh: { title: "法律长文档", goal: "在合同、附件、法规与修订记录之间核验专业结论。", object: "多文档任务、法律判断与文本版本", output: "问题、专家答案、条款引用、法域边界与裁决理由", validation: "实质性主张与来源对齐、独立法律复核、分歧裁决", use: "法律长上下文、专业问答与引用核验评测" },
    en: { title: "Legal long context", goal: "Review professional conclusions across contracts, regulation and revisions.", object: "Multi-document tasks, legal judgments and text versions", output: "Questions, expert answers, clause references, jurisdiction and rulings", validation: "Claim-to-source alignment, independent legal review and adjudication", use: "Legal long context, expert QA and citation evaluation" } },
  { id: "medical", family: "expert", caseSlug: "medical-evidence", image: "medical", demo: "medical", unit: "QUESTION + EVIDENCE",
    zh: { title: "医学循证与安全", goal: "让研究人群、干预、结局和证据等级共同约束答案。", object: "循证问题、PICO 结构与来源证据", output: "任务、专家参考、证据等级、置信边界与升级原因", validation: "来源核验、指南一致性、高风险结论双重医学复核", use: "医学知识数据、证据问答与安全边界评测" },
    en: { title: "Medical evidence", goal: "Constrain answers with population, intervention, outcomes and evidence grade.", object: "Evidence questions, PICO structures and sources", output: "Tasks, expert references, evidence grades, uncertainty and escalation", validation: "Source checks, guideline alignment and dual review of high-risk conclusions", use: "Medical knowledge, evidence QA and safety-boundary evaluation" } },
  { id: "geology", family: "expert", caseSlug: "geoscience-synthesis", image: "geology", unit: "INTERVAL + LINEAGE",
    zh: { title: "地学多源解释", goal: "把测井、岩芯、层位、图件与报告组织成可追溯解释。", object: "多源资料任务、深度区间与专家结论", output: "问题、解释结果、来源版本、区间对齐与不确定性", validation: "来源链与区间完整性检查、高影响解释独立复核", use: "地学知识推理、多源对齐与专业解释评测" },
    en: { title: "Geoscience interpretation", goal: "Connect logs, core, intervals, maps and reports to traceable interpretation.", object: "Multi-source tasks, depth intervals and expert conclusions", output: "Questions, interpretations, source versions, interval links and uncertainty", validation: "Source lineage, interval completeness and independent specialist review", use: "Geoscience reasoning, source alignment and interpretation evaluation" } },
  { id: "education", family: "expert", caseSlug: "education-assessment", image: "education", unit: "PROBLEM + RUBRIC",
    zh: { title: "教育任务与诊断", goal: "将知识依赖、题目能力目标与学生误区连接起来。", object: "原创题目、参考解、步骤量规与误区", output: "任务、知识目标、参考解、步骤评分与典型误区", validation: "教师复算、量规一致性、模型试跑与难度校准", use: "教育推理、步骤反馈与学习诊断评测" },
    en: { title: "Education & assessment", goal: "Connect concept dependencies, task objectives and misconceptions.", object: "Original problems, references, step rubrics and misconceptions", output: "Tasks, objectives, reference solutions, step scoring and misconception sets", validation: "Teacher solves, rubric agreement, model pilots and difficulty calibration", use: "Educational reasoning, step feedback and learning-diagnosis evaluation" } },
  { id: "agent", family: "agent", caseSlug: "agent-trajectory", image: "trajectory", demo: "agent", unit: "ACTION + OBSERVATION",
    zh: { title: "长程 Agent 轨迹", goal: "解释模型在哪里偏离目标，以及什么修正能够恢复任务。", object: "计划、工具调用、观察、回退与最终产物", output: "完整轨迹、关键节点、失败归因、修正路径与偏好对", validation: "过程与结果分开评审、关键节点双评、评委复核", use: "Agent SFT、偏好学习、失败诊断与行为评测" },
    en: { title: "Long-horizon agent traces", goal: "Explain where execution fails and which correction restores the task.", object: "Plans, tool calls, observations, recovery and final artifacts", output: "Traces, critical nodes, failure attribution, corrected paths and preference pairs", validation: "Separate process and outcome review, dual node review and judge checks", use: "Agent SFT, preference learning, failure diagnosis and behavior evaluation" } },
  { id: "stem", family: "benchmark", caseSlug: "stem-challenge-sets", image: "stem", unit: "TASK + REFERENCE + VERIFIER",
    zh: { title: "STEM 原创难题", goal: "构造需要专业知识和多步推导、答案可验证的原创任务。", object: "数学、物理、化学、生物与计算机科学题目", output: "原创题面、参考推导、评分量规、验证器与难度记录", validation: "独立求解、答案检查、模型试跑与污染风险筛查", use: "高难推理训练、私有 Challenge Set 与回归评测" },
    en: { title: "Original STEM challenges", goal: "Construct original tasks requiring specialist knowledge and verifiable reasoning.", object: "Mathematics, physics, chemistry, biology and computer-science problems", output: "Prompts, reference derivations, rubrics, verifiers and difficulty records", validation: "Independent solves, answer checks, model pilots and contamination screening", use: "Hard-reasoning training, private challenge sets and regression evaluation" } },
  { id: "mle", family: "benchmark", caseSlug: "mle-mls-benchmark", image: "mle", unit: "EXPERIMENT + ARTIFACT",
    zh: { title: "MLE / MLS 实验评测", goal: "同时判断工程任务能否完成，以及实验改进是否可复现。", object: "数据、基线、预算、运行环境与评分器", output: "任务包、环境、实验日志、产物、指标与独立复跑证据", validation: "数据和环境锁定、指标核验、消融与科学性审阅", use: "机器学习工程、研究方法改进与实验能力评测" },
    en: { title: "MLE / MLS experiments", goal: "Evaluate engineering completion and independent reproduction of claimed gains.", object: "Data, baselines, budgets, environments and graders", output: "Task packs, environments, logs, artifacts, metrics and rerun evidence", validation: "Data and environment locks, metric checks, ablations and scientific review", use: "ML engineering, research-method improvement and experimental evaluation" } },
  { id: "program", family: "benchmark", caseSlug: "programbench-reconstruction", image: "program", unit: "SPECIFICATION + TESTS",
    zh: { title: "程序行为重建", goal: "从行为规格重建程序，并以隐藏测试核验系统行为。", object: "行为规格、可执行参考与边界条件", output: "任务包、接口协议、隐藏测试与等价性验证记录", validation: "接口、状态、错误和边界测试；评分器独立复验", use: "ProgramBench 型系统重建与程序行为评测" },
    en: { title: "Program reconstruction", goal: "Rebuild programs from behavior specifications and verify them with hidden tests.", object: "Behavior specs, executable references and boundary conditions", output: "Task packs, interface protocols, hidden tests and equivalence checks", validation: "Interface, state, error and boundary tests; independent grader replication", use: "ProgramBench-style reconstruction and behavioral evaluation" } },
  { id: "swe", family: "benchmark", caseSlug: "frontier-swe", image: "swe", demo: "swe", unit: "REPOSITORY + PATCH + CI",
    zh: { title: "仓库级软件工程", goal: "在陌生仓库完成多文件实现，同时保护回归和环境复现。", object: "仓库快照、任务说明、隔离环境与工程轨迹", output: "任务包、容器、补丁、测试、日志与验证器结果", validation: "CI 复跑、回归保护、程序化验证与独立工程审阅", use: "DeepSWE / FrontierSWE 型长程工程训练与评测" },
    en: { title: "Repository engineering", goal: "Implement multi-file changes in unfamiliar repositories with regression protection.", object: "Repository snapshots, task briefs, isolated environments and traces", output: "Task packs, containers, patches, tests, logs and verifier results", validation: "CI reruns, regression checks, programmatic verification and engineering review", use: "DeepSWE / FrontierSWE-style long-horizon training and evaluation" } },
];

export function findProduct(id) {
  return DATA_PRODUCTS.find((product) => product.id === id);
}

export function productRequestPath(id, intent = "sample") {
  const product = findProduct(id);
  return product ? `/contact?product=${product.id}&intent=${intent === "pilot" ? "pilot" : "sample"}` : "/contact";
}

export function buildEnquiry({ productId, lang = "en", intent = "pilot" } = {}) {
  const product = findProduct(productId);
  const zh = lang === "zh";
  const sample = intent === "sample";
  const title = product?.[zh ? "zh" : "en"].title || (zh ? "项目合作" : "Project collaboration");
  const subject = zh ? `[AxisX] ${sample ? "样例申请" : "试点咨询"} · ${title}` : `[AxisX] ${sample ? "Sample request" : "Pilot enquiry"} · ${title}`;
  const body = zh
    ? `您好，\n\n我希望${sample ? "了解以下方向的数据样例与适用范围" : "讨论以下方向的试点"}：${title}\n\n公司/团队：\n训练或评测目标：\n任务领域、语言或环境：\n现有样本（如有）：\n期望时间（如已确定）：\n\n请协助确认${sample ? "样例可提供范围、交付结构与获取条件" : "任务范围、交付物与验收方式"}。\n`
    : `Hello,\n\nI would like to ${sample ? "review sample availability and suitability" : "discuss a pilot"} for: ${title}\n\nCompany / team:\nTraining or evaluation goal:\nDomain, language or environment:\nCurrent samples, if available:\nPreferred timing, if known:\n\nPlease help confirm ${sample ? "sample scope, delivery structure and access conditions" : "task scope, deliverables and acceptance"}.\n`;
  return { title, subject, body, emailHref: `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}
