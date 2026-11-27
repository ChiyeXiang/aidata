import {DataTopicPage,DataTopicIndex} from './DataTopics';
import {DATA_TOPICS} from './data-topics';
import {PhysicalDirectionPage,BenchmarkFrontier} from './PhysicalExperience';
import {PHYSICAL_DIRECTIONS} from './physical-content';
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Icon, SiteRail, Splash, ProgressiveImage } from "./Interface";
import { VideoLibrary, CaseWorkspace } from "./Experience";
import { workbenchForCase, workbenchForImage } from "./workbenches";
import { CASES, COPY, DOMAINS, FUTURE, NETWORK_PROOF, PROCESS, PRODUCT_SYSTEMS, QUALITY, SERVICES, SITE_EMAIL, STATS } from "./content";
import { ARCHITECT_OPTIONS, buildBlueprint } from "./architect";
import { WORKFLOW_DEMOS } from "./lab";
import { TrustPage, WorkflowLabPage } from "./WorkflowLab";
import { ProductOverview, ProductExplorer } from "./DataProducts";
import { DATA_PRODUCTS, buildEnquiry, productRequestPath } from "./products";
import "./styles.css";
import "./v17.css";
import { CatalogProvider, CatalogPage, ProductHero, ProductIndex, SampleShowcase, BuyerButton, CatalogQuality, DeliveryPackagePreview } from "./Catalog";
import "./catalog/dataset-explorer.css";
import "./v18.css";
import "./v19.css";
import "./v20.css";
import "./v21.css";
import "./v22.css";
import "./v23.css";
import "./v24.css";
import "./site-edition.css";
import "./precision.css";
import "./experience.css";
import "./refinement.css";
import "./cinematic.css";
import "./editorial-r24.css";
import "./refinement-r25.css";
import "./atelier-r26.css";
import {EvidenceStudio} from "./EvidenceStudio";
import {SourceAtlas,ChapterNavigation} from "./SourceAtlas";
import {DataCinema} from "./DataCinema";
import {ArchiveJourney} from "./ArchiveJourney";
import {SiteSearch, ReadingPath, caseGroups} from "./SiteIndex";
import {HeaderMotion,WorkflowJourney} from "./BrandExperience";
import {assetUrl} from "./asset-path";
import {CaseExcerpt} from './CaseExcerpt';
import {MegaNavigation,MobileIndex} from './MegaNavigation';
import {PageInstrument} from './PageInstrument';
import {BlindReview} from './BlindReview';
import {ReliableVideo,useVisibleFilm} from "./Media";
import {FutureVisionPage} from "./Horizon";
import {RollingNumber} from "./Motion";
import {ExpertNetworkPage, AxisEdgePage, MeridianGallery, ResearchEntrances} from "./Frontier";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
const ARCHITECT_API_URL = import.meta.env.VITE_ARCHITECT_API_URL || "";
const asset = assetUrl;
const PUBLIC_SITE_URL = (import.meta.env.VITE_PUBLIC_SITE_URL || "https://www.ziwuxx.com/ai/data").replace(/\/$/, "");

import {EmbodiedPage,EmbodiedEntrance} from './Embodied';
import './frontier-r27.css';
import './unified-header.css';
import './design-r27.css';
import {SharedHeader} from './SharedHeader';
import {SITE_PAGES} from './site-navigation';
import './physical-r28.css';
import './experience-r29.css';
import './catalog-lab.css';
import './data-topics.css';
import './research-r31.css';

const META_COPY = {
  en: {
    "/": ["AxisX — Expert Data & Evaluation Infrastructure", "Expert-authored data, original challenge sets, agent trajectories and executable benchmarks for frontier AI teams."],
    "/products": ["Featured Data Directions · AxisX", "Explore software, agents, knowledge work, scientific reasoning and custom data. Inspect samples, compare specifications and build a request."],
    "/services": ["Data Products · AxisX", "Expert knowledge systems, post-training trajectories and executable benchmark engineering across regulated domains, STEM, ML and software."],
    "/methodology": ["Data Method · AxisX", "How AxisX defines valid tasks, preserves process evidence, verifies reproducibility and resolves expert disagreement."],
    "/delivery": ["Delivery System · AxisX", "A managed delivery system for qualification, calibration, version control, independent review, adjudication and batch acceptance."],
    "/work": ["Representative Programs · AxisX", "Sanitized case structures across finance, legal, medical, STEM, agent trajectories, ML engineering, software, geoscience and education."],
    "/meridian": ["Meridian Workbench · AxisX", "A product-development preview of task, run, evidence, review and QA workflows for complex AI data programs."],
    "/quality": ["Quality System · AxisX", "Evidence-based quality operations for expert data and executable evaluations, from calibration through acceptance."],
    "/future": ["Direction of Travel · AxisX", "Future directions for expert challenge sets, regulated-domain sandboxes, agent behavior data and executable evaluation."],
    "/architect": ["Project Architect · AxisX", "Build a local, non-persistent first-pass blueprint for an expert data, trajectory or benchmark pilot."],
    "/lab": ["Workflow Lab · AxisX", "Interactive, explicitly fictional workflow demos for finance evidence, medical safety, agent trajectories and repository engineering."],
    "/trust": ["Security & Trust · AxisX", "Current public-site mechanisms and project controls described without unverified certifications or client claims."],
    "/about": ["Company & Expert Network · AxisX", "How AxisX organizes specialist knowledge, university reach, verification engineering and managed delivery."],
    "/experts": ["Global Expert Network · AxisX", "900+ experts across an international network, ten core domains and four delivery roles."],
    "/edge": ["AxisEdge Future Data Lab · AxisX", "Original task data, longitudinal memory and agent-to-agent collaboration research."],
    "/contact": ["Collaborate with AxisX", "Start with a model capability boundary, shareable sample, runtime and acceptance logic, then define a verifiable pilot by email."],
  },
  zh: {
    "/": ["子午象限 AxisX — 专家数据与评测基础设施", "面向前沿模型团队，交付专家数据、原创 Challenge Set、Agent 轨迹与可执行 Benchmark。"],
    "/products": ["精选数据方向 · 子午象限 AxisX", "完整浏览软件工程、Agent、知识工作、科学推理与定制数据；查看结构样例、对比规格并生成采购需求。"],
    "/services": ["数据产品 · 子午象限 AxisX", "覆盖受监管领域专家数据、模型后训练轨迹，以及 STEM、机器学习与软件工程可执行评测。"],
    "/methodology": ["数据方法 · 子午象限 AxisX", "说明子午象限如何定义有效任务、保留过程证据、验证可复现性并裁决专家分歧。"],
    "/delivery": ["交付体系 · 子午象限 AxisX", "从人员资格、任务校准和版本管理，到独立复核、裁决与批次验收的托管交付体系。"],
    "/work": ["代表案例 · 子午象限 AxisX", "以脱敏结构呈现金融、法律、医学、STEM、Agent、机器学习、软件工程、地学与教育项目方法。"],
    "/meridian": ["子午台 · 子午象限 AxisX", "展示复杂 AI 数据项目中任务、运行、证据、复核与 QA 的产品开发预览。"],
    "/quality": ["质量体系 · 子午象限 AxisX", "面向专家数据与可执行评测，从校准到验收的证据化质量运营。"],
    "/future": ["未来方向 · 子午象限 AxisX", "围绕专家 Challenge Set、受监管领域 Sandbox、Agent 行为数据与可执行评测的演进方向。"],
    "/architect": ["项目架构师 · 子午象限 AxisX", "在浏览器本地生成专家数据、轨迹或 Benchmark 试点的初步蓝图，不上传也不保存输入。"],
    "/lab": ["交互工作流演示 · 子午象限 AxisX", "以明确标注的虚构数据演示金融证据、医学安全、Agent 轨迹与仓库工程工作流。"],
    "/trust": ["安全与信任 · 子午象限 AxisX", "只说明公开站点现有机制与可写入项目的运营控制，不虚构认证或客户关系。"],
    "/about": ["公司与专家网络 · 子午象限 AxisX", "说明子午象限如何组织垂类专家、高校触达、验证工程与托管式交付。"],
    "/experts": ["全球专家网络 · AxisX", "900+ 国际专家网络、10 个核心领域和 4 类交付角色。"],
    "/edge": ["AxisEdge 未来数据实验室 · AxisX", "前沿数据自研、长期记忆与 A2A 智能体协作研究样例。"],
    "/contact": ["合作联系 · 子午象限 AxisX", "从模型能力边界、可分享样本、运行环境与验收逻辑出发，通过邮件共同定义可验证试点。"],
  },
};

function publicPageUrl(path, lang) {
  const cleanPath = path === "/" ? "" : path;
  const languagePath = `/${lang}${cleanPath}`;
  return `${PUBLIC_SITE_URL}${languagePath || "/"}`;
}

function setMetaContent(attribute, key, content) {
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function setLinkHref(rel, href, hrefLang = "") {
  const selector = hrefLang ? `link[rel="${rel}"][hreflang="${hrefLang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", rel);
    if (hrefLang) node.setAttribute("hreflang", hrefLang);
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}

export function routeFromLocation() {
  let relative = window.location.pathname;
  if (BASE && relative.startsWith(BASE)) relative = relative.slice(BASE.length);
  relative = relative.replace(/\/index\.html$/, "/");
  if (!relative || relative === "/") return { lang: "zh", path: "/", search: window.location.search };
  const explicit = relative.match(/^\/(zh|en)(?=\/|$)/);
  const lang = explicit ? explicit[1] : "en";
  let path = explicit ? relative.slice(3) : relative;
  return { lang, path: path.replace(/\/$/, "") || "/", search: window.location.search };
}

function hrefFor(path, lang) {
  if(/^\/lab(?=\?|$)/.test(path))path=path.replace(/^\/lab\??/,"/meridian?view=demos&");
  const clean = path === "/" ? "" : path;
  return `${BASE}/${lang}${clean}`;
}

function useRoute() {
  const [route, setRoute] = useState(routeFromLocation);
  const transition = useRef(null);
  const navigationSequence = useRef(0);
  useEffect(() => {
    const update = () => { navigationSequence.current++; transition.current?.skipTransition(); window.dispatchEvent(new Event('axisx:navigation')); setRoute(routeFromLocation()); };
    window.addEventListener("popstate", update);
    const anchor=requestAnimationFrame(()=>{const hash=window.location.hash.slice(1);if(hash){try{document.getElementById(decodeURIComponent(hash))?.scrollIntoView({block:"start",behavior:"instant"});}catch{}}});
    return () => {cancelAnimationFrame(anchor);window.removeEventListener("popstate", update);};
  }, []);
  const navigate = (path, lang = route.lang, options = {}) => {
    const href = hrefFor(path, lang);
    if(href===window.location.pathname+window.location.search)return;
    window.dispatchEvent(new Event("axisx:navigation"));
    const sequence = ++navigationSequence.current;
    transition.current?.skipTransition();
    let committed = false;
    const update = () => {
      if (committed || sequence !== navigationSequence.current) return;
      committed = true;
      window.history.pushState({}, "", href);
      flushSync(() => setRoute(routeFromLocation()));
      if (options.anchor) document.getElementById(options.anchor)?.scrollIntoView({ block: "start", behavior: "instant" });
      else if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "instant" });
      if (options.scroll !== false) document.getElementById("main-content")?.focus({preventScroll:true});
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && options.scroll !== false && !reduced) {
      try {
        const current = document.startViewTransition(update);
        transition.current = current;
        current.finished.catch(update).finally(() => { if (transition.current === current) transition.current = null; });
      } catch { update(); }
    } else update();
  };
  return { ...route, navigate };
}

function useMotionSystem(routeKey) {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealSelector = [
      ".rp-section-heading", ".rp-notebook", ".rp-commitments article", ".ep-shell", ".eb-section-heading", ".eb-direction-grid>a",
      ".page-hero-copy", ".page-hero-image", ".section-head", ".stat", ".service-card",
      ".case-card", ".process-strip > li", ".talent-intro", ".talent-row",
      ".future-preview-copy", ".future-preview-action", ".platform-copy", ".platform-visual",
      ".evidence-card", ".module-card", ".horizon-card", ".domain-card",
      ".delivery-output-strip > article", ".case-method-grid > article", ".dual-brand",
      ".contact-aside", ".email-panel", ".detail-body > div", ".partnership-head", ".partnership-grid > article",
      ".network-proof-grid > article", ".product-system", ".pilot-grid > article", ".pilot-action",
      ".architect-context", ".architect-controls", ".architect-output", ".architect-step", ".architect-evidence-panel",
      ".lab-intro", ".lab-demo-tab", ".lab-stage", ".lab-canvas", ".lab-inspector", ".trust-card", ".trust-boundary",
      ".ax-project-experience", ".ax-showcase", ".ax-delivery-story", ".ax-company-intro", ".ax-quality-section", ".ax-package-section", ".ax-video-library", ".vx-review-desk",
      ".buyer-path", ".method-principle", ".data-object-card", ".method-cycle > article", ".flagship-step", ".flagship-panel",
    ].join(",");
    const items = [...document.querySelectorAll(revealSelector)];

    root.classList.add("motion-enhanced");
    items.forEach((item) => {
      const siblings = item.parentElement ? [...item.parentElement.children] : [];
      const order = Math.max(0, siblings.indexOf(item));
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-order", String(Math.min(order, 6)));
    });

    if (reducedMotion) {
      items.forEach((item) => item.classList.add("is-inview"));
      return () => root.classList.remove("motion-enhanced");
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => {
        item.classList.add("is-inview");

      });
      return () => root.classList.remove("motion-enhanced");
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-inview");

        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7%" });
    items.forEach((item) => observer.observe(item));

    const hero = document.querySelector(".ax-hero, .hero");
    const backdrop = document.querySelector(".page-backdrop");
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      if (window.innerWidth <= 880) return;
      const shift = Math.min(26, window.scrollY * 0.045);
      if (hero) {
        hero.style.setProperty("--hero-shift", `${shift}px`);
        hero.style.setProperty("--hero-grid-shift", `${shift * -0.36}px`);
      }
      if (backdrop) backdrop.style.setProperty("--backdrop-scroll", `${Math.min(52, window.scrollY * 0.022)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("motion-enhanced");
    };
  }, [routeKey]);
}

