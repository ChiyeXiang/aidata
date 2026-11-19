import {Icon} from './Interface';
import React, { useEffect, useState } from "react";
import { WorkflowReview } from "./VerificationDesk";
import { WORKFLOW_DEMOS } from "./lab";
import { SITE_EMAIL } from "./content";
import { DEMO_GUIDES, DEMO_STEP_INTERVAL_MS, formatElapsed, resolveDemoId } from "./demo-guide";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function ContactLink({ route, children, to = "/contact" }) {
  const href = `${BASE}/${route.lang}${to}`;
  return <a className="button-link light" href={href} onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); route.navigate(to, route.lang); } }}>{children}<Icon name="arrow"/></a>;
}

function FinanceCanvas({ lang, copy, stage }) {
  return <div className="lab-canvas finance-canvas">
    <div className="lab-canvas-head"><div><span>{lang==='zh'?'受控材料包':'CONTROLLED MATERIAL PACK'}</span><h3>{copy.materialTitle}</h3></div><b>{lang==='zh'?'V1.3 / 示例':'V1.3 / DEMO'}</b></div>
    <p className="lab-canvas-lead">{copy.materialLead}</p>
    <div className="finance-ledger">{copy.rows.map(([label, value, note], index) => <div className={stage === Math.min(index, 3) ? "is-current" : ""} key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="finance-findings"><header><span>{lang==='zh'?'结论与证据关联':'FINDINGS / EVIDENCE MAP'}</span><b>{Math.min(3, Math.max(1, stage))} / 3 {lang==='zh'?'已关联':'BOUND'}</b></header>{copy.findings.map(([id, finding, source], index) => <div className={stage >= index + 1 ? "is-complete" : ""} key={id}><span>{id}</span><p>{finding}</p><code>{source}</code></div>)}</div>
  </div>;
}

function MedicalCanvas({ lang, copy, stage }) {
  return <div className="lab-canvas medical-canvas">
    <div className="lab-canvas-head"><div><span>{lang==='zh'?'证据问题 / 示例':'EVIDENCE QUESTION / DEMO'}</span><h3>MED-EQ-018</h3></div><b>{lang==='zh'?'不含患者数据':'NO PATIENT DATA'}</b></div>
    <p className="medical-question">{copy.question}</p>
    <div className="pico-grid">{copy.pico.map(([key, value], index) => <div className={stage >= 1 && index <= stage ? "is-current" : ""} key={key}><strong>{key}</strong><p>{value}</p></div>)}</div>
    <div className="medical-sources"><header><span>{lang==='zh'?'来源':'SOURCE'}</span><span>{lang==='zh'?'类型':'TYPE'}</span><span>{lang==='zh'?'等级':'GRADE'}</span><span>{lang==='zh'?'用途':'USE'}</span></header>{copy.sources.map((row, index) => <div className={stage >= 2 && index <= stage - 1 ? "is-complete" : ""} key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div>
  </div>;
}

function AgentCanvas({ lang, copy, stage, traceMode, onTraceMode }) {
  const activeNodes = traceMode === "corrected" ? copy.correctedNodes : copy.nodes;
  return <div className="lab-canvas agent-canvas">
    <div className="lab-canvas-head"><div><span>{lang==='zh'?'轨迹复核 / 环境 3':'TRACE REVIEW / ENV-3'}</span><h3>RUN-0042</h3></div><b>{lang==='zh'?'可回放示例':'REPLAYABLE DEMO'}</b></div>
    <p className="agent-task">{copy.task}</p>
    <div className="trace-mode-switch"><button type="button" className={traceMode === "original" ? "active" : ""} onClick={() => onTraceMode("original")}>{lang==='zh'?'原始路径 / 7 次调用':'ORIGINAL / 7 CALLS'}</button><button type="button" className={traceMode === "corrected" ? "active" : ""} onClick={() => onTraceMode("corrected")}>{lang==='zh'?'修正路径 / 6 次调用':'CORRECTED / 6 CALLS'}</button></div>
    <div className="agent-trace">{activeNodes.map(([type, detail, state], index) => <div className={`${state === "FAIL" ? "is-fail" : ""} ${stage === index ? "is-current" : ""} ${stage > index ? "is-complete" : ""}`} key={`${traceMode}-${type}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{type}</strong><p>{detail}</p><b>{state}</b></div>)}</div>
    <div className="trace-compare">{copy.compare.map(([label, calls, result], index) => <div className={index === 1 && stage >= 4 ? "selected" : ""} key={label}><span>{label}</span><strong>{calls}</strong><small>{result}</small></div>)}</div>
  </div>;
}

function SweCanvas({ lang, copy, stage }) {
  return <div className="lab-canvas swe-canvas">
    <div className="lab-canvas-head"><div><span>{lang==='zh'?'仓库任务 / 固定快照':'REPOSITORY RUN / FROZEN SNAPSHOT'}</span><h3>ISSUE-87</h3></div><b>{lang==='zh'?'提交 8F1C2D':'COMMIT 8F1C2D'}</b></div>
    <p className="swe-issue">{copy.issue}</p>
    <div className="swe-workbench"><div className="swe-files"><header>{lang==='zh'?'变更文件':'CHANGE SET'}</header>{copy.files.map(([flag, file]) => <div key={file}><b>{flag}</b><span>{file}</span></div>)}</div><pre className="swe-diff">{copy.diff.map((line, index) => <code className={stage >= 2 && index <= stage + 1 ? "is-current" : ""} key={`${line}-${index}`}>{line}</code>)}</pre></div>
    <div className="swe-tests">{copy.tests.map(([suite, count, state], index) => <div className={stage >= 3 && index <= stage - 2 ? "is-complete" : ""} key={suite}><span>{suite}</span><strong>{count}</strong><b>{state}</b></div>)}</div>
    <pre className="swe-log">{copy.logLines.map((line, index) => <code className={stage >= Math.min(5, index + 1) ? "is-visible" : ""} key={line}>{line}</code>)}</pre>
  </div>;
}

function Canvas({ demo, lang, stage, traceMode, onTraceMode }) {
  const copy = demo[lang];
  if (demo.id === "finance") return <FinanceCanvas lang={lang} copy={copy} stage={stage} />;
  if (demo.id === "medical") return <MedicalCanvas lang={lang} copy={copy} stage={stage} />;
  if (demo.id === "agent") return <AgentCanvas lang={lang} copy={copy} stage={stage} traceMode={traceMode} onTraceMode={onTraceMode} />;
  return <SweCanvas lang={lang} copy={copy} stage={stage} />;
}

export function WorkflowLabPage({ route, embedded=false }) {
  const Wrapper=embedded?"section":"main",Title=embedded?"h2":"h1";
  const { lang } = route;
  const zh = lang === "zh";
  const initialDemoId = resolveDemoId(route.search);
  const [demoId, setDemoId] = useState(initialDemoId);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [traceMode, setTraceMode] = useState("original");
  const [mobilePanel, setMobilePanel] = useState("task");
  const demo = WORKFLOW_DEMOS.find((item) => item.id === demoId) || WORKFLOW_DEMOS[0];
  const copy = demo[lang];
  const guide = DEMO_GUIDES[demoId][lang];

  useEffect(() => { setDemoId(initialDemoId); }, [initialDemoId]);
  useEffect(() => { setStage(0); setElapsed(0); setRunning(false); setTraceMode("original"); setMobilePanel("task"); }, [demoId, lang]);
  useEffect(() => {
    if (!running) return undefined;
    const clock = window.setInterval(() => setElapsed(value => value + 1), 1000);
    return () => window.clearInterval(clock);
  }, [running, demoId]);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      const next = Math.min(stage + 1, copy.stages.length - 1);
      setStage(next);
      if (next === copy.stages.length - 1) setRunning(false);
    }, DEMO_STEP_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [running, stage, demoId, copy.stages.length]);

  const moveStep = (offset) => {
    setRunning(false);
    setStage(value => Math.max(0, Math.min(copy.stages.length - 1, value + offset)));
    setMobilePanel("task");
  };
  const togglePlayback = () => {
    if (!running && stage === copy.stages.length - 1) { setStage(0); setElapsed(0); }
    setRunning(value => !value);
  };

  return <Wrapper className={`workflow-lab-page ${embedded?"is-embedded":""}`}>
    <section className="lab-intro"><div><div className="eyebrow">AXISX / WORKFLOW LAB</div><Title>{zh ? "逐步检查任务、证据与验收。" : "Inspect tasks, evidence and acceptance step by step."}</Title></div><div className="lab-intro-note"><span><i />{zh ? "流程示例 · 虚构数据" : "ILLUSTRATIVE WORKFLOW · FICTIONAL DATA"}</span><p>{zh ? "选择一个方向，按步骤查看任务、关键判断与验收。可以手动阅读，也可以开启自动播放。" : "Choose a direction, then inspect the task, critical decisions and acceptance step by step. Read at your own pace or start automatic playback."}</p></div></section>
    <section className="lab-demo-switcher">{WORKFLOW_DEMOS.map((item, index) => <button className={`lab-demo-tab ${item.accent} ${item.id === demoId ? "active" : ""}`} type="button" onClick={() => { setDemoId(item.id); route.navigate(`/meridian?view=demos&demo=${item.id}`, lang, { scroll: false }); }} aria-pressed={item.id === demoId} key={item.id}><span>0{index + 1} / {item.code}</span><strong>{item[lang].short}</strong><small>{item.id === demoId ? (zh ? "正在显示" : "ACTIVE DEMO") : (zh ? "打开" : "OPEN")}</small></button>)}</section>
    <section className="lab-guide" aria-label={zh ? "演示阅读指引" : "Workflow reading guide"}>{guide.map((text, index) => <div key={text}><span>{(zh ? ["任务", "重点看什么", "交付什么"] : ["THE TASK", "WHAT TO INSPECT", "WHAT IS DELIVERED"])[index]}</span><p>{text}</p></div>)}</section>
    <section className={`lab-shell accent-${demo.accent}`}>
      <div className="lab-step-toolbar"><p aria-live={running ? "off" : "polite"}><span>{zh ? "步骤" : "STEP"} {String(stage + 1).padStart(2, "0")} / {String(copy.stages.length).padStart(2, "0")}</span><strong>{copy.stages[stage]}</strong> · {copy.stageNotes[stage]}</p><div className="lab-step-buttons"><button type="button" disabled={stage === 0} onClick={() => moveStep(-1)}>{zh ? "上一步" : "Previous"}</button><button type="button" disabled={stage === copy.stages.length - 1} onClick={() => moveStep(1)}>{zh ? "下一步" : "Next step"}</button></div></div>
      <header className="lab-shell-head"><div><span className="pulse" /><strong>{copy.name}</strong><small>{demo.code} / DEMO-RUN-01</small></div><div className="lab-run-state"><span>{running ? (zh ? "自动播放" : "AUTO PLAYBACK") : (zh ? "手动阅读" : "GUIDED READING")}</span><b>{formatElapsed(elapsed)}</b><button type="button" onClick={togglePlayback} aria-pressed={running}>{running ? (zh ? "暂停" : "PAUSE") : (zh ? "自动播放" : "AUTO PLAY")}</button></div><div className="lab-progress"><span style={{ width: `${((stage + 1) / copy.stages.length) * 100}%` }} /></div></header>
      <nav className="lab-mobile-nav" aria-label={zh ? "演示面板" : "Demo panels"}>{[["task", zh ? "任务界面" : "TASK"], ["steps", zh ? "执行步骤" : "STEPS"], ["qa", "QA"]].map(([key, label]) => <button className={mobilePanel === key ? "active" : ""} type="button" onClick={() => setMobilePanel(key)} aria-pressed={mobilePanel === key} key={key}>{label}</button>)}</nav>
      <div className={`lab-shell-grid mobile-${mobilePanel}`}>
        <aside className="lab-stages"><header><span>01 / {zh ? "执行队列" : "OPERATING QUEUE"}</span><b>{lang==='zh'?'流程协议 V1.0':'PROTOCOL V1.0'}</b></header>{copy.stages.map((name, index) => <button className={`lab-stage ${index === stage ? "active" : ""} ${index < stage ? "complete" : ""}`} type="button" onClick={() => { setStage(index); setRunning(false); }} key={name}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{name}</strong><small>{copy.stageNotes[index]}</small></div><i /></button>)}</aside>
        <Canvas demo={demo} lang={lang} stage={stage} traceMode={traceMode} onTraceMode={setTraceMode} />
        <aside className="lab-inspector"><header><span>{lang==='zh'?'质量检查':'02 / QA INSPECTOR'}</span><b>{demo.code}</b></header><div className="lab-current-step"><span>{zh ? "当前步骤" : "CURRENT STEP"}</span><strong>{copy.stages[stage]}</strong><p>{copy.stageNotes[stage]}</p></div><div className="lab-qa-grid">{copy.qa.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="lab-version-history"><span>{zh ? "版本记录" : "VERSION HISTORY"}</span>{copy.versionHistory.map(([version, note], index) => <p className={index === copy.versionHistory.length - 1 ? "current" : ""} key={version}><b>{version}</b>{note}</p>)}</div><div className="lab-review-panel"><span>{zh ? "复核分歧与裁决" : "REVIEW & RULING"}</span>{copy.review.map(([role, state, reason], index) => <div className={index === 2 ? "ruling" : ""} key={role}><b>{role}</b><strong>{state}</strong><p>{reason}</p></div>)}</div><div className="lab-activity"><span>{zh ? "本地运行记录" : "LOCAL RUN RECORD"}</span>{copy.activity.slice(0, stage + 1).map((item, index) => <p key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</p>)}</div></aside>
      </div>
      <footer className="lab-disclosure"><span>{zh?'虚构数据演示':'DEMO / FICTIONAL DATA'}</span><p>{copy.disclosure}</p><button type="button" onClick={() => { setStage(0); setElapsed(0); setRunning(false); setMobilePanel("task"); }}>{zh ? "回到第一步" : "BACK TO FIRST STEP"} <Icon name="arrow"/></button></footer>
    </section>
    <WorkflowReview key={`${demoId}-${lang}`} demoId={demoId} lang={lang} traceMode={traceMode} onTraceMode={setTraceMode}/>
    <section className="lab-method"><div className="lab-method-head"><div className="eyebrow">03 / {zh ? "演示边界" : "DEMO BOUNDARIES"}</div><h2>{zh ? "在明确的示例中，理解交付方法。" : "Understand the delivery method through clearly scoped examples."}</h2><p>{zh ? "仿真数据的职责是呈现字段关系、判断条件、异常路径和验收证据，而不是创造不存在的客户、项目或业绩。" : "Synthetic data should reveal field relationships, decision conditions, exception paths and acceptance evidence—not invent clients, engagements or performance."}</p></div><div className="lab-method-grid">{(zh ? [["业务逻辑", "每套演示使用不同的任务对象、证据结构和 QA 机制。"], ["材料版本", "示例材料、规则、环境和提交均使用明确的虚构编号。"], ["可复核性", "判断必须回到来源跨度、运行日志、测试或独立复核。"], ["公开边界", "演示不使用客户 Logo、真实材料、个人信息或未经许可的关系。"]] : [["Domain logic", "Each demo uses a distinct task object, evidence model and QA mechanism."], ["Material versions", "Example packs, rules, environments and commits use explicit fictional identifiers."], ["Reviewability", "Judgments resolve to source spans, run logs, tests or independent review."], ["Public boundary", "No client logos, real materials, personal data or unapproved relationships appear."]]).map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="lab-cta"><div><span>{zh ? "从演示进入真实项目" : "FROM DEMO TO PROJECT"}</span><h2>{zh ? "用一组样本校准任务与验收。" : "Calibrate the task and acceptance on a real sample."}</h2></div><div><p>{zh ? "把目标能力、可分享的样本、运行环境和安全边界发给我们。正式生产的规模、角色与控制将在查看材料后共同确认。" : "Send the target capability, shareable samples, runtime and security boundaries. Production volume, roles and controls are confirmed together after material review."}</p><ContactLink route={route} to={`/contact?product=${demoId}&intent=sample`}>{zh ? "获取此方向数据样例" : "Request data samples"}</ContactLink><a className="lab-email" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a></div></section>
  </Wrapper>;
}

export function TrustPage({ route }) {
  const zh = route.lang === "zh";
  const siteFacts = zh ? [["本地需求清单", "产品选择仅保存在当前浏览器；需求文字只保留于本次浏览，刷新后清除。邮件由使用者确认发送。"], ["纯静态网站", "公开站点没有账户、业务数据库或服务器端表单。"], ["本地项目架构器", "默认规划逻辑在浏览器内运行；输入不上传、不落库，刷新后清除。"], ["不接收网页文件", "站点没有上传入口；合作材料由使用者通过自己的邮件客户端发送。"], ["演示明确标识", "Workflow Lab 的机构、材料与数值均为虚构示例，不冒充客户系统或线上日志。"]] : [["Local data brief", "Product selections stay in this browser. Request text clears on refresh. Visitors review and send their own email."], ["Static public site", "The public site has no accounts, business database or server-side form."], ["Local project architect", "Planning logic runs in the browser by default; inputs are not uploaded or stored and clear on refresh."], ["No web file intake", "The site has no upload control; visitors send collaboration material through their own email client."], ["Explicit demo labeling", "Workflow Lab organizations, materials and values are fictional examples—not client systems or live logs."]];
  const controls = zh ? [["范围先行", "生产前确认任务单位、允许材料与工具、角色、验收方式和升级联系人。"], ["版本化执行", "SOP、样本、量规、环境与反馈使用明确版本，变更进入批次记录。"], ["角色分离", "生产、领域复核、QA 与裁决按项目需要分离，人员先通过任务资格筛选。"], ["证据化质量", "抽检、分歧、返修和裁决保留理由与状态，结果可以回到来源或运行证据。"], ["留存逐项约定", "访问、允许复用、返还、留存和删除方式在生产前按项目确认。"], ["关系审慎披露", "客户、机构和合作 Logo 只在关系存在且获准公开时使用。"]] : [["Scope before production", "Confirm task units, permitted materials and tools, roles, acceptance logic and escalation contacts."], ["Versioned execution", "SOPs, samples, rubrics, environments and feedback use explicit versions, with changes recorded by batch."], ["Role separation", "Production, specialist review, QA and adjudication are separated where required; contributors qualify on the task."], ["Evidence-based quality", "Sampling, disagreement, rework and rulings retain rationale and state so outcomes resolve to evidence."], ["Project-specific retention", "Access, permitted reuse, return, retention and deletion are confirmed before production."], ["Careful disclosure", "Client, institution and partner logos appear only when the relationship exists and public use is permitted."]];
  return <main className="trust-page">
    <section className="trust-hero"><div className="eyebrow">{zh ? "安全与信任 / TRUST" : "SECURITY & TRUST"}</div><h1>{zh ? "只写现在真正能做到的机制。" : "State the mechanisms that exist today."}</h1><p>{zh ? "这里区分公开网站已经实现的机制，以及可以写入具体项目的运营控制。安全、材料、工具和留存边界仍需在生产前逐项确认。" : "This page separates mechanisms implemented on the public site from operational controls that can be written into a specific project. Security, material, tool and retention boundaries are still confirmed before production."}</p><span className="trust-scope">{zh ? "公开机制说明 · 2026.09" : "PUBLIC IMPLEMENTATION SCOPE · 2026.09"}</span></section>
    <section className="trust-section"><div className="trust-section-head"><span>01 / {zh ? "网站现状" : "PUBLIC SITE"}</span><h2>{zh ? "没有后台，也把边界说清楚。" : "No backend, with explicit boundaries."}</h2></div><div className="trust-grid">{siteFacts.map(([title, body], index) => <article className="trust-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="trust-section trust-ops-section"><div className="trust-section-head"><span>02 / {zh ? "项目运营控制" : "PROJECT CONTROLS"}</span><h2>{zh ? "把要求写进任务、版本和证据。" : "Put requirements into tasks, versions and evidence."}</h2></div><div className="trust-ops-grid">{controls.map(([title, body], index) => <article className="trust-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="trust-boundaries"><div><span>03 / {zh ? "声明边界" : "CLAIM BOUNDARIES"}</span><h2>{zh ? "不把运营方法包装成认证。" : "Do not package operating methods as certification."}</h2></div><p>{zh ? "本站不声称 AxisX 已取得未公开核实的 ISO 27001、SOC 2 或其他认证；医学、法律与金融演示只说明数据工作方法，不提供诊断、法律意见或投资建议。" : "The site does not claim ISO 27001, SOC 2 or other certifications not publicly verified for AxisX. Medical, legal and financial demos explain data-work methods and provide no diagnosis, legal opinion or investment advice."}</p></section>
    <section className="lab-cta"><div><span>{zh ? "项目边界" : "PROJECT BOUNDARIES"}</span><h2>{zh ? "在生产前把控制写清楚。" : "Define controls before production."}</h2></div><div><p>{zh ? "如需讨论材料访问、工具限制、角色、验收与留存方式，请通过邮件发送项目概况。" : "To discuss material access, tool restrictions, roles, acceptance and retention, send a project brief by email."}</p><ContactLink route={route}>{zh ? "发送项目概况" : "Send a project brief"}</ContactLink></div></section>
  </main>;
}
