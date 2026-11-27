import {DATA_TOPICS} from './data-topics.js';
import {SITE_PAGES} from './site-navigation.js';
export const NAV_SECTIONS=[
 {id:'products',zh:'数据产品',en:'Data products',intro:['从任务出发，选择数据。','Data defined by the task.'],paths:['/products',...DATA_TOPICS.map(t=>'/data/'+t.id)]},
 {id:'embodied',zh:'具身智能',en:'Embodied AI',intro:['为理解、预测与行动，构建数据。','Data for understanding, prediction and action.'],paths:['/embodied','/embodied/trajectories','/embodied/world-models','/embodied/simulation','/embodied/transfer','/embodied#episode-protocol','/embodied#simulation','/embodied#benchmarks']},
 {id:'work',zh:'项目案例',en:'Case studies',intro:['从实际问题，看到交付依据。','Inspect the task and its evidence.'],paths:['/work','/work#case-library','/work#evidence-studio']},
 {id:'platform',zh:'子午台',en:'Meridian',intro:['让工作过程，成为可追溯的资产。','A workspace for traceable evidence.'],paths:['/meridian','/lab']},
 {id:'delivery',zh:'方法与交付',en:'Methods & delivery',intro:['从任务定义，到独立验收。','From task definition to independent acceptance.'],paths:['/methodology','/delivery','/quality','/trust','/architect']},
 {id:'edge',zh:'AxisEdge 未来数据实验室',en:'AxisEdge Future Data Lab',intro:['为尚未解决的能力，研究新数据。','Research the data for the next capability.'],paths:['/edge','/edge#research-agenda','/edge#rsi-study','/edge#research-programs','/edge#lifelong','/edge#a2a-research','/future']},
 {id:'partners',zh:'专家与合作',en:'Experts & partnerships',intro:['连接专业判断与工程能力。','Connect expertise and engineering.'],paths:['/experts','/about','/contact']}
];
const anchors={
 '/embodied/trajectories':['多模态轨迹','Multimodal trajectories','对齐感知、状态与动作，检查时间偏差。','Align perception, state and action; inspect timing errors.'],
 '/embodied/world-models':['世界模型','World models','比较动作条件下的未来分支与物理一致性。','Compare action-conditioned futures and physical consistency.'],
 '/embodied/simulation':['机械仿真','Mechanical simulation','改变材料与载荷，检查响应和建模假设。','Vary materials and loads; inspect response and assumptions.'],
 '/embodied/transfer':['迁移与失败恢复','Transfer & recovery','探索域偏移、失败边界与恢复覆盖。','Explore domain shifts, failure boundaries and recovery coverage.'],
 "/edge#rsi-study":["RSI 独立评测实验","RSI independent evaluation study","调整预算，检查验证反馈是否迁移到保留任务。","Adjust the budget and test whether validation gains transfer."],
 '/embodied#episode-protocol':['多模态数据协议','Multimodal data contract','逐层查看观测、动作、物理条件与验收要求。','Inspect observations, actions, physics and acceptance requirements.'],
 '/edge#research-programs':['前沿研究协议','Frontier research protocols','RSI、世界模型与机械仿真的研究设计与规格模板。','Research designs and specification templates for RSI, world models and simulation.'],
 '/embodied#directions':['具身数据方向','Embodied data directions','轨迹、世界模型、机械仿真与失败恢复。','Trajectories, world models, simulation and recovery.'],
 '/embodied#simulation':['交互仿真示意','Interactive simulation study','调整物理参数，观察夹持边界与多模态视图。','Adjust physical parameters and inspect multimodal views.'],
 '/embodied#benchmarks':['公开研究参照','Public research references','了解我们关注的任务结构与评测维度。','Explore relevant task structures and evaluation dimensions.'],
 '/work#case-library':['任务案例库','Task case library','按专业领域查看任务、材料与交付结构。','Browse tasks, materials and deliverables by domain.'],
 '/work#evidence-studio':['交互证据核验','Interactive evidence checks','修改输入，检查结果、版本与来源关联。','Edit inputs and inspect values, versions and sources.'],
 '/edge#research-agenda':['研究议程','Research agenda','RSI、世界模型与高端数据的下一步。','RSI, world models and the next data frontier.'],
 '/edge#lifelong':['Lifelong 长期记忆','Lifelong memory','跨时间、角色与版本理解证据。','Evidence across time, roles and versions.'],
 '/edge#a2a-research':['A2A 智能体协作','A2A collaboration','跟踪多角色任务交接与信息边界。','Trace agent handoffs and information boundaries.']
};
export function navInfo(path,lang){const a=anchors[path],p=SITE_PAGES[path];return a?{title:a[lang==='zh'?0:1],description:a[lang==='zh'?2:3]}:{title:p?.[lang]||path,description:p?.[lang+'Description']||''};}
