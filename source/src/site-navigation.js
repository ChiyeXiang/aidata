import {DATA_TOPICS} from './data-topics.js';
import {PHYSICAL_DIRECTIONS} from './physical-content.js';
// Shared public names and short descriptions for navigation, search and page metadata.
export const SITE_PAGES = {
 ...Object.fromEntries(DATA_TOPICS.map(t=>["/data/"+t.id,{zh:t.title[0],en:t.title[1],zhDescription:t.intro[0],enDescription:t.intro[1]}])),
 ...Object.fromEntries(PHYSICAL_DIRECTIONS.map(d=>["/embodied/"+d.id,{zh:d.title[0],en:d.title[1],zhDescription:d.intro[0],enDescription:d.intro[1]}])),
 '/embodied': {zh:'具身智能与世界模型',en:'Embodied AI & world models',zhDescription:'面向机器人、世界模型与机械仿真的多模态轨迹、虚拟场景和定制数据。',enDescription:'Multimodal trajectories, virtual environments and custom data for robotics, world models and mechanical simulation.'},
 '/products': {zh:'数据产品目录', en:'Data product catalogue', zhDescription:'按任务查看数据规格、参考产物与核验样例。', enDescription:'Explore task specifications, reference outputs and verification examples.'},
 '/work': {zh:'项目案例', en:'Case studies', zhDescription:'从专业问题到可验收的数据交付。', enDescription:'From a domain problem to a verifiable data deliverable.'},
 '/meridian': {zh:'子午台数据工作台', en:'Meridian data workspace', zhDescription:'关联任务、来源材料、专家复核与交付版本。', enDescription:'Connect tasks, source evidence, expert review and release versions.'},
 '/lab': {zh:'任务交互演示', en:'Interactive task demos', zhDescription:'亲手查看材料、执行步骤与核验结果。', enDescription:'Inspect source materials, execution steps and verification results.'},
 '/delivery': {zh:'数据生产与交付', en:'Data production & delivery', zhDescription:'从样例校准到批次验收的完整生产流程。', enDescription:'Follow production from sample calibration to batch acceptance.'},
 '/methodology': {zh:'数据构建方法', en:'Data construction methods', zhDescription:'定义任务、构建参考答案、保留验证证据。', enDescription:'Define tasks, build references and preserve verification evidence.'},
 '/quality': {zh:'质量与验收', en:'Quality & acceptance', zhDescription:'独立复核、可复现验证与验收标准。', enDescription:'Independent review, reproducible checks and acceptance criteria.'},
 '/trust': {zh:'安全与数据治理', en:'Security & data governance', zhDescription:'来源授权、访问边界与项目级数据管理。', enDescription:'Source permissions, access boundaries and project data controls.'},
 '/experts': {zh:'全球专家网络', en:'Global expert network', zhDescription:'领域专家与数据工程团队协同生产与复核。', enDescription:'Domain specialists and data engineers build and review together.'},
 '/edge': {zh:'AxisEdge 未来数据实验室', en:'AxisEdge Future Data Lab', zhDescription:'研究面向下一代模型的任务、数据与评测方法。', enDescription:'Research tasks, data and evaluation methods for next-generation models.'},
 '/future': {zh:'前沿任务研究', en:'Frontier task research', zhDescription:'长期记忆、智能体协作与长程任务环境。', enDescription:'Long-term memory, agent collaboration and long-horizon environments.'},
 '/about': {zh:'关于 AxisX', en:'About AxisX', zhDescription:'专业团队、协作机制与数据交付能力。', enDescription:'Our team, collaboration model and delivery capabilities.'},
 'acquisition': {zh:'数据评估与求购', en:'Data assessment & sourcing', zhDescription:'评估完整任务资料，洽谈采购与授权合作。', enDescription:'Assess complete task records for acquisition or licensing.'},
 '/architect': {zh:'定制项目设计', en:'Custom project design', zhDescription:'明确能力目标、任务范围与交付要求。', enDescription:'Define capability goals, task scope and delivery requirements.'},
 '/services': {zh:'数据服务能力', en:'Data services', zhDescription:'专家数据、执行轨迹与评测任务构建。', enDescription:'Expert data, execution traces and evaluation task construction.'},
 '/contact': {zh:'项目合作咨询', en:'Project enquiries', zhDescription:'讨论样例、数据需求与项目实施范围。', enDescription:'Discuss samples, data needs and project scope.'}
};

export const SITE_GROUPS = [
 {zh:'数据研究专题',en:'Data research topics',paths:DATA_TOPICS.map(t=>'/data/'+t.id)},
 {zh:'产品与平台',en:'Products & platform',paths:['/products','/embodied','/work','/meridian','/lab']},
 {zh:'生产与交付',en:'Production & delivery',paths:['/delivery','/methodology','/quality','/trust']},
 {zh:'研究与专家',en:'Research & expertise',paths:['/experts','/edge','/future','/about']},
 {zh:'数据与合作',en:'Data & partnerships',paths:['acquisition','/architect','/services','/contact']}
];
