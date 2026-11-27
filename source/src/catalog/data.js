import './catalog.js';
import './engineering.js';
import './dataset-examples.js';
import './dataset-explorer.js';

export const { datasets, groups, filterDatasets, capacityLabel, buildBrief } = globalThis.AxisXCatalog;
export const { profileFor, specFor, qualityMethods, artifactsFor } = globalThis.AxisXEngineering;
export const { exampleFor, assetsFor, assetFor, renderAsset, exportExample, parseLink } = globalThis.AxisXExplorer;
const en = {"rsi": ["RSI · Recursive self-improvement", "Recursive self-improvement", "Retain feedback, revisions, inherited changes and independent re-evaluation across improvement rounds."], "embodied-trajectories": ["Embodied multimodal trajectories", "Embodied multimodal trajectories", "Connect language goals, visual observations, robot states and actions in replayable episodes."], "world-model": ["World-model conditional sequences", "World-model conditional sequences", "Organize state, action and future observations into comparable, interpretable branches."], "mechanical-sim": ["Mechanical simulation & digital twins", "Mechanical simulation & digital twins", "Build simulation tasks around geometry, kinematics, contact, loads and explicit boundary conditions."], "sim-to-real": ["Sim-to-real & failure recovery", "Sim-to-real & failure recovery", "Cover perturbations, contact failures and recovery, including the boundaries beyond successful runs."],
  deepswe: ['DeepSWE','Repository-level engineering','Cross-file changes, complex state and compatibility in real codebases, checked against behavioral and regression tests.'],
  programbench: ['ProgramBench','Complete software reconstruction','Reconstruct runnable software from documentation and observable behavior, with hidden behavioral and differential checks.'],
  'swe-marathon': ['SWE-Marathon','Long-horizon software engineering','System rewrites, language migrations and complex software deliverables, supported by reference solutions, hidden tests and execution traces.'],
  frontierswe: ['FrontierSWE','Extended engineering & research','Long-running engineering and computational research with correctness, performance and reproducibility requirements.'],
  'terminal-3': ['Terminal Bench 3.0','Real terminal tasks','Environment exploration, tool use, debugging and artifact delivery combined into executable terminal tasks.'],
  'terminal-4': ['Terminal Bench 4.0','Stable terminal evaluation','Versioned terminal tasks, controlled execution environments and repeatable checks for evaluation programs.'],
  'terminal-science': ['Terminal Bench Science','Scientific agent workflows','Scientific work spanning literature, computation, experimental analysis and verifiable research artifacts.'],
  ale: ['Agents’ Last Exam','Professional agent work','Multi-step professional tasks that require planning, tools, reference materials and usable final deliverables.'],
  posttrainbench: ['PostTrainBench','Autonomous model post-training','Model post-training workflows covering experiments, configuration, evaluation and reproducible results.'],
  automationbench: ['AutomationBench','Enterprise SaaS automation','Business workflows across tools and applications, checked against target states and business constraints.'],
  hle: ['Human’s Last Exam','Expert knowledge & reasoning','Broad expert-level questions with specialist references, clear assumptions and verifiable answer criteria.'],
  briefcase: ['AA-Briefcase v1.1','Complex knowledge work','Professional deliverables based on multi-document evidence, explicit work requirements and artifact-level rubrics.'],
  gdpval: ['GDPval-AA v2.1','Occupational work products','Realistic occupational tasks evaluated through the quality and usability of the final work product.'],
  scicode: ['SciCode','Scientific code generation','Translate scientific concepts and mathematical reasoning into executable code with numerical validation.'],
  omniscience: ['AA-Omniscience','Knowledge reliability','Fact-based professional questions that examine answer accuracy and appropriate expressions of uncertainty.'],
  gdppdf: ['GDP.pdf','Long PDF understanding','Locate evidence across text, tables and page images in long professional documents, and support conclusions with citations.'],
  lcr: ['AA-LCR v1.1','Long-context document reasoning','Connect dispersed evidence across long documents, resolve conflicting definitions and produce grounded conclusions.'],
  critpt: ['CritPt','Research-level physics','Multi-stage physics research questions with explicit assumptions and numerically or symbolically checkable outcomes.'],
  chartography: ['Chartography','Professional chart reasoning','Read domain-specific charts and perform multi-step numerical reasoning with expert-defined tolerances.'],
  frontiermath: ['FrontierMath-aligned tasks','Research-level mathematics','Original mathematical tasks with rigorous assumptions, reference solutions and checkable results. This is an aligned production direction, not an offer of official benchmark items.'],
  finance: ['Financial Expert Tasks','Financial professional work','Financial research, quantitative analysis, risk and accounting tasks, scoped around domain rules and verifiable calculations.'],
  stem: ['STEM Expert Tasks','Graduate & research-level STEM','Specialist scientific problems covering experimental models, theoretical derivations and checkable conclusions.'],
  vertical: ['Domain Customization','Industry-specific data','Translate business rules and expert knowledge into scoped tasks, field schemas, reviewed references and acceptance criteria.'],
  lifelong: ['Life Long','Longitudinal state & memory','Connected entity histories, events and changing states for long-term understanding, memory and iterative evaluation.'],
};
export const productText = (d, lang) => lang === 'zh' ? {name:d.name,title:d.title,brief:d.brief} : {name:en[d.id][0],title:en[d.id][1],brief:en[d.id][2]};
export const groupText = (g,lang) => lang === 'zh' ? g.name : ({agent:'Software & agents',knowledge:'Knowledge & documents',science:'Science & reasoning',custom:'Custom & longitudinal',embodied:'Embodied & world models'})[g.id];
export const capacityText = (d,lang) => lang==='zh' ? capacityLabel(d) : d.capacity ? d.capacity.toLocaleString('en-US')+' tasks' : d.supply==='custom'?'Custom scope':'Confirm availability';
export const CORE = ['ale','terminal-3','terminal-science','chartography','scicode'];
export const byId = id => datasets.find(d=>d.id===id);
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/,'');
export const productHref = (lang,id='',view='spec',step=0,file=0) => `${BASE}${lang==='zh'?'/zh':'/en'}/products${id?'?'+new URLSearchParams({dataset:id,view,step:String(step),file:String(file)}):''}`;
export function requestText(ids,fields={},lang='zh') {
  const custom=fields.custom?(lang==='zh'?['','自定义数据 / 按需定制','业务领域：'+(fields.customDomain||'待沟通'),'输入模态：'+(fields.customMode||'待沟通'),'任务与验收期望：'+(fields.customTask||'待沟通')]:['','Custom data / tailored scope','Domain: '+(fields.customDomain||'To confirm'),'Input modalities: '+(fields.customMode||'To confirm'),'Task and acceptance expectations: '+(fields.customTask||'To confirm')]):[];
  if(lang==='zh')return buildBrief(ids,fields)+'\n公司 / 团队：'+(fields.company||'待沟通')+custom.join('\n');
  const items=datasets.filter(d=>ids.includes(d.id));
  return ['AxisX data request',...custom,'',...items.map((d,i)=>`${i+1}. ${productText(d,lang).name} — ${productText(d,lang).title}`),'',...Object.entries({Goal:fields.goal,'Company / team':fields.company,Use:fields.use,Language:fields.language,'Scale / format':fields.scale,'Runtime / tools':fields.environment,Verification:fields.verification,'Split / usage boundaries':fields.split,Notes:fields.notes}).map(([k,v])=>`${k}: ${v||'To confirm'}`),'','Please confirm samples, current availability, data version, schema, source rights and acceptance criteria.','https://www.ziwuxx.com/ai/data/'].join('\n');
}