function Link({ to, lang, navigate, className = "", children, ariaLabel }) {
  return (
    <a
      href={hrefFor(to, lang)}
      className={className}
      aria-label={ariaLabel}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(to, lang);
      }}
    >
      {children}
    </a>
  );
}

function Mark({ light = true }) {
  return <img className="brand-mark" src={asset(light ? "/brand/mark-on-dark.png" : "/brand/mark.png")} alt="" />;
}

function Header({route}) {return <SharedHeader route={route} buyer={<BuyerButton className="header-cta">{route.lang==='zh'?'采购与样例':'Request samples'}</BuyerButton>}/>;}

function Footer({ route }) {
  const { lang, navigate } = route;
  const t = COPY[lang];
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Mark />
          <p>{lang === "zh" ? "面向模型训练与评测，提供专业任务数据、Agent 轨迹与可验证交付。" : "Expert task data, agent trajectories and verifiable delivery for model training and evaluation."}</p>
        </div>
        <nav className="sx-footer-map" aria-label={lang==='zh'?'全站目录':'Site directory'}>{[
          ['产品与项目','Products & projects',['/products','/embodied','/work','/architect','/meridian']],
          ['制造与核验','Production & review',['/delivery','/methodology','/quality','/trust']],
          ['团队与研究','People & research',['/experts','/edge','/future','/about']]
        ].map(([z,e,paths])=><div key={e}><small>{lang==='zh'?z:e}</small>{paths.map(to=><Link key={to} to={to} lang={lang} navigate={navigate}>{SITE_PAGES[to]?.[lang]||[...t.nav,...t.secondaryNav].find(x=>x[1]===to)?.[0]}</Link>)}</div>)}</nav>
        <div className="footer-contact"><a href={asset("/acquisition/")}>{lang==="zh"?"数据评估与求购":"Data assessment & sourcing (Chinese)"} ↗</a>
          <small>{lang === "zh" ? "商务合作" : "Global business"}</small>
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
          <Link to="/contact" lang={lang} navigate={navigate}>{t.contact} <Icon name="arrow"/></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {lang === "zh" ? "子午象限 · AxisX" : "AxisX"}</span>
        <span>{lang === "zh" ? "项目材料、客户信息与商务条款按项目保密义务处理。" : "Project materials and commercial terms are handled under project-specific confidentiality obligations."}</span>
      </div>
    </footer>
  );
}

function Eyebrow({index,children}) { return children ? <p className="sx-eyebrow">{index && <b>{index} / </b>}{children}</p> : null; }

function SectionHead({ index, eyebrow, title, lead, inverse = false }) {
  return (
    <div className={`section-head ${inverse ? "inverse" : ""}`}>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <div className="section-head-grid">
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
    </div>
  );
}

