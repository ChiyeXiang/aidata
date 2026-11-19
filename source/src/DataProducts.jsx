import {Icon} from './Interface';
import React from "react";
import { DATA_PRODUCTS, PRODUCT_FAMILIES, findProduct, productRequestPath } from "./products.js";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function ProductLink({ route, to, children, className = "" }) {
  const href = `${BASE}${route.lang === "zh" ? "/zh" : ""}${to}`;
  return <a className={className} href={href} onClick={(event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    route.navigate(to, route.lang);
  }}>{children}</a>;
}

export function ProductOverview({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  return <section className="product-overview paper-section" aria-labelledby="product-overview-title">
    <div className="product-overview-head"><div><span className="eyebrow">01 / {zh ? "数据与评测产品" : "DATA & EVALUATION PRODUCTS"}</span><h2 id="product-overview-title">{zh ? "从专业知识，\n到模型的下一步行动。" : "From specialist knowledge\nto the model’s next action."}</h2></div><p>{zh ? "十个现有任务方向。每个方向都能进入具体交付结构、验证方式和样例沟通。" : "Ten existing task directions, with delivery structures, verification methods and a path to discuss samples."}</p></div>
    <div className="product-overview-families">{PRODUCT_FAMILIES.map((family, index) => <article key={family.id} className={`product-family-${family.id}`}>
      <div className="product-family-index"><span>0{index + 1}</span><span>{family.id === "expert" ? "KNOWLEDGE" : family.id === "agent" ? "BEHAVIOR" : "EXECUTION"}</span></div>
      <h3>{family[lang]}</h3><p>{family[zh ? "zhLead" : "enLead"]}</p>
      <div className="product-direction-links">{DATA_PRODUCTS.filter(product => product.family === family.id).map(product => <ProductLink route={route} to={`/services?product=${product.id}`} key={product.id}><span>{product[lang].title}</span><Icon name="arrow"/></ProductLink>)}</div>
    </article>)}</div>
    <div className="product-overview-bottom"><p>{zh ? "从任务规格到独立验证，交付内容按目标能力与验收范围确定。" : "From task specification to independent verification; scope follows the target capability and acceptance requirements."}</p><ProductLink route={route} to="/services" className="product-action">{zh ? "查看产品与交付规格" : "Explore products & deliverables"}<Icon name="arrow"/></ProductLink></div>
  </section>;
}

export function ProductExplorer({ route }) {
  const { lang, search = "" } = route;
  const zh = lang === "zh";
  const detailRef = React.useRef(null);
  const selectProduct = (id) => {
    route.navigate(`/services?product=${id}`, lang, { scroll: false });
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches) {
      window.requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
    }
  };
  const selected = findProduct(new URLSearchParams(search).get("product")) || findProduct("stem");
  const copy = selected[lang];
  const fields = [[zh ? "任务单元" : "Task unit", copy.object], [zh ? "交付组成" : "Delivery package", copy.output], [zh ? "验证方式" : "Verification", copy.validation], [zh ? "模型用途" : "Model use", copy.use]];
  return <section className="product-explorer paper-section" aria-labelledby="product-explorer-title">
    <div className="product-explorer-head"><span className="eyebrow">01 / {zh ? "完整任务方向" : "ALL TASK DIRECTIONS"}</span><h2 id="product-explorer-title">{zh ? "先找到任务，\n再看交付。" : "Find your task.\nThen inspect the delivery."}</h2><p>{zh ? "所有方向直接展示。选择一个，查看任务单元、交付组成、验证方式和模型用途。" : "Every direction is visible. Select one to inspect the task unit, delivery package, verification and model use."}</p></div>
    <nav id="product-picker" className="product-picker" aria-label={zh ? "选择数据方向" : "Choose a data direction"}>{PRODUCT_FAMILIES.map(family => <div key={family.id} className={`product-picker-family product-family-${family.id}`}><h3>{family[lang]}</h3>{DATA_PRODUCTS.filter(product => product.family === family.id).map(product => <button type="button" key={product.id} aria-controls="product-detail" aria-pressed={selected.id === product.id} className={selected.id === product.id ? "selected" : ""} onClick={() => selectProduct(product.id)}><span>{product[lang].title}</span><span aria-hidden="true">{selected.id === product.id ? "●" : "↗"}</span></button>)}</div>)}</nav>
    <article id="product-detail" ref={detailRef} className="product-detail" aria-labelledby="product-detail-title">
      <a className="product-back-link" href="#product-picker">← {zh ? "选择其他方向" : "Choose another direction"}</a>
      <div className="product-detail-intro"><span className="product-detail-unit">{selected.unit}</span><h2 id="product-detail-title">{copy.title}</h2><p>{copy.goal}</p><div className="product-detail-actions"><ProductLink route={route} to={productRequestPath(selected.id)} className="product-action">{zh ? "获取数据样例" : "Request data samples"}<Icon name="arrow"/></ProductLink><ProductLink route={route} to={productRequestPath(selected.id, "pilot")} className="product-secondary-action">{zh ? "讨论试点" : "Discuss a pilot"}<Icon name="arrow"/></ProductLink></div></div>
      <figure className="product-detail-visual"><img src={`${BASE}/meridian/v23/${selected.image}-${lang}.jpg`} alt={zh ? `${copy.title} 工作流结构示例` : `${copy.title}: illustrative workflow structure`} width="1280" height="720" loading="lazy" /><figcaption>{zh ? "工作流结构示例 · 数据样例通过邮件获取" : "Illustrative workflow structure · Data samples available by enquiry"}</figcaption></figure>
      <dl className="product-specification">{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="product-sample-row"><div><span className="product-sample-label">{zh ? "公开预览与样例" : "PREVIEWS & SAMPLES"}</span><p>{selected.demo ? (zh ? "可以先查看虚构数据构成的交互流程，再联系我们核对实际数据样例。" : "Explore an interactive workflow using fictional data, then enquire about actual data samples.") : (zh ? "公开页提供任务方法与工作流说明。如需数据样例，请联系我们确认可提供范围。" : "The public page explains task methods and workflows. Enquire to confirm the scope of available data samples.")}</p></div><div><ProductLink route={route} to={selected.demo ? `/lab?demo=${selected.demo}` : `/work/${selected.caseSlug}`} className="product-secondary-action">{selected.demo ? (zh ? "查看交互流程" : "Explore the workflow") : (zh ? "查看项目方法" : "View the program method")}<Icon name="arrow"/></ProductLink></div></div>
      <p className="product-scope-note">{zh ? "以上用于项目范围讨论。数据格式、授权、数量、周期与验收阈值需结合样本确认；公开 Benchmark 名称描述任务方法，不代表官方合作。" : "These specifications support scoping. Data format, licensing, volume, timing and acceptance thresholds are agreed against samples. Public benchmark names describe task methods, not official affiliation."}</p>
    </article>
  </section>;
}