function EvidenceGallery({ index, eyebrow, title, lead, items }) {
  return (
    <section className="evidence-section paper-section">
      <SectionHead index={index} eyebrow={eyebrow} title={title} lead={lead} />
      <div className="evidence-grid">
        {items.map(([image, label, itemTitle, body], itemIndex) => (
          <article className={`evidence-card ${itemIndex === 0 ? "primary" : ""}`} key={itemTitle}>
            <div className="evidence-image"><ProgressiveImage src={workbenchForImage(image)} alt={itemTitle+(eyebrow==="HOW IT WORKS"?" · UI concept":" · 界面示意")}/></div>
            <div className="evidence-copy">
              <span>{String(itemIndex + 1).padStart(2, "0")} / {label}</span>
              <h3>{itemTitle}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ButtonLink({ to, lang, navigate, children, tone = "dark" }) {
  return <Link to={to} lang={lang} navigate={navigate} className={`button-link ${tone}`}>{children}<Icon name="arrow"/></Link>;
}

function LoopVideo({ src, poster, label = "", className = "", priority = false }) {
  const videoRef = useRef(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>setFailed(false),[src]);
  useVisibleFilm(videoRef,src);
  return (
    <div className={`loop-video ${className} ${failed?"has-media-error":""}`}>
      <video
        key={src} ref={videoRef}
        onError={()=>setFailed(true)}
        src={priority ? asset(src) : undefined}
        data-src={asset(src)}
        poster={poster ? asset(poster) : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        muted
        loop
        playsInline
        preload={priority ? "metadata" : "none"}
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
      />
      {failed&&poster&&<img className="ax-loop-poster" src={asset(poster)} alt={label||""}/>}
    </div>
  );
}

function Stats({ lang, dark = false }) {
  const proof = NETWORK_PROOF[lang];
  return (
    <div className={`stats-system ${dark ? "dark" : ""}`}>
      <div className={`stats-grid ${dark ? "dark" : ""}`}>
        {STATS[lang].map(([value, label], index) => (
          <div className="stat" key={label}>
            <span className="stat-index">0{index + 1}</span>
            <strong><RollingNumber value={value}/></strong>
            <p>{label}</p>
          </div>
        ))}
      </div>
      <div className="network-proof-grid">
        {proof.rules.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}
      </div>
    </div>
  );
}

function ServiceGrid({ lang, limit }) {
  const items = limit ? SERVICES[lang].slice(0, limit) : SERVICES[lang];
  return (
    <div className="service-grid">
      {items.map((service) => (
        <article className="service-card" key={service.id}>
          <div className="service-top"><span>{service.id}</span><small>{service.label}</small></div>
          <h3>{service.title}</h3>
          <p>{service.body}</p>
          <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

function ProductSystems({ lang }) {
  return (
    <div className="product-system-grid">
      {PRODUCT_SYSTEMS[lang].map((system) => (
        <article className={`product-system ${system.tone}`} key={system.id}>
          <div className="product-system-meta"><span>{system.id}</span><small>{system.label}</small></div>
          <h3>{system.title}</h3>
          <p>{system.body}</p>
          <strong>{system.output}</strong>
          <ul>{system.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

function PilotPath({ route, index = "07" }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  const steps = zh ? [
    ["适合启动", "已有明确能力缺口、样本或运行环境，需要专家作者、轨迹证据或可执行验证。"],
    ["需要提供", "目标能力、现有样本、环境或 Benchmark、验收阈值，以及安全与保密边界。"],
    ["首轮返回", "任务规格、校准样本、风险清单、质量方案和可扩大规模的交付判断。"],
  ] : [
    ["Best fit", "A defined capability gap, sample or runtime that needs expert authorship, trajectory evidence or executable verification."],
    ["What to share", "Target capability, current samples, environment or benchmark, acceptance threshold, and security boundaries."],
    ["First return", "Task specification, calibration sample, risk register, QA design and a decision on scalable delivery."],
  ];
  return (
    <section className="pilot-section paper-section">
      <SectionHead index={index} eyebrow={zh ? "试点启动" : "PILOT ENTRY"} title={zh ? "先用一个可验证的小批次确认方法" : "Prove the method with a verifiable pilot"} lead={zh ? "典型项目从能力边界、少量样本和验收方式开始。试点通过后，再扩大专家、任务与运行并发；具体周期和规模按项目确定。" : "Programs typically begin with a capability boundary, a small sample and an acceptance method. Expert, task and run concurrency expand only after the pilot proves valid; timing and volume remain scope-specific."} />
      <div className="pilot-grid">{steps.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      <div className="pilot-action"><p>{zh ? "适合私有 Benchmark、专家 Golden Set、Agent 轨迹、可复现实验与仓库级工程评测。" : "Designed for private benchmarks, expert golden sets, agent trajectories, reproducible experiments and repository-level evaluation."}</p><ButtonLink to="/architect" lang={lang} navigate={navigate}>{zh ? "生成试点蓝图" : "Build a pilot blueprint"}</ButtonLink></div>
    </section>
  );
}

function CaseCard({ item, lang, navigate, featured = false, compact = false, index = 0 }) {
  const copy = item[lang];
  const image = lang === "en" && item.imageEn ? item.imageEn : item.image;
  const video = lang === "en" && item.videoEn ? item.videoEn : item.video;
  const metrics = item.metrics?.[lang] || item.metrics;
  return (
    <Link to={`/work/${item.slug}`} lang={lang} navigate={navigate} className={`case-card ${item.tone} ${featured ? "featured" : ""} ${compact ? "compact" : ""}`}>
      <div className="case-image-wrap"><span className="case-inspect">{lang==='zh'?'打开任务档案':'OPEN CASE FILE'}<Icon name="arrow" size={16}/></span>
        <ProgressiveImage src={workbenchForCase(item.slug)} alt={lang === "zh" ? `${copy.title} · 工作台设计示意` : `${copy.title} · workbench concept`} />
        <span className="case-tag">{copy.tag}</span>
        <span className="case-sequence">CASE / {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="case-content">
        <div className="case-model">
          <span>{lang === "zh" ? "交付组织" : "DELIVERY MODEL"}</span>
          <strong>{copy.deliveryModel}</strong>
        </div>
        <h3>{copy.title}</h3>
        <p>{copy.summary}</p>
        <div className="case-evidence-list">
          {copy.proof.map((point, pointIndex) => <span key={point}><b>0{pointIndex + 1}</b>{point}</span>)}
        </div>
        <div className="case-metrics">
          {metrics.map(([value, label]) => <span key={`${value}-${label}`}><strong>{value}</strong><small>{label}</small></span>)}
        </div>
        <span className="case-arrow"><Icon name="arrow"/></span>
      </div>
    </Link>
  );
}

function ProcessStrip({ lang }) {
  return (
    <ol className="process-strip">
      {PROCESS[lang].map(([no, title, body]) => (
        <li key={no}>
          <span>{no}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}

function TalentMatrix({ lang }) {
  const zh = lang === "zh";
  const rows = zh ? [
    ["L1", "领域作者层", "金融 / 法律 / 医学 / STEM 专家", "原创出题、参考答案、证据推导与专业边界"],
    ["L2", "评测研究层", "研究生 / ML 研究人员 / 高阶评测员", "难度校准、模型试跑、轨迹审阅与失败归因"],
    ["L3", "验证工程层", "ML / 软件 / Benchmark 工程师", "MLE、MLS、ProgramBench、DeepSWE、FrontierSWE 与程序化验证"],
  ] : [
    ["L1", "Domain authors", "Finance / legal / medical / STEM specialists", "Original authoring, reference answers, evidence derivation and professional boundaries"],
    ["L2", "Evaluation research", "Graduate / ML researchers / advanced evaluators", "Difficulty calibration, model pilots, trajectory review and failure attribution"],
    ["L3", "Verification engineering", "ML / software / benchmark engineers", "MLE, MLS, ProgramBench, DeepSWE, FrontierSWE and programmatic verification"],
  ];
  return (
    <div className="talent-matrix">
      {rows.map(([level, title, people, work]) => (
        <div className="talent-row" key={level}>
          <span className="talent-level">{level}</span>
          <h3>{title}</h3>
          <p>{people}</p>
          <p>{work}</p>
        </div>
      ))}
    </div>
  );
}

function PartnershipSection({ route, index = "07" }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  const partners = zh ? [
    ["模型团队", "共同定位能力盲区，构造私有 Challenge Set 与模型反馈回路。"],
    ["研究机构", "联合设计高难度 STEM、ML Science 与可复现实验任务。"],
    ["专业行业", "将金融、法律、医学知识转化为有来源、有边界的评测资产。"],
    ["Benchmark 团队", "补充专家作者、验证工程、运行与独立裁决能力。"],
  ] : [
    ["Model teams", "Locate capability blind spots and co-build private challenge sets and feedback loops."],
    ["Research institutions", "Design hard STEM, ML science and reproducible experimental tasks together."],
    ["Expert industries", "Turn finance, legal and medical knowledge into source-grounded evaluation assets."],
    ["Benchmark teams", "Extend expert authoring, verification engineering, execution and independent adjudication."],
  ];
  return (
    <section className="partnership-section">
      <div className="partnership-head">
        <Eyebrow index={index}>{zh ? "开放合作" : "OPEN COLLABORATION"}</Eyebrow>
        <h2>{zh ? "共同定义模型接下来必须解决的问题。" : "Define what models must solve next—together."}</h2>
        <p>{zh ? "我们欢迎以真实能力缺口为起点的合作：不是采购更多数据，而是共同建立更难、更有效、能够持续演进的评测与训练资产。" : "We welcome collaborations that begin with a real capability gap—not a request for more data, but a shared effort to build harder, valid and continuously evolving evaluation and training assets."}</p>
      </div>
      <div className="partnership-grid">{partners.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      <ButtonLink to="/contact" lang={lang} navigate={navigate} tone="light">{zh ? "讨论一个能力边界" : "Discuss a capability boundary"}</ButtonLink>
    </section>
  );
}

function CTA({ route }) {
  const { lang, navigate } = route;
  const t = COPY[lang].common;
  return (
    <section className="cta-section">
      <div className="cta-cross" aria-hidden="true"><span /><span /></div>
      <Eyebrow>{lang === "zh" ? "START A CONVERSATION" : "START A CONVERSATION"}</Eyebrow>
      <div className="cta-grid">
        <h2>{t.contactTitle}</h2>
        <div>
          <p>{t.contactBody}</p>
          <div className="button-row">
            <ButtonLink to="/contact" lang={lang} navigate={navigate} tone="light">{COPY[lang].contact}</ButtonLink>
            <a className="text-link light" href={`mailto:${SITE_EMAIL}`}>{t.email} <Icon name="arrow"/></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowLabPreview({ route }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  return (
    <section className="lab-preview">
      <div className="lab-preview-copy">
        <Eyebrow index="03">{zh ? "交互工作流演示" : "INTERACTIVE WORKFLOW DEMOS"}</Eyebrow>
        <h2>{zh ? "看见任务如何进入证据与 QA。" : "See work move into evidence and QA."}</h2>
        <p>{zh ? "四套浏览器内演示分别对应金融证据、医学安全、Agent 轨迹和仓库工程，完整展示材料版本、执行路径、复核分歧与 QA 状态。" : "Four browser-side demos cover finance evidence, medical safety, agent trajectories and repository engineering—showing material versions, operating paths, reviewer disagreement and QA state."}</p>
        <ButtonLink to="/lab" lang={lang} navigate={navigate} tone="light">{zh ? "打开交互演示" : "Explore interactive demos"}</ButtonLink>
      </div>
      <div className="lab-preview-console" aria-label={zh ? "演示模块列表" : "Demo module list"}>
        <header><span className="pulse" /><b>{zh ? "工作流演示正在运行" : "WORKFLOW DEMO RUNNING"}</b><small>NO CLIENT DATA</small></header>
        {WORKFLOW_DEMOS.map((demo, index) => (
          <div className={`lab-preview-row ${demo.accent}`} key={demo.id}>
            <span>{demo.code}</span><strong>{demo[lang].short}</strong><i style={{ "--demo-progress": `${54 + index * 11}%` }} /><small>{zh ? "示例 QA" : "DEMO QA"}</small>
          </div>
        ))}
        <footer>{zh ? "虚构流程示例 · 页面刷新后重置" : "ILLUSTRATIVE WORKFLOW · RESETS ON REFRESH"}</footer>
      </div>
    </section>
  );
}

function BuyerPaths({ route }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  const paths = zh ? [
    {
      role: "模型与研究团队",
      question: "模型究竟缺失哪一项能力？",
      body: "从错误簇和现有 Benchmark 的盲区出发，建立原创 Challenge Set、可执行验证与模型回归证据。",
      signals: ["能力切片与难度分层", "专家参考与验证器", "版本间能力变化"],
      action: "查看 STEM 旗舰案例",
      to: "/work/stem-challenge-sets",
      tone: "research",
    },
    {
      role: "数据与运营团队",
      question: "复杂任务如何稳定进入生产？",
      body: "把作者资格、任务版本、运行环境、双路复核、返修和批次验收组织进同一交付链路。",
      signals: ["人员与任务资格", "过程状态与 QA", "返修、裁决与批次"],
      action: "查看交付体系",
      to: "/delivery",
      tone: "operations",
    },
    {
      role: "采购与项目负责人",
      question: "试点是否可验收、可扩大？",
      body: "先对齐能力边界、样本、验证方式与安全要求，再确定小批次试点的角色、证据和接受标准。",
      signals: ["范围与责任边界", "交付物与验收信号", "安全、保密与扩量条件"],
      action: "建立试点蓝图",
      to: "/architect",
      tone: "procurement",
    },
  ] : [
    {
      role: "MODEL & RESEARCH TEAMS",
      question: "Which capability is actually missing?",
      body: "Start from error clusters and benchmark blind spots, then build original challenge sets, executable validation and regression evidence.",
      signals: ["Capability slices and difficulty tiers", "Expert references and verifiers", "Capability change across releases"],
      action: "View the STEM flagship case",
      to: "/work/stem-challenge-sets",
      tone: "research",
    },
    {
      role: "DATA & OPERATIONS TEAMS",
      question: "How does complex work enter production?",
      body: "Connect contributor qualification, task versions, runtime, independent review, rework and batch acceptance in one delivery chain.",
      signals: ["Contributor and task qualification", "Operating state and QA", "Rework, rulings and batches"],
      action: "See the delivery system",
      to: "/delivery",
      tone: "operations",
    },
    {
      role: "PROCUREMENT & PROGRAM LEADS",
      question: "Can the pilot be accepted and scaled?",
      body: "Align the capability boundary, samples, validation method and security requirements before fixing roles, evidence and acceptance for a pilot.",
      signals: ["Scope and accountability", "Deliverables and acceptance signals", "Security, confidentiality and scale gates"],
      action: "Build a pilot blueprint",
      to: "/architect",
      tone: "procurement",
    },
  ];
  return (
    <section className="buyer-paths-section paper-section" aria-label={zh ? "按团队角色浏览" : "Explore by team role"}>
      <SectionHead index="01" eyebrow={zh ? "按角色进入" : "START BY ROLE"} title={zh ? "同一个项目，不同团队需要看见不同的证据" : "One program. Different evidence for each decision-maker."} lead={zh ? "选择与你当前决策最接近的入口。页面不会替代正式范围确认，而是帮助团队更快形成同一套问题。" : "Choose the path closest to the decision in front of you. These views do not replace formal scoping; they help teams begin with the same questions."} />
      <div className="buyer-paths-grid">
        {paths.map((path, index) => (
          <Link to={path.to} lang={lang} navigate={navigate} className={`buyer-path ${path.tone}`} key={path.role}>
            <div className="buyer-path-meta"><span>0{index + 1}</span><small>{path.role}</small></div>
            <h3>{path.question}</h3>
            <p>{path.body}</p>
            <ul>{path.signals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
            <strong>{path.action}<Icon name="arrow"/></strong>
          </Link>
        ))}
      </div>
    </section>
  );
}

function HomePage({ route }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  return <><main className="home-v18">
    <ProductHero route={route} />
    <ChapterNavigation lang={lang}/>
    <ProductIndex route={route} /><DataTopicIndex lang={lang}/>
    <SourceAtlas lang={lang} navigate={navigate}/>
    <ArchiveJourney route={route} />
    <DataCinema lang={lang}/>
    <SampleShowcase route={route} />
    <EmbodiedEntrance route={route}/><BenchmarkFrontier lang={lang}/><ResearchEntrances route={route} />
    <a className="ev-home-entry ax-container" href={assetUrl("/"+lang+"/work#evidence-studio")}><span>EVIDENCE ENGINE / {zh?"交互核验":"INTERACTIVE CHECKS"}</span><strong>{zh?"改一个输入，看看交付还能否通过核验。":"Change one input. See if the delivery still passes."}</strong><Icon name="arrow"/></a>
    <section className="ax-company-intro ax-container"><div><p className="ax-kicker">EXPERTISE, ENGINEERED INTO DATA</p><h2>{zh ? "谁来出题，谁来判定答案？" : "Who writes the task, and who checks the answer?"}</h2></div><div><p>{zh ? "领域专家定义问题与参考成果，数据工程团队整理材料、记录运行条件。独立复核时，把每项判断对应到原文、测试结果或验收规则。" : "Domain experts define the task and reference work. Data engineers organize the inputs and record execution conditions. Independent reviewers trace each judgment to a source passage, test result or acceptance rule."}</p><Link to="/about" lang={lang} navigate={navigate}>{zh ? "了解 AxisX" : "About AxisX"} <Icon name="arrow"/></Link></div></section>
    <section className="ax-home-stats ax-container"><Stats lang={lang}/></section>
    <section className="ink-section cases-section ax-home-cases"><SectionHead index="02" eyebrow={zh ? "项目方法与案例" : "PROGRAM METHODS"} title={zh ? "一个可交付的案例，长什么样？" : "What does a deliverable look like?"} lead={zh ? "从任务定义到验证证据，查看不同领域的交付方法与结构。" : "Inspect delivery structures and methods across specialist domains, from task design to verification evidence."} inverse/><div className="featured-cases">{[CASES[3],CASES[7],CASES[0]].map((item,index)=><CaseCard key={item.slug} item={item} lang={lang} navigate={navigate} index={index} compact/>)}</div><div className="section-action"><ButtonLink to="/work" lang={lang} navigate={navigate} tone="light">{zh ? "查看全部 10 个案例" : "Explore all 10 case studies"}</ButtonLink></div></section>
    <WorkflowJourney route={route} />
    <section className="paper-section process-section ax-home-process"><SectionHead index="03" eyebrow={zh ? "制造与交付" : "PRODUCTION & DELIVERY"} title={zh ? "从样例校准，到批次验收。" : "From sample calibration to batch acceptance."} lead={zh ? "能力目标、参考答案、运行条件和验收标准，在生产前一起确定。" : "Agree on capability targets, references, runtime and acceptance criteria before production."}/><ProcessStrip lang={lang}/><div className="home-method-links"><Link to="/methodology" lang={lang} navigate={navigate}>{zh?"数据制造方法":"Data methodology"} <Icon name="arrow"/></Link><Link to="/quality" lang={lang} navigate={navigate}>{zh?"质量与验证":"Quality & verification"} <Icon name="arrow"/></Link><Link to="/trust" lang={lang} navigate={navigate}>{zh?"安全与信任":"Security & trust"} <Icon name="arrow"/></Link></div></section>
    <MeridianGallery route={route} compact />
    <section className="ax-procurement ax-container"><span className="ax-kicker">LET’S DEFINE YOUR NEXT DATASET</span><h2>{zh?"你想让模型完成哪项工作？":"What should your model be able to do?"}</h2><p>{zh?"选择产品方向，告诉我们任务、规模和运行条件。一起确认样例、交付结构与验收方式。":"Choose a direction and share the tasks, scale and runtime. We will align samples, deliverables and acceptance criteria."}</p><BuyerButton>{zh?"构建数据采购需求":"Build a data request"}</BuyerButton><Link to="/architect" lang={lang} navigate={navigate} className="ax-secondary-link">{zh?"或设计定制项目":"Or scope a custom program"} <Icon name="arrow"/></Link></section>
  </main></>;
}

function PageHero({ eyebrow, title, lead, image, video, poster, tag, instrument, lang }) {
  return (
    <section className={`page-hero ${image ? "with-image" : ""} ${video ? "with-video" : ""} ${instrument ? "with-instrument" : ""}`}>
      {video && <div className="page-hero-media"><LoopVideo src={video} poster={poster} className="hero-background-video" priority /></div>}
      <div className="page-hero-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{lead}</p>
        {tag && <div className="status-tag"><span className="pulse" />{tag}</div>}
      </div>
      {instrument && <PageInstrument kind={instrument} lang={lang}/>}
      {image && <div className="page-hero-image"><img src={asset(image)} alt="" /></div>}
    </section>
  );
}

function ServicesPage({ route }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  const steps = zh ? [["目标能力", "希望训练或评测什么，以及当前任务在哪里失效。"], ["任务与材料", "领域、语言、上下文、工具或运行环境；已有样本可以帮助校准。"], ["交付与验收", "对齐任务单元、参考答案、验证方式、授权和试点范围。"]] : [["Target capability", "What to train or evaluate, and where the current task fails."], ["Tasks & materials", "Domain, language, context, tools or runtime; existing samples help calibration."], ["Delivery & acceptance", "Align task units, references, verification, access rights and pilot scope."]];
  return <main className="products-v17">
    <PageHero eyebrow={zh ? "数据与评测产品 / DATA PRODUCTS" : "DATA & EVALUATION PRODUCTS"} title={zh ? "数据、任务与验证，\n按模型目标成套交付。" : "Data, tasks and verification.\nBuilt around your model’s goal."} lead={zh ? "覆盖金融、法律、医学、地学、教育、STEM、Agent、机器学习与软件工程。先查看任务和交付组成，再以样本校准范围。" : "Across finance, legal, medical, geoscience, education, STEM, agents, ML and software engineering. Inspect the task and delivery package, then calibrate scope with samples."} video={zh ? "/meridian/backgrounds/services-zh.mp4" : "/meridian/backgrounds/services-en.mp4"} poster={zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"} />
    <ProductExplorer route={route} />
    <section className="paper-section product-scoping"><SectionHead index="02" eyebrow={zh ? "从产品到试点" : "FROM PRODUCT TO PILOT"} title={zh ? "把采购问题，变成明确的任务范围。" : "Turn an enquiry into a clear task scope."} /><div className="product-scoping-steps">{steps.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><div className="home-method-links"><Link to="/architect" lang={lang} navigate={navigate}>{zh ? "生成试点蓝图" : "Build a pilot blueprint"} <Icon name="arrow"/></Link><Link to="/delivery" lang={lang} navigate={navigate}>{zh ? "查看托管交付" : "Managed delivery"} <Icon name="arrow"/></Link><Link to="/quality" lang={lang} navigate={navigate}>{zh ? "查看验收方法" : "Acceptance methods"} <Icon name="arrow"/></Link></div></section>
    <CTA route={route} />
  </main>;
}

function MethodologyPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  const principles = zh ? [
    ["能力增量优先", "数据价值来自它能否识别、训练或验证一项具体能力，而不是来自条目数量本身。", "CAPABILITY DELTA"],
    ["任务成立优先", "任务必须清晰、可解、可区分，并对目标能力形成必要而非偶然的压力。", "TASK VALIDITY"],
    ["过程证据优先", "来源跨度、参考推导、工具轨迹、运行日志和复核理由共同支撑结论。", "OPERATING EVIDENCE"],
    ["复现能力优先", "环境、依赖、数据版本、验证器和随机性边界需要允许关键结论被独立复跑。", "REPRODUCIBILITY"],
    ["分歧可解释", "高质量系统不隐藏分歧，而是记录判断差异、责任层级与最终裁决。", "ADJUDICATION"],
  ] : [
    ["Capability delta first", "Data earns value by identifying, training or validating a specific capability—not through row count alone.", "CAPABILITY DELTA"],
    ["Task validity first", "A task must be clear, solvable and discriminative, applying necessary rather than accidental pressure to the target capability.", "TASK VALIDITY"],
    ["Operating evidence first", "Source spans, reference derivations, tool traces, runtime logs and reviewer rationale support the conclusion together.", "OPERATING EVIDENCE"],
    ["Reproducibility first", "Environment, dependencies, data versions, verifiers and randomness boundaries must allow critical results to be independently rerun.", "REPRODUCIBILITY"],
    ["Explain disagreement", "A quality system does not hide disagreement. It retains divergent judgments, responsibility and the final ruling.", "ADJUDICATION"],
  ];
  const anatomy = zh ? [
    ["任务规格", "目标能力、输入边界、允许工具、完成条件与明确的失败定义。"],
    ["参考与量规", "专家参考、关键步骤、部分得分、边界案例和不可接受行为。"],
    ["验证机制", "来源核验、符号或数值检查、隐藏测试、环境复跑或专业复核。"],
    ["运行证据", "模型版本、输入版本、行动—观察链、日志、产物和验证结果。"],
    ["判断记录", "独立评审、置信度、分歧原因、升级路径和最终裁决。"],
    ["版本状态", "草拟、校准、返修、接受、弃用，以及每次状态变化的依据。"],
  ] : [
    ["Task specification", "Target capability, input boundary, allowed tools, completion conditions and explicit failure definitions."],
    ["Reference and rubric", "Expert reference, critical steps, partial credit, edge cases and unacceptable behavior."],
    ["Verification mechanism", "Source checks, symbolic or numerical validation, hidden tests, environment reruns or specialist review."],
    ["Run evidence", "Model and input versions, action–observation chain, logs, artifacts and verifier results."],
    ["Judgment record", "Independent reviews, confidence, disagreement, escalation and final adjudication."],
    ["Version state", "Draft, calibration, rework, accepted or retired—with evidence for every transition."],
  ];
  const cycle = zh ? [
    ["01", "定义边界", "从模型错误、业务风险或现有评测盲区中确定目标能力。"],
    ["02", "构造任务", "由符合资格的作者生成任务、参考、量规和验证逻辑。"],
    ["03", "独立验证", "通过复算、复跑、盲审或隐藏测试确认任务与答案成立。"],
    ["04", "模型压力测试", "识别捷径、污染、歧义、评委偏差和环境不稳定。"],
    ["05", "形成版本", "按接受、返修或弃用状态组成可审计的发布批次。"],
    ["06", "回到模型", "用失败分布决定下一批任务、训练样本和评测版本。"],
  ] : [
    ["01", "Define the boundary", "Locate the target capability in model errors, operating risk or a gap in the current evaluation."],
    ["02", "Construct the task", "Qualified authors produce the task, reference, rubric and verification logic together."],
    ["03", "Verify independently", "Independent solves, reruns, blind review or hidden tests establish task and answer validity."],
    ["04", "Stress the model", "Expose shortcuts, contamination, ambiguity, judge bias and unstable environments."],
    ["05", "Release a version", "Accepted, rework and retired states form an auditable benchmark release."],
    ["06", "Return to the model", "Failure distributions determine the next tasks, training data and evaluation version."],
  ];
  return (
    <main className="methodology-page">
      <PageHero eyebrow={zh ? "数据方法 / DATA METHOD" : "DATA METHOD / AXISX"} title={zh ? "好数据是模型改进的最小可验证单元" : "Good data is the smallest verifiable unit of model improvement"} lead={zh ? "我们不把数据理解为待加工的内容集合，而把它理解为由任务、参考、验证、运行和裁决共同组成的能力证据。" : "We do not treat data as content awaiting processing. We treat it as capability evidence composed of a task, reference, verification, run and judgment."} video={zh ? "/meridian/backgrounds/services-zh.mp4" : "/meridian/backgrounds/services-en.mp4"} poster={zh ? "/meridian/v23/program-zh.jpg" : "/meridian/v23/program-en.jpg"} />
      <section className="method-thesis paper-section">
        <div className="method-thesis-index">01 / {zh ? "判断框架" : "OPERATING THESIS"}</div>
        <blockquote>{zh ? "规模回答能生产多少，方法回答生产的东西为什么值得进入模型。" : "Scale answers how much can be produced. Method explains why the result deserves to enter a model."}</blockquote>
        <p>{zh ? "同样一条任务，可以只是文本，也可以成为训练信号、诊断工具或版本决策依据。差异来自能力定义是否清楚，任务是否成立，证据是否闭环，以及复核能否解释分歧。" : "The same task can remain text—or become a training signal, diagnostic instrument or release decision. The difference is whether the capability is defined, the task is valid, the evidence closes and review can explain disagreement."}</p>
      </section>
      <section className="method-principles-section ink-section">
        <SectionHead index="02" eyebrow={zh ? "五项原则" : "FIVE PRINCIPLES"} title={zh ? "在扩大规模以前，先证明数据有效" : "Prove the data is valid before scaling it"} lead={zh ? "不同领域采用不同验证方式，但以下五项原则不变。" : "Verification changes by domain. These five principles do not."} inverse />
        <div className="method-principles-grid">{principles.map(([title, body, code], index) => <article className="method-principle" key={title}><span>{String(index + 1).padStart(2, "0")} / {code}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="data-object-section paper-section">
        <SectionHead index="03" eyebrow={zh ? "数据单元" : "DATA OBJECT"} title={zh ? "一条可验收数据应包含什么" : "What an acceptable data unit contains"} lead={zh ? "不是所有项目都需要完全相同的字段，但复杂任务通常需要覆盖以下六个层面。" : "Not every program uses the same schema, but complex work normally covers these six layers."} />
        <div className="data-object-grid">{anatomy.map(([title, body], index) => <article className="data-object-card" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="method-cycle-section">
        <div className="method-cycle-head"><Eyebrow index="04">{zh ? "持续评测闭环" : "CONTINUOUS EVALUATION LOOP"}</Eyebrow><h2>{zh ? "数据发布不是终点" : "A data release is not the endpoint"}</h2><p>{zh ? "真正有效的生产系统会用模型失败重新定义下一轮任务，而不是反复扩大同一种题目的数量。" : "An effective production system uses model failures to redefine the next task release instead of repeatedly scaling one task pattern."}</p></div>
        <div className="method-cycle">{cycle.map(([no, title, body]) => <article key={no}><span>{no}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="method-boundary paper-section"><span>05 / {zh ? "项目边界" : "PROGRAM BOUNDARY"}</span><p>{zh ? "具体任务需要根据样本、模型阶段、运行环境、数据权利与安全要求重新校准。公开页面说明的是方法，不替代项目级验收标准，也不暗示未经确认的客户关系或认证。" : "Every task is recalibrated to samples, model stage, runtime, data rights and security requirements. This public method does not replace project-specific acceptance criteria or imply unconfirmed client relationships or certifications."}</p></section>
      <CTA route={route} />
    </main>
  );
}

function DeliveryPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  return (
    <main>
      <PageHero instrument="delivery" lang={lang} eyebrow={zh ? "托管交付 / DELIVERY" : "MANAGED DELIVERY"} title={zh ? "交付任务、环境、证据与裁决" : "Deliver tasks, environments, evidence and adjudication"} lead={zh ? "复杂评测不应只交付一份结果表。我们把专家资格、原创性、参考解、运行环境、轨迹、验证器、复核与版本记录一并纳入验收。" : "Complex evaluation programs should deliver more than an output table. Expert qualification, originality, references, runtime environments, trajectories, verifiers, review and version records all enter acceptance."} video={zh ? "/meridian/backgrounds/home-zh.mp4" : "/meridian/backgrounds/home-en.mp4"} poster={zh ? "/meridian/v23/finance-zh.jpg" : "/meridian/v23/finance-en.jpg"} />
      <ArchiveJourney route={route} />
      <section className="paper-section page-section">
        <SectionHead index="01" eyebrow={zh ? "工作方式" : "OPERATING MODEL"} title={zh ? "先验证任务与环境，再扩大并行运行" : "Validate the task and environment before scaling runs"} lead={zh ? "先确认任务可解、评分可区分、环境可复现和专家适配，再按批次扩展并发。" : "Solvability, score discrimination, environment reproducibility and expert fit are established before run concurrency expands."} />
        <ProcessStrip lang={lang} />
      </section>
      <section className="delivery-visual-section">
        <div className="delivery-photo"><LoopVideo src={zh ? "/meridian/clips/reel-zh.mp4" : "/meridian/clips/reel-en.mp4"} poster={zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"} label={zh ? "多任务评测运营场景" : "Multi-workflow evaluation operations"} /><span>{zh ? "多任务评测运营场景" : "MULTI-WORKFLOW EVALUATION OPERATIONS"}</span></div>
        <div className="delivery-principles">
          <Eyebrow index="02">DELIVERY CONTROL</Eyebrow>
          {(zh ? [
            ["统一接口", "项目问题由交付负责人汇总，避免贡献者无序直连客户。"],
            ["版本管理", "规则、样本和反馈使用明确版本，防止不同批次口径漂移。"],
            ["分层产能", "生产、领域复核与 QA 使用不同资格标准，按难度配置。"],
            ["异常闭环", "效率、质量、规则或系统问题有明确的升级与返修路径。"],
          ] : [
            ["One interface", "A delivery lead consolidates questions instead of exposing clients to unmanaged contributor traffic."],
            ["Version control", "Rules, samples and feedback use explicit versions to prevent batch-to-batch drift."],
            ["Tiered capacity", "Production, domain review and QA use distinct qualification standards."],
            ["Exception closure", "Quality, throughput, rule and system issues follow defined escalation and rework paths."],
          ]).map(([title, body], i) => <div className="principle" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></div>)}
        </div>
      </section>
      <section className="paper-section page-section">
        <SectionHead index="03" eyebrow={zh ? "人才分层" : "TALENT LAYERS"} title={zh ? "任务难度决定人才与 QA 配置" : "Task difficulty determines talent and QA"} />
        <TalentMatrix lang={lang} />
        <div className="delivery-output-strip">
          {(zh ? [
            ["SOP 版本", "明确本批次执行规则与边界案例"],
            ["生产记录", "保留任务、人员、时间与状态信息"],
            ["QA 证据", "抽检、问题归因与返修结果可追踪"],
            ["验收批次", "按约定结构提交达标结果与复盘"],
          ] : [
            ["SOP version", "Rules and edge cases fixed for the active batch"],
            ["Production record", "Task, owner, timing and state retained"],
            ["QA evidence", "Sampling, issue attribution and rework traceable"],
            ["Accepted batch", "Qualified output and review delivered in the agreed structure"],
          ]).map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>
      <DeliveryPackagePreview route={route} /><CTA route={route} />
    </main>
  );
}

function WorkPage({ route }) {
  const { lang, navigate } = route;
  const zh = lang === "zh";
  const [group,setGroup]=useState(-1);
  const visible=group<0?CASES:CASES.filter(item=>caseGroups[group].slugs.includes(item.slug));
  return (
    <main>
      <PageHero instrument="work" lang={lang} eyebrow={zh ? "代表案例 / WORK" : "REPRESENTATIVE WORK"} title={zh ? "从高难度问题到可复核的模型证据" : "From hard questions to reviewable model evidence"} lead={zh ? "以下案例覆盖 STEM、金融、法律、医学、Agent、机器学习、软件工程、地学与教育。从任务目标、执行过程到参考产物与验收方法，查看完整交付结构。" : "Cases span STEM, finance, legal, medical, agents, machine learning, software engineering, geoscience and education. Explore task goals, working methods, reference artifacts and acceptance evidence across specialist domains."} video={zh ? "/meridian/backgrounds/work-zh.mp4" : "/meridian/backgrounds/work-en.mp4"} poster={zh ? "/meridian/v23/swe-zh.jpg" : "/meridian/v23/swe-en.jpg"} />
      <EvidenceStudio lang={lang}/>
      <BlindReview lang={lang}/>
      <section className="paper-section work-grid-section" id="case-library"><header className="case-library-heading"><span>CASE FILES / 01—10</span><h2>{zh?"看任务，也看交付依据。":"The task. And the evidence behind it."}</h2><a href="#evidence-studio">{zh?"体验交互核验":"Try interactive checks"} ↗</a></header><p className="ax-work-grid-caption">{zh ? "工作台为对应领域的界面设计示意；进入案例可查看交付方法与原有流程视频。" : "Workbench visuals are domain-specific UI concepts. Open each case for delivery methods and original workflow films."}</p>
        <div className="sx-case-filters"><div className="sx-chips"><button aria-pressed={group===-1} onClick={()=>setGroup(-1)}>{zh?'全部案例':'All cases'}</button>{caseGroups.map((g,i)=><button key={g.en} aria-pressed={group===i} onClick={()=>setGroup(i)}>{g[lang]}</button>)}</div><small role="status">{visible.length} / {CASES.length}</small></div>
        <div className="work-grid">
          {visible.map((item, i) => <CaseCard key={item.slug} item={item} lang={lang} navigate={navigate} featured={i === 3 || i === 7} index={CASES.indexOf(item)} />)}
        </div>
        <p className="legal-note">{zh ? "案例采用代表性脱敏交付结构：客户身份、输入内容及部分规模指标已移除或区间化，仅用于说明项目方法与既有交付经验，不构成对未来结果的承诺。" : "Cases use representative sanitized delivery structures. Client identities, source content and selected volumes have been removed or banded to explain operating methods and prior delivery experience; results are not guarantees of future performance."}</p>
      </section>
      <CTA route={route} />
    </main>
  );
}

function FlagshipCaseFile({ data, lang }) {
  if (!data) return null;
  const zh = lang === "zh";
  return (
    <section className="flagship-case-file">
      <div className="flagship-head">
        <span>03 / {data.label}</span>
        <h2>{zh ? "把一个项目拆到可以被技术团队质询" : "A case file a technical team can interrogate"}</h2>
        <p>{data.thesis}</p>
      </div>
      <div className="flagship-workflow">
        {data.workflow.map(([title, body], index) => <article className="flagship-step" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <div className="flagship-panels">
        <article className="flagship-panel reject">
          <span>04 / {zh ? "返修或剔除条件" : "REWORK OR REJECTION GATES"}</span>
          <h3>{zh ? "哪些问题不会进入最终批次" : "What does not enter the accepted batch"}</h3>
          <ul>{data.failureGates.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="flagship-panel handoff">
          <span>05 / {zh ? "交付组成" : "HANDOFF PACKAGE"}</span>
          <h3>{zh ? "最终交付不只有一列答案" : "The handoff is more than an answer column"}</h3>
          <ul>{data.handoff.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </div>
      <div className="flagship-use"><span>06 / {zh ? "进入模型工作流" : "MODEL-WORKFLOW USE"}</span><p>{data.use}</p></div>
    </section>
  );
}

function WorkDetailPage({ route, slug }) {
  const { lang, navigate } = route;
  const item = CASES.find((entry) => entry.slug === slug);
  if (!item) return <NotFound route={route} />;
  const t = item[lang];
  const zh = lang === "zh";
  const image = lang === "en" && item.imageEn ? item.imageEn : item.image;
  const video = lang === "en" && item.videoEn ? item.videoEn : item.video;
  const metrics = item.metrics?.[lang] || item.metrics;
  const product = DATA_PRODUCTS.find(entry => entry.caseSlug === slug);
  const profile = t.profile.map((entry) => entry[1]);
  const artifactTitles = {
    'financial-reasoning':['结论与引用对照表','Findings and source references'],
    'legal-long-context':['条款修订与冲突记录','Clause revisions and conflicts'],
    'medical-evidence':['证据提取与复核记录','Evidence extraction and review'],
    'stem-challenge-sets':['解题过程与核验条件','Solution steps and verification criteria'],
    'agent-trajectory':['工具调用与结果轨迹','Tool calls and execution trace'],
    'mle-mls-benchmark':['实验配置与复跑记录','Experiment settings and rerun record'],
    'programbench-reconstruction':['程序行为与测试记录','Program behavior and test results'],
    'frontier-swe':['代码变更与回归结果','Code changes and regression results'],
    'geoscience-synthesis':['区间解释与证据对照','Interval interpretation and evidence'],
    'education-assessment':['评分量规与复核记录','Scoring rubric and review record']
  };
  const procurementBrief = zh ? [
    ["能力缺口", t.summary],
    ["评测对象", profile[0]],
    ["任务设计", profile[1]],
    ["代表规模", profile[2]],
    ["QA 协议", `${t.deliveryModel}；${t.proof[2]}`],
    ["证据包", `${t.proof[0]}；${t.proof[1]}；${profile[3]}`],
    ["公开边界", "客户身份、原始材料及部分规模已移除或区间化；本页用于说明交付方法，不构成未来结果承诺。"],
  ] : [
    ["Capability gap", t.summary],
    ["Evaluation object", profile[0]],
    ["Task design", profile[1]],
    ["Operating scale", profile[2]],
    ["QA protocol", `${t.deliveryModel}; ${t.proof[2]}`],
    ["Evidence package", `${t.proof[0]}; ${t.proof[1]}; ${profile[3]}`],
    ["Disclosure", "Client identity, original material and selected volumes are removed or banded. This brief explains delivery method and does not guarantee future results."],
  ];
  return (
    <main>
      <section className={`case-detail-hero ${item.tone}`}>
        <div className="case-detail-copy">
          <Link to="/work" lang={lang} navigate={navigate} className="back-link">← {zh ? "返回案例" : "Back to work"}</Link>
          <Eyebrow>{t.tag}</Eyebrow>
          <h1>{t.title}</h1>
          <p>{t.summary}</p>
          <CaseExcerpt key={slug} lang={lang} title={artifactTitles[slug][zh?0:1]} record={t}/>
          <div className="detail-metrics">{metrics.map(([value, label]) => <span key={label}><strong>{value}</strong><small>{label}</small></span>)}</div>
          {slug === "stem-challenge-sets" && <p className="case-metric-context">{zh ? "指标口径：本页未公开模型版本、推理预算和样本切片。通过率区间用于说明原有案例的任务难度，不能据此进行跨模型排名。" : "Metric context: model versions, inference budgets and task slices are not public here. This range describes task difficulty in the existing case; it is not a cross-model ranking."}</p>}
        </div>
        <div className="case-detail-image"><CaseWorkspace key={slug+lang} item={item} lang={lang}/></div>
      </section>
      <section className="paper-section detail-body">
        <div>
          <Eyebrow index="01">{zh ? "项目方法" : "DELIVERY METHOD"}</Eyebrow>
          <h2>{zh ? "任务理解先于规模扩张" : "Task understanding before scale"}</h2>
        </div>
        <div className="detail-narrative">
          <p>{t.body}</p>
          <div className="proof-list">{t.proof.map((point, i) => <div key={point}><span>0{i + 1}</span><p>{point}</p></div>)}</div>
          <div className="case-procurement-head"><span>02 / {zh ? "采购评估结构" : "PROCUREMENT REVIEW STRUCTURE"}</span><p>{zh ? "同一套结构用于对齐算法、数据、采购和安全团队的评估问题。" : "One structure aligns the questions asked by model, data, procurement and security teams."}</p></div>
          <div className="case-procurement-grid">
            {procurementBrief.map(([label, body], index) => <article className={index === 6 ? "disclosure" : ""} key={label}><span>{String(index + 1).padStart(2, "0")} / {label}</span><p>{body}</p></article>)}
          </div>
        </div>
      </section>
      {t.flagship && <section className="flagship-case-wrap paper-section"><FlagshipCaseFile data={t.flagship} lang={lang} /></section>}
      {product && <section className="case-enquiry-strip paper-section"><div><span className="eyebrow">{zh ? "下一步" : "NEXT STEP"}</span><h2>{zh ? "核对样例，再确定任务范围。" : "Review samples. Then define the task."}</h2><p>{zh ? "将这个方向带入沟通，确认交付结构、验证方式与可提供的样例范围。" : "Carry this direction into your enquiry to confirm delivery, verification and sample scope."}</p></div><div><ButtonLink to={productRequestPath(product.id)} lang={lang} navigate={navigate}>{zh ? "获取此方向样例" : "Request samples"}</ButtonLink><Link to={`/services?product=${product.id}`} lang={lang} navigate={navigate} className="text-link">{zh ? "查看交付规格" : "Inspect deliverables"} <Icon name="arrow"/></Link></div></section>}
      <CTA route={route} />
    </main>
  );
}

function MeridianPage({ route }) {
 const {lang}=route,zh=lang==='zh',params=new URLSearchParams(route.search||''),requested=params.get('view'),view=['overview','demos','films','screens'].includes(requested)?requested:'overview';
 const tabs=[['overview',zh?'平台概览':'Platform'],['demos',zh?'交互 Demo':'Interactive demos'],['films',zh?'流程视频':'Workflow films'],['screens',zh?'工作台界面':'Workspace gallery']];
 const select=id=>route.navigate('/meridian?view='+id,lang,{scroll:false});
 return <main className="ax-meridian-hub"><PageHero eyebrow={zh?'子午台数据工作台 / MERIDIAN':'MERIDIAN DATA WORKSPACE'} title={zh?'让任务、证据与专家判断，\n在同一工作台协同。':'Tasks, evidence and expert judgment.\nOne connected workspace.'} lead={zh?'从材料审阅到独立复核，查看子午台如何组织专业数据生产。体验交互 Demo、观看流程导览，或浏览不同领域的工作台。':'Explore how Meridian organizes specialist data production, from source review to independent checks. Try an interactive demo, watch a workflow or explore the workspaces.'} video={zh?'/meridian/backgrounds/meridian-zh.mp4':'/meridian/backgrounds/meridian-en.mp4'} poster={zh?'/meridian/v23/trajectory-zh.jpg':'/meridian/v23/trajectory-en.jpg'}/><ArchiveJourney route={route}/><nav className="ax-hub-tabs ax-container" role="tablist" aria-label={zh?'子午台展示':'Explore Meridian'}>{tabs.map(([id,label],i)=><button key={id} id={'hub-'+id} role="tab" aria-selected={view===id} tabIndex={view===id?0:-1} aria-controls="meridian-hub-panel" onClick={()=>select(id)} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowRight'?1:-1)+4)%4;select(tabs[next][0]);document.getElementById('hub-'+tabs[next][0])?.focus();}}>{label}</button>)}</nav><div id="meridian-hub-panel" role="tabpanel" aria-labelledby={'hub-'+view} tabIndex="0" key={view}>{view==='overview'?<><section className="meridian-feature"><div className="meridian-reel"><ReliableVideo src={zh?'/meridian/clips/reel-zh.mp4':'/meridian/clips/reel-en.mp4'} poster={zh?'/meridian/v23/stem-zh.jpg':'/meridian/v23/stem-en.jpg'} lang={lang} label={zh?'子午台工作流概览':'Meridian workflow overview'}/></div><div className="meridian-copy"><h2>{zh?'把专业工作，留在可复核的记录里。':'Keep specialist work in a reviewable record.'}</h2><p>{zh?'任务版本、来源材料、参考产物和复核意见彼此关联，让每次交付都能回到具体依据。':'Task versions, source material, reference artifacts and review decisions remain connected, so each delivery can be traced to its evidence.'}</p><button className="ax-primary" onClick={()=>select('demos')}>{zh?'体验交互 Demo':'Try the interactive demos'}<Icon name="arrow"/></button></div></section><SampleShowcase route={route}/></>:view==='demos'?<WorkflowLabPage route={route} embedded/>:view==='films'?<VideoLibrary route={route}/>:<MeridianGallery route={route}/>}</div><CTA route={route}/></main>;
}

function QualityPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  const stages = zh ? [
    ["01", "输入质量", "指令、环境与任务是否可理解、可执行、可评测。"],
    ["02", "过程与轨迹", "规划、工具使用、迭代和自检是否合理。"],
    ["03", "输出质量", "结果是否完整、准确、专业且可直接使用。"],
    ["04", "评测可靠性", "原始评分、失败归因与评委行为是否可信。"],
  ] : [
    ["01", "Input quality", "Whether instructions, environment and task are understandable, executable and evaluable."],
    ["02", "Process & trajectory", "Whether planning, tool use, iteration and self-check are reasonable."],
    ["03", "Output quality", "Whether the result is complete, accurate, professional and usable."],
    ["04", "Evaluation reliability", "Whether original scoring, failure attribution and judge behavior can be trusted."],
  ];
  const evidence = zh ? [
    ["/meridian/v23/stem-zh.jpg", "推导证据", "高难度题不是写出来就有效", "独立复算、答案唯一性、参考推导、验证器与模型难度校准共同证明题目成立。"],
    ["/meridian/v23/trajectory-zh.jpg", "过程证据", "结果正确不代表过程可靠", "关键决策、工具调用、观察、回退与修正进入逐节点审阅。"],
    ["/meridian/v23/swe-zh.jpg", "运行证据", "工程结论必须通过环境验证", "补丁、测试、日志、验证器与复跑结果共同支撑裁决。"],
  ] : [
    ["/meridian/v23/stem-en.jpg", "DERIVATION EVIDENCE", "A difficult prompt is not automatically a valid task", "Independent solves, answer uniqueness, reference derivations, verifiers and model calibration establish task validity."],
    ["/meridian/v23/trajectory-en.jpg", "PROCESS EVIDENCE", "A correct outcome does not prove a reliable process", "Critical decisions, tool calls, observations, recovery and corrections enter node-level review."],
    ["/meridian/v23/swe-en.jpg", "RUNTIME EVIDENCE", "Engineering conclusions must survive environment verification", "Patches, tests, logs, verifiers and reruns support the ruling together."],
  ];
  return (
    <main>
      <PageHero eyebrow={zh ? "质量与治理 / QUALITY" : "QUALITY & GOVERNANCE"} title={zh ? "质量不是最后一道检查 而是整条生产链" : "Quality lives across the production chain"} lead={zh ? "资格筛选、校准、版本、抽检、交叉复核、返修与裁决共同决定交付结果。" : "Qualification, calibration, versioning, sampling, cross-review, rework and adjudication jointly determine the result."} video={zh ? "/meridian/backgrounds/work-zh.mp4" : "/meridian/backgrounds/work-en.mp4"} poster={zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"} />
      <CatalogQuality route={route} />
      <section className="paper-section page-section">
        <SectionHead index="01" eyebrow={zh ? "六项控制" : "SIX CONTROLS"} title={zh ? "为降低交付波动而设计" : "Designed to reduce delivery variance"} />
        <div className="quality-grid">{QUALITY[lang].map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="ink-section evaluation-section">
        <SectionHead index="02" eyebrow={zh ? "高阶评测" : "ADVANCED EVALUATION"} title={zh ? "复杂 AI 工作的四阶段审阅" : "Four-stage review of complex AI work"} lead={zh ? "不只判断答案对错，也判断任务、过程与原始评测是否可靠。" : "Review not only the answer, but the task, process and reliability of the original evaluation."} inverse />
        <div className="stage-grid">{stages.map(([no, title, body]) => <article key={no}><span>{no}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <div className="qa-model">{zh ? "独立审阅 A + 独立审阅 B → 质检裁决 C → 人类确认" : "Independent review A + independent review B → QA adjudication C → human confirmation"}</div>
      </section>
      <EvidenceGallery index="03" eyebrow={zh ? "质量证据" : "QUALITY EVIDENCE"} title={zh ? "把判断留在可审阅的记录里" : "Keep judgment in a reviewable record"} lead={zh ? "质量系统需要让规则、操作、理由和裁决彼此关联，而不是只留下一个最终分数。" : "A quality system connects rules, actions, rationales and adjudication instead of leaving only a final score."} items={evidence} />
      <section className="paper-section note-section"><p>{zh ? "在项目启动前明确安全、保密、访问与留存要求，并落实到生产流程与权限管理。" : "Security, confidentiality, access and retention requirements are agreed before production and implemented as project controls."}</p></section>
      <CTA route={route} />
    </main>
  );
}

function FuturePage({ route }) { return <FutureVisionPage route={route}/>; }

function AboutPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  const evidence = zh ? [
    ["/meridian/v23/education-zh.jpg", "人才网络", "院校关系只是人才触达的起点", "真正进入项目仍需通过任务相关的资格筛选、试标与版本化培训。"],
    ["/meridian/v23/geology-zh.jpg", "校准机制", "专业判断需要形成共同口径", "领域人员、运营与 QA 通过样本、量规和边界案例建立可执行标准。"],
    ["/meridian/v23/trajectory-zh.jpg", "托管运营", "多种任务在同一交付纪律下运行", "项目负责人统一管理分配、答疑、质检、返修与批次验收。"],
  ] : [
    ["/meridian/v23/education-en.jpg", "TALENT NETWORK", "Institutional reach is a starting point", "Project entry still depends on task-specific qualification, trial work and versioned training."],
    ["/meridian/v23/geology-en.jpg", "CALIBRATION", "Professional judgment needs a shared standard", "Domain contributors, operations and QA align through samples, rubrics and edge cases."],
    ["/meridian/v23/trajectory-en.jpg", "MANAGED OPERATIONS", "Different workflows run under one delivery discipline", "A delivery lead manages assignment, clarification, QA, rework and batch acceptance."],
  ];
  return (
    <main>
      <PageHero eyebrow={zh ? "公司 / COMPANY" : "COMPANY"} title={zh ? "把专业知识，转化为模型能力。" : "Turn specialist knowledge into model capability."} lead={zh ? "AxisX 子午象限为模型团队提供专业任务数据、Agent 轨迹与可执行评测。围绕软件工程、知识工作、科学推理和行业定制，连接领域专家与验证工程，交付任务、参考产物及可核验依据。" : "AxisX provides specialist task data, agent trajectories and executable evaluation for model teams. Across software, knowledge work, scientific reasoning and custom programs, domain expertise meets verification engineering."} video={zh ? "/meridian/backgrounds/services-zh.mp4" : "/meridian/backgrounds/services-en.mp4"} poster={zh ? "/meridian/v23/finance-zh.jpg" : "/meridian/v23/finance-en.jpg"} />
      <section className="paper-section page-section"><Stats lang={lang} /></section>
      <EmbodiedEntrance route={route}/><ResearchEntrances route={route} />
      <section className="dual-brand-section">
        <div className="dual-brand dark"><span>AXISX</span><h2>{zh ? "数据产品与任务工程" : "Data products & task engineering"}</h2><p>{zh ? "从能力定义、任务与环境构建，到参考产物、验证器和批次证据，形成可评估、可验收的数据交付。" : "Define capabilities, construct tasks and environments, and deliver reference artifacts, verifiers and batch evidence."}</p></div>
        <div className="dual-brand light"><span>{zh ? "子午象限" : "AXISX CHINA"}</span><h2>{zh ? "专家网络与交付体系" : "Expert network & delivery system"}</h2><p>{zh ? "连接高校、研究机构与产业专家，通过任务测试、样例校准、独立复核和版本管理组织生产。" : "Connect universities, research institutions and industry experts through task qualification, sample calibration, independent review and versioned production."}</p></div>
      </section>
      <section className="paper-section domain-section">
        <SectionHead index="02" eyebrow={zh ? "领域覆盖" : "DOMAIN COVERAGE"} title={zh ? "专业知识必须进入生产与质检" : "Domain knowledge must enter production and QA"} lead={zh ? "领域匹配不以简历关键词结束，而以真实任务资格筛选确认。" : "Domain fit does not end with résumé keywords; it is validated on real project tasks."} />
        <div className="domain-grid">{DOMAINS[lang].map((domain, i) => <div key={domain}><span>{String(i + 1).padStart(2,"0")}</span><p>{domain}</p></div>)}</div>
      </section>
      <EvidenceGallery index="03" eyebrow={zh ? "组织方式" : "HOW IT WORKS"} title={zh ? "从人才关系到可交付的生产系统" : "From talent relationships to a delivery system"} lead={zh ? "国际化交付的关键不是人数，而是能否把人员、规则、工具和责任边界组织清楚。" : "International delivery depends less on headcount than on organizing people, rules, tools and accountability clearly."} items={evidence} />
      <CTA route={route} />
    </main>
  );
}

function ArchitectPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  const options = ARCHITECT_OPTIONS[lang];
  const defaultInput = { domain: "stem", program: "challenge", phase: "diagnose", scale: "pilot", boundary: "" };
  const [input, setInput] = useState(defaultInput);
  const [lastInput, setLastInput] = useState(defaultInput);
  const [blueprint, setBlueprint] = useState(() => buildBlueprint(lang, defaultInput));
  const [engine, setEngine] = useState(ARCHITECT_API_URL ? "ready" : "local");
  const [generating, setGenerating] = useState(false);
  const dirty = JSON.stringify(input) !== JSON.stringify(lastInput);
  const selectedDomain = options.domains.find(([value]) => value === input.domain);
  const selectedProgram = options.programs.find(([value]) => value === input.program);
  const localOnly = !ARCHITECT_API_URL;

  useEffect(() => {
    const next = { ...defaultInput };
    setInput(next);
    setLastInput(next);
    setBlueprint(buildBlueprint(lang, next));
    setEngine(ARCHITECT_API_URL ? "ready" : "local");
  }, [lang]);

  const update = (field, value) => {
    setInput((current) => ({ ...current, [field]: value }));
  };

  const handleGenerate = async (event) => {
    event.preventDefault();
    setGenerating(true);
    const localBlueprint = buildBlueprint(lang, input);
    if (!ARCHITECT_API_URL) {
      setBlueprint(localBlueprint);
      setLastInput({ ...input });
      setEngine("local");
      setGenerating(false);
      return;
    }
    try {
      const response = await fetch(ARCHITECT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, ...input }),
      });
      if (!response.ok) throw new Error("Architect API unavailable");
      const data = await response.json();
      const modelBlueprint = data.blueprint || data;
      if (!modelBlueprint?.title || !Array.isArray(modelBlueprint?.workflow) || !Array.isArray(modelBlueprint?.acceptance)) throw new Error("Invalid blueprint response");
      const modelDisclaimer = zh
        ? "本蓝图由已配置的无状态模型接口生成，只用于初步讨论。任务量、周期、人员配置、合规要求和验收阈值需在查看实际样本后确认；输入处理与留存遵循该接口的部署策略。"
        : "This blueprint is generated by the configured stateless model endpoint for initial discussion only. Volume, timing, staffing, controls and acceptance thresholds require confirmation against real samples; input processing and retention follow that endpoint's deployment policy.";
      setBlueprint({ ...localBlueprint, ...modelBlueprint, id: modelBlueprint.id || localBlueprint.id, disclaimer: modelBlueprint.disclaimer || modelDisclaimer });
      setEngine("model");
    } catch {
      setBlueprint(localBlueprint);
      setEngine("fallback");
    } finally {
      setLastInput({ ...input });
      setGenerating(false);
    }
  };

  const mailBody = [
    zh ? "您好，我通过 AxisX Project Architect 生成了一份初步项目蓝图。" : "Hello, I generated an initial brief with AxisX Project Architect.",
    "",
    `${blueprint.id} · ${blueprint.title}`,
    `${zh ? "能力边界" : "Capability boundary"}: ${blueprint.summary}`,
    `${zh ? "推荐系统" : "Recommended system"}: ${blueprint.system}`,
    `${zh ? "建议试点" : "Suggested pilot"}: ${blueprint.pilot.volume}`,
    "",
    zh ? "希望进一步讨论任务样本、验收方式与合作边界。" : "I would like to discuss task samples, acceptance design and collaboration boundaries.",
  ].join("\n");
  const emailHref = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(`[AxisX Architect] ${blueprint.title}`)}&body=${encodeURIComponent(mailBody)}`;
  const engineLabel = engine === "model"
    ? (zh ? "无状态模型模式" : "STATELESS MODEL MODE")
    : engine === "fallback"
      ? (zh ? "本地回退模式" : "LOCAL FALLBACK MODE")
      : (zh ? "本地规划模式" : "LOCAL PLANNING MODE");

  return (
    <main className="architect-page">
      <section className="architect-intro">
        <div>
          <Eyebrow>AXISX / PROJECT ARCHITECT</Eyebrow>
          <h1>{zh ? "把模糊需求变成可验证的项目蓝图" : "Turn an ambiguous need into a verifiable project blueprint"}</h1>
        </div>
        <div className="architect-context">
          <span><i />{engineLabel}</span>
          <p>{localOnly
            ? (zh ? "当前版本在浏览器内运行，不上传、不保存输入，也不需要账户或数据库。它根据 AxisX 的任务设计与质量方法生成初步方案，供双方校准，不替代正式项目评估。" : "This version runs in the browser with no account, upload or database. It applies AxisX task-design and quality methods to produce an initial plan for calibration—not a substitute for formal scoping.")
            : (zh ? "当前版本通过无状态模型接口生成方案，不使用网站数据库。输入会发送至已配置的模型服务，具体处理与留存规则以该接口的部署策略为准。" : "This version generates plans through a stateless model endpoint without a site database. Input is sent to the configured model service and remains subject to that endpoint's processing and retention policy.")}</p>
        </div>
      </section>

      <section className="architect-workspace">
        <form className="architect-controls" onSubmit={handleGenerate}>
          <div className="architect-control-head">
            <span>01 / {zh ? "项目输入" : "PROJECT INPUT"}</span>
            <strong>{dirty ? (zh ? "有未生成的修改" : "CHANGES NOT GENERATED") : (zh ? "蓝图已同步" : "BLUEPRINT IN SYNC")}</strong>
          </div>

          <fieldset className="architect-domain-field">
            <legend>{zh ? "选择任务领域" : "Choose a task domain"}</legend>
            <div className="architect-domain-grid">
              {options.domains.map(([value, label]) => (
                <label key={value} className={input.domain === value ? "selected" : ""}>
                  <input type="radio" name="architect-domain" value={value} checked={input.domain === value} onChange={() => update("domain", value)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <p>{selectedDomain?.[2]}</p>
          </fieldset>

          <label className="architect-select-field">
            <span>{zh ? "项目类型" : "PROGRAM TYPE"}</span>
            <select value={input.program} onChange={(event) => update("program", event.target.value)}>
              {options.programs.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select>
            <small>{selectedProgram?.[2]}</small>
          </label>

          <div className="architect-select-row">
            <label className="architect-select-field">
              <span>{zh ? "模型阶段" : "MODEL PHASE"}</span>
              <select value={input.phase} onChange={(event) => update("phase", event.target.value)}>
                {options.phases.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </label>
            <label className="architect-select-field">
              <span>{zh ? "合作尺度" : "ENGAGEMENT SCALE"}</span>
              <select value={input.scale} onChange={(event) => update("scale", event.target.value)}>
                {options.scales.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </label>
          </div>

          <label className="architect-text-field">
            <span>{zh ? "希望验证的能力边界（可选）" : "CAPABILITY BOUNDARY TO TEST (OPTIONAL)"}</span>
            <textarea maxLength="600" rows="5" value={input.boundary} onChange={(event) => update("boundary", event.target.value)} placeholder={zh ? "例如：模型能够完成任务，但在长程工具调用中经常无法从错误状态恢复……" : "Example: The model completes the task, but often fails to recover from an incorrect state during long-horizon tool use…"} />
            <small>{input.boundary.length} / 600 · {zh ? "仅保存在当前页面内存" : "HELD ONLY IN THIS PAGE SESSION"}</small>
          </label>

          <button className="architect-generate" type="submit" disabled={generating}>
            <span>{generating ? (zh ? "正在构造蓝图" : "CONSTRUCTING BLUEPRINT") : (dirty ? (zh ? "更新项目蓝图" : "UPDATE BLUEPRINT") : (zh ? "重新生成蓝图" : "REGENERATE BLUEPRINT"))}</span>
            <Icon name="arrow"/>
          </button>
          <p className="architect-privacy"><i />{localOnly
            ? (zh ? "无登录 · 无数据库 · 无文件上传 · 刷新后输入清除" : "NO LOGIN · NO DATABASE · NO FILE UPLOAD · INPUT CLEARS ON REFRESH")
            : (zh ? "无登录 · 无网站数据库 · 无文件上传 · 使用已配置模型接口" : "NO LOGIN · NO SITE DATABASE · NO FILE UPLOAD · CONFIGURED MODEL ENDPOINT")}</p>
        </form>

        <section className="architect-output" aria-live="polite" aria-busy={generating}>
          <header className="architect-output-head">
            <div><span>02 / {zh ? "建议蓝图" : "PROPOSED BLUEPRINT"}</span><strong>{blueprint.id}</strong></div>
            <span className={`architect-engine ${engine}`}><i />{engineLabel}</span>
          </header>

          <div className="architect-output-title">
            <span>{blueprint.system}</span>
            <h2>{blueprint.title}</h2>
            <p>{blueprint.summary}</p>
          </div>

          <div className="architect-overview">
            <article><span>{zh ? "项目意图" : "PROGRAM INTENT"}</span><p>{blueprint.intent}</p></article>
            <article><span>{zh ? "任务单元" : "TASK UNIT"}</span><p>{blueprint.taskUnit}</p></article>
            <article><span>{zh ? "阶段策略" : "PHASE STRATEGY"}</span><p>{blueprint.phase}</p></article>
          </div>

          <div className="architect-workflow">
            <span className="architect-block-label">03 / {zh ? "执行路径" : "OPERATING PATH"}</span>
            <div>{blueprint.workflow.map((step, index) => <article className="architect-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></article>)}</div>
          </div>

          <div className="architect-evidence-grid">
            {[
              [zh ? "专家配置" : "EXPERT STACK", blueprint.experts],
              [zh ? "证据包" : "EVIDENCE PACKAGE", blueprint.evidence],
              [zh ? "验收信号" : "ACCEPTANCE SIGNALS", blueprint.acceptance],
              [zh ? "主要风险" : "PRIMARY RISKS", blueprint.risks],
            ].map(([title, items], panelIndex) => (
              <article className="architect-evidence-panel" key={title}>
                <span>{String(panelIndex + 4).padStart(2, "0")} / {title}</span>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>

          <div className="architect-pilot">
            <div><span>08 / {zh ? "建议试点" : "SUGGESTED PILOT"}</span><h3>{blueprint.pilot.label}</h3></div>
            <div><strong>{blueprint.pilot.volume}</strong><p>{blueprint.pilot.structure}</p><p>{blueprint.pilot.return}</p></div>
          </div>

          <p className="architect-disclaimer">{blueprint.disclaimer}</p>
          <div className="architect-output-actions">
            <p>{zh ? "下一步通过邮件确认样本、验收方式与项目边界。" : "Continue by email to confirm samples, acceptance and project boundaries."}</p>
            <a href={emailHref}>{zh ? "发送合作邮件" : "EMAIL AXISX"}<Icon name="arrow"/></a>
          </div>
        </section>
      </section>
    </main>
  );
}

function ContactPage({ route }) {
  const { lang } = route;
  const zh = lang === "zh";
  const params = new URLSearchParams(route.search || "");
  const selectedProduct = DATA_PRODUCTS.find(product => product.id === params.get("product"));
  const isSample = params.get("intent") === "sample";
  const enquiry = buildEnquiry({ productId: selectedProduct?.id, lang, intent: isSample ? "sample" : "pilot" });
  const emailHref = enquiry.emailHref;
  return (
    <main>
      <PageHero eyebrow={zh ? "合作 / CONTACT" : "COLLABORATION BRIEF"} title={isSample ? (zh ? "先看样例，再明确任务范围。" : "Review samples. Then align the task scope.") : (zh ? "从模型目标，开始一个明确的试点。" : "Start a clear pilot from your model’s goal.")} lead={zh ? "先告诉我们团队、感兴趣的数据方向，以及训练或评测目标。已有样本和运行环境可以随后补充，我们会据此一起明确任务与试点范围。" : "Start with your team, the data direction and the training or evaluation goal. Samples and runtime details can follow; we will use them to align a task scope and a verifiable pilot."} video={zh ? "/meridian/backgrounds/future-zh.mp4" : "/meridian/backgrounds/future-en.mp4"} poster={zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"} />
      <section className="sx-contact-choice ax-container"><div><small>{zh?'采购方':'FOR BUYERS'}</small><h2>{zh?'索取样例或提交定制目标':'Request samples or scope a custom project'}</h2><BuyerButton>{zh?'打开采购工作台':'Open buyer workspace'}</BuyerButton></div><div><small>{zh?'资料提供方':'FOR DATA PROVIDERS'}</small><h2>{zh?'评估已有的企业资料':'Assess your existing records'}</h2><a href={asset("/acquisition/#start")}>{zh?'进入数据求购':'Open data sourcing (Chinese)'} ↗</a></div></section>
      <section className="contact-section">
        <aside className="contact-aside">
          <Eyebrow index="01">WHAT TO SEND</Eyebrow>
          <h2>{zh ? "有用的项目信息" : "Useful project information"}</h2>
          {(zh ? ["公司或团队", "感兴趣的数据方向与模型目标", "已有样本、环境或时间要求（如有）"] : ["Your company or team", "The data direction and model goal", "Existing samples, runtime or timing, if available"]).map((item, i) => <div className="contact-list-item" key={item}><span>0{i + 1}</span><p>{item}</p></div>)}
          <div className="direct-email"><small>{zh ? "直接邮件" : "Direct email"}</small><a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a></div>
        </aside>
        <div className="email-panel">
          <div className="form-head"><span>{isSample ? (zh ? "样例申请" : "SAMPLE REQUEST") : (zh ? "直接邮件联系" : "DIRECT / EMAIL")}</span>{selectedProduct && <p className="enquiry-topic">{selectedProduct[lang].title}</p>}<h2>{zh ? "直接发送项目邮件" : "Send a project email"}</h2><p>{zh ? "先整理目标与感兴趣的产品，再生成一份清晰的咨询邮件。文字草稿保留在本次浏览内，刷新后清除；产品选择保存在当前浏览器。" : "Build a brief from your goal and selected products. Text stays in this browsing session and clears on refresh; product selections stay in this browser."}</p></div>
          <div className="email-panel-body">
            <small>{zh ? "收件邮箱" : "TO"}</small>
            <a className="email-address" href={emailHref}>{SITE_EMAIL}</a>
            <p>{zh ? "建议写明公司或团队、目标能力边界、现有任务或环境、期望难度与验证方式；样本、SOP 或 Benchmark 说明可直接添加为附件。" : "Include your company or team, target capability boundary, existing tasks or environment, desired difficulty and validation method. Samples, SOPs or benchmark notes can be attached directly."}</p>
            <BuyerButton className="ax-primary">{zh ? "填写需求 · 获取样例" : "Build a brief · Request samples"}</BuyerButton>
            <a className="submit-button" href={emailHref}>{isSample ? (zh ? "通过邮件申请样例" : "Request samples by email") : (zh ? "打开项目咨询邮件" : "Open a project enquiry")}<Icon name="arrow"/></a>
            <span className="privacy-note">{zh ? "通过您的邮箱发送 · 项目材料不会上传本站" : "Send from your email · Project materials are not uploaded to this site"}</span>
          </div>
        </div>
      </section>
    </main>
  );
}

function NotFound({ route }) {
  const { lang, navigate } = route;
  return <main className="not-found"><span>404 / OFF AXIS</span><h1>{lang === "zh" ? "这个页面不在坐标轴上。" : "This page is off the axis."}</h1><ButtonLink to="/" lang={lang} navigate={navigate} tone="light">{lang === "zh" ? "返回首页" : "Return home"}</ButtonLink></main>;
}

function PageBackdrop({ lang, path }) {
  const zh = lang === "zh";
  const caseSlug = path.startsWith("/work/") ? path.slice(6) : "";
  const caseItem = caseSlug ? CASES.find((item) => item.slug === caseSlug) : null;
  const pages = {
    "/": ["home", zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"],
    "/services": ["services", zh ? "/meridian/v23/finance-zh.jpg" : "/meridian/v23/finance-en.jpg"],
    "/methodology": ["methodology", zh ? "/meridian/v23/program-zh.jpg" : "/meridian/v23/program-en.jpg"],
    "/delivery": ["delivery", zh ? "/meridian/v23/trajectory-zh.jpg" : "/meridian/v23/trajectory-en.jpg"],
    "/work": ["work", zh ? "/meridian/v23/swe-zh.jpg" : "/meridian/v23/swe-en.jpg"],
    "/meridian": ["meridian", zh ? "/meridian/v23/program-zh.jpg" : "/meridian/v23/program-en.jpg"],
    "/quality": ["quality", zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"],
    "/future": ["future", zh ? "/meridian/v23/mle-zh.jpg" : "/meridian/v23/mle-en.jpg"],
    "/architect": ["architect", zh ? "/meridian/v23/trajectory-zh.jpg" : "/meridian/v23/trajectory-en.jpg"],
    "/lab": ["lab", zh ? "/meridian/v23/trajectory-zh.jpg" : "/meridian/v23/trajectory-en.jpg"],
    "/trust": ["trust", zh ? "/meridian/v23/stem-zh.jpg" : "/meridian/v23/stem-en.jpg"],
    "/about": ["about", zh ? "/meridian/v23/education-zh.jpg" : "/meridian/v23/education-en.jpg"],
    "/contact": ["contact", zh ? "/meridian/v23/finance-zh.jpg" : "/meridian/v23/finance-en.jpg"],
  };
  const caseImage = caseItem ? (lang === "en" && caseItem.imageEn ? caseItem.imageEn : caseItem.image) : null;
  const [key, image] = caseImage ? ["case", caseImage] : (pages[path] || ["system", zh ? "/meridian/v23/program-zh.jpg" : "/meridian/v23/program-en.jpg"]);
  return (
    <div className={`page-backdrop page-backdrop-${key}`} data-backdrop={key} aria-hidden="true">
      <div className="page-backdrop-image"><img src={asset(image)} alt="" /></div>
      <div className="page-backdrop-grid" />
      <div className="page-backdrop-orbit"><i /><i /><i /></div>
    </div>
  );
}

export function PageContent({ route }) {
  const { lang, path } = route;
    if (path === "/") return <HomePage route={route} />;
    if (DATA_TOPICS.some(t=>path==="/data/"+t.id)) return <DataTopicPage route={route}/>;
    if (path === "/products" || path === "/services") return <CatalogPage route={route} />;
    if (path === "/methodology") return <MethodologyPage route={route} />;
    if (path === "/delivery") return <DeliveryPage route={route} />;
    if (path === "/work") return <WorkPage route={route} />;
    if (path.startsWith("/work/")) return <WorkDetailPage route={route} slug={path.slice(6)} />;
    if (path === "/meridian") return <MeridianPage route={route} />;
    if (path === "/quality") return <QualityPage route={route} />;
    if (path === "/future") return <FuturePage route={route} />;
    if (path === "/lab") return <MeridianPage route={{...route,search:"?view=demos&"+(route.search||"").replace(/^\?/,"")}} />;
    if (path === "/architect") return <ArchitectPage route={route} />;
    if (path === "/trust") return <TrustPage route={route} />;
    if (path === "/about") return <AboutPage route={route} />;
    if (path === "/experts") return <ExpertNetworkPage route={route} />;
    if (PHYSICAL_DIRECTIONS.some(d=>path==="/embodied/"+d.id)) return <PhysicalDirectionPage route={route}/>;
    if (path === "/embodied") return <EmbodiedPage route={route} />;
    if (path === "/edge") return <AxisEdgePage route={route} />;
    if (path === "/contact") return <ContactPage route={route} />;
    return <NotFound route={route} />;
}

export function SiteView({route}) {
  return <CatalogProvider route={route}><a className="ax-skip" href="#main-content">{route.lang === "zh" ? "跳至主要内容" : "Skip to content"}</a><Header route={route}/><HeaderMotion routeKey={`${route.lang}:${route.path}`}/>{route.lang==='zh'&&<SiteRail route={route}/>}<Splash routeKey={`${route.lang}:${route.path}`} lang={route.lang}/><div className="site-page-content" id="main-content" tabIndex="-1"><PageContent key={`${route.lang}:${route.path}`} route={route}/><ReadingPath route={route}/></div><Footer route={route}/></CatalogProvider>;
}

function App() {
  const route = useRoute();
  const { lang, path } = route;
  useMotionSystem(`${lang}:${path}`);
  

  useEffect(() => {
    const zh = lang === "zh";
    document.documentElement.lang = zh ? "zh-CN" : "en";
    const caseSlug = path.startsWith("/work/") ? path.slice(6) : "";
    const caseItem = caseSlug ? CASES.find((item) => item.slug === caseSlug) : null;
    const fallback = META_COPY[lang]["/"];
    const [title, description] = caseItem
      ? [`${caseItem[lang].title} · ${zh ? "子午象限 AxisX" : "AxisX"}`, caseItem[lang].summary]
      : (SITE_PAGES[path] ? [SITE_PAGES[path][lang]+' · AxisX',SITE_PAGES[path][lang+'Description']] : (META_COPY[lang][path] || fallback));
    const canonical = publicPageUrl(path, lang);
    const englishUrl = publicPageUrl(path, "en");
    const chineseUrl = publicPageUrl(path, "zh");

    document.title = title;
    setMetaContent("name", "description", description);
    setMetaContent("property", "og:type", "website");
    setMetaContent("property", "og:title", title);
    setMetaContent("property", "og:description", description);
    setMetaContent("property", "og:url", canonical);
    setMetaContent("property", "og:locale", zh ? "zh_CN" : "en_US");
    setMetaContent("property", "og:locale:alternate", zh ? "en_US" : "zh_CN");
    setMetaContent("name", "twitter:card", "summary_large_image");
    setMetaContent("name", "twitter:title", title);
    setMetaContent("name", "twitter:description", description);
    setLinkHref("canonical", canonical);
    setLinkHref("alternate", englishUrl, "en");
    setLinkHref("alternate", chineseUrl, "zh-CN");
    setLinkHref("alternate", chineseUrl, "x-default");
    setMetaContent("property", "og:image", `${PUBLIC_SITE_URL}/og.jpg`);
    setMetaContent("name", "twitter:image", `${PUBLIC_SITE_URL}/og.jpg`);

    let structuredData = document.getElementById("axisx-structured-data");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "axisx-structured-data";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: canonical,
      inLanguage: zh ? "zh-CN" : "en",
      isPartOf: {
        "@type": "WebSite",
        name: "AxisX",
        alternateName: "子午象限",
        url: `${PUBLIC_SITE_URL}/`,
      },
    });
  }, [lang, path]);

  return <SiteView route={route}/>;
}

if (typeof document !== "undefined" && document.getElementById("root")) {
  createRoot(document.getElementById("root")).render(<App />);
}
