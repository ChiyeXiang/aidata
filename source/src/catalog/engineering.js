/* Proposed engineering profiles derived from the supplied catalogue.
   These describe design and acceptance options, not certified production results. */
(function(root){
  'use strict';
  const base={
    embodied:{workload:'多模态具身任务',environment:'版本化仿真 / 机器人环境',signal:'同步观测、动作、状态与任务结果',format:'Episode + 视频 / 深度 / 状态 + Manifest',verification:['时钟与坐标系检查','回放与任务约束'],metrics:['任务成功与失败类型','同步误差','接触与运动约束'],split:'按场景、物体、机器人构型与域分组隔离'},
    agent:{workload:'多步执行任务',environment:'固定版本工程 / 隔离执行环境',signal:'参考解、产物与执行轨迹',format:'任务包 + 元数据',verification:['行为断言','保护性回归'],metrics:['任务完成情况','回归检查结果','执行成本与失败类型'],split:'训练 / 评测实体与任务变体应讨论隔离'},
    knowledge:{workload:'专业资料与成果任务',environment:'多文档 / 专业工作材料',signal:'参考证据、产物与评分判据',format:'JSONL + 参考材料 + Rubric',verification:['证据核查','细粒度 Rubric'],metrics:['判据满足情况','证据覆盖情况','工作产物有效性'],split:'来源文档、项目背景和实体应讨论分组隔离'},
    science:{workload:'专家级问题求解',environment:'学科设定 / 文本、图表或计算输入',signal:'专家答案、推导与可核验结论',format:'JSONL + 答案 / 核验材料',verification:['专家判据','数值 / 符号核验'],metrics:['答案正确性','指定容差内的结果','专业假设满足情况'],split:'题目来源、问题模板与参数变体应讨论隔离'},
    custom:{workload:'业务规则与连续状态任务',environment:'领域材料 / 脱敏实体与事件',signal:'领域标签、状态与关联证据',format:'结构化记录 + 项目规范',verification:['实体与字段一致性','领域专家校验'],metrics:['字段完整情况','时序与实体一致性','领域约束满足情况'],split:'关联实体与时间边界应讨论隔离'}
  };
  const overrides={
    rsi:{workload:'继承改动的多轮自我改进',environment:'固定预算 / 隔离执行环境 / 受保护评测集',verification:['接受版本与谱系检查','同预算基线与独立评测','回归、回滚和反馈泄漏检查'],fields:[['run_id','string','任务、运行与预算标识'],['baseline','object','初始 Agent 与基线结果'],['lineage','array','父版本、接受的改动与继承关系'],['iterations','array','每轮假设、补丁、轨迹和失败'],['feedback','array','可见反馈与产生来源'],['held_out_evaluation','object','不参与改进的测试协议与结果'],['cost','object','时间、token 与计算预算记录']]},
    deepswe:{workload:'仓库级代码修改',environment:'固定版本代码库 / 多语言工程',verification:['行为验证','兼容性回归']},
    programbench:{workload:'黑盒软件重建',environment:'目标可执行程序 / 差分测试环境',verification:['隐藏行为测试','输入输出差分']},
    'swe-marathon':{workload:'长程重写与移植',environment:'起始工程 / 长链路任务包',verification:['Oracle / NOP 检查','完整回归']},
    frontierswe:{workload:'工程优化与研究迭代',environment:'独立工程 / 实验执行环境',verification:['任务正确性','性能与复现检查']},
    'terminal-3':{workload:'端到端终端执行',environment:'固定环境 / 输入材料 / 工具链',verification:['产物完整性','隐藏变体检查']},
    'terminal-4':{workload:'资源校准终端执行',environment:'版本化环境 / 资源配置',verification:['验证器一致性','环境与任务失败归因']},
    'terminal-science':{workload:'科研计算工作流',environment:'科研输入 / 可复现计算环境',verification:['领域结果判据','参考流程复跑']},
    ale:{workload:'桌面与跨工具专业交付',environment:'专业应用 / 桌面与终端环境',verification:['最终产物检查','专家 / Rubric 评分']},
    posttrainbench:{workload:'自主后训练流程',environment:'约定模型 / 算力与数据约束',verification:['独立下游评测','训练过程与数据边界检查']},
    automationbench:{workload:'跨 SaaS 工作流执行',environment:'模拟 API / 初始业务状态',verification:['最终状态断言','跨系统一致性']},
    hle:{workload:'广谱高难专业问答',environment:'闭卷 / 工具条件按项目约定',verification:['参考答案核验','学科专家判据']},
    briefcase:{workload:'多文件知识工作',environment:'项目背景 / 文档与办公材料',verification:['分析与证据判据','成果质量 Rubric']},
    gdpval:{workload:'职业工作成果交付',environment:'参考材料 / 约定的工具环境',verification:['成果要求核对','专家或成对比较']},
    scicode:{workload:'科学概念到计算实现',environment:'科学背景 / Python 执行环境',verification:['代码执行测试','数值误差检查']},
    omniscience:{workload:'事实与知识边界识别',environment:'开放作答 / 可核验参考事实',verification:['事实准确性','错误猜测与合理弃答']},
    gdppdf:{workload:'长篇 PDF 专业判断',environment:'PDF 文本 / 页面图像 / 证据位置',verification:['证据定位检查','细粒度判据核查']},
    lcr:{workload:'跨长文档多步关联',environment:'多文档 / 约定的上下文长度',verification:['证据关联完整性','答案语义核验']},
    critpt:{workload:'研究级物理挑战',environment:'物理假设 / 数值与符号计算条件',verification:['完整挑战结果','数值 / 符号验证']},
    chartography:{workload:'职业图表读数与推理',environment:'专业图表 / 领域惯例与问题',verification:['专家参考读数','数值容差与推理判据']},
    frontiermath:{workload:'研究级数学问题',environment:'原创问题 / 工具条件按项目约定',verification:['可核验最终答案','数学条件与推导检查']},
    finance:{workload:'在岗金融专业任务',environment:'财报 / 规则 / 表格与多源材料',verification:['数据口径与计算检查','金融专家判据']},
    stem:{workload:'研究级 STEM 建模',environment:'学科问题 / 研究假设与专业参数',verification:['专家参考解','推导与结果核验']},
    vertical:{workload:'行业规则与标签定制',environment:'业务 SOP / 专业材料与字段规范',verification:['标签与分布核对','领域专家校验']},
    lifelong:{workload:'长周期实体与事件理解',environment:'脱敏实体 / 连续事件与关联材料',verification:['实体与时间一致性','事件关联与更新完整性']}
  };
  const fields={
    embodied:[['episode_id','string','任务片段与来源标识'],['observations','array','同步多视角视觉与传感器观测'],['states','array','关节、位姿及世界状态'],['actions','array','坐标系、单位和控制频率明确的动作'],['environment','object','场景、物理参数、标定与版本'],['outcomes','object','成功条件、失败与验证记录']],
    agent:[['task_id','string','稳定任务标识与版本关联'],['instruction','string','目标、约束与期望工作产物'],['environment','object','起始状态、工具与执行条件'],['reference','object','参考解或受保护的参考产物'],['verification','object','测试入口、判据与结果结构'],['trajectory','array','可选的执行步骤与工具记录']],
    knowledge:[['task_id','string','任务与项目背景标识'],['inputs','array','文档、页面与参考材料'],['question','string','专业工作要求与明确约束'],['evidence','array','可回溯的页面、片段或材料定位'],['reference','object','参考答案或目标工作产物'],['rubric','array','逐项成果与证据评分判据']],
    science:[['task_id','string','问题及题目版本标识'],['problem','object','领域设定、问题和专业假设'],['inputs','array','可选图表、参数或计算材料'],['reference','object','专家答案或参考计算结果'],['verification','object','核验入口、误差或语义判据'],['domain_tags','array','学科、子方向与难度标签']],
    custom:[['record_id','string','记录及关联实体标识'],['context','object','业务规则与专业背景'],['inputs','array','脱敏材料与关联记录'],['target','object','目标标签、状态或答案'],['lineage','object','来源、授权与版本关联'],['validation','object','字段、领域或时序检查规则']]
  };
  function profileFor(d){return{...base[d.group],...overrides[d.id],difficulty:d.group==='custom'?'按业务目标与试样校准':'按目标模型与代表样例实测校准',fields:overrides[d.id]?.fields||fields[d.group]};}
  function specFor(d){
    const p=profileFor(d);
    return{
      document_type:'illustrative_data_specification',
      schema_version:'axisx-design/1.0',
      notice:'建议结构，非已交付规格；实际版本、规模、字段、运行条件与授权需项目确认。',
      direction:{id:d.id,name:d.name,capability:d.title,workload:p.workload},
      reference_capacity:{count:d.capacity,unit:d.unit||null,status:d.supply},
      proposed_delivery:{format:p.format,environment:p.environment,supervision:p.signal,validation:p.verification},
      proposed_fields:p.fields.map(([name,type,description])=>({name,type,description})),
      calibration:{difficulty:p.difficulty,observations:p.metrics,split_policy:p.split},
      project_confirmation:{dataset_version:null,language:null,actual_capacity:null,execution_budget:null,origin_and_authorization:null,acceptance_thresholds:null}
    };
  }
  const qualityMethods=[
    {id:'solvability',number:'01',en:'SOLVABILITY',name:'任务可解性',headline:'先证明任务可完成，再用它测量模型。',description:'对于可执行任务，用参考解在约定环境中复跑，检查输入、依赖和验证方法是否组成一个完整闭环。',checks:['参考解满足任务目标与产物要求。','重复运行的结果符合约定的稳定性标准。','任务失败与环境故障有明确区分。'],evidence:['参考解运行记录','环境与依赖版本','失败归因说明'],acceptance:'与客户确认复跑次数、资源预算、成功判据与失败归因口径。'},
    {id:'verifier',number:'02',en:'VERIFIER ROBUSTNESS',name:'验证器健壮性',headline:'让验证器识别真正完成的任务。',description:'设计正向与负向检查，检验验证器能否识别未完成、部分完成、边界错误和投机产物。',checks:['参考解通过；空操作或未完成产物应不能通过。','覆盖规格内的边界条件与隐藏变体。','奖励输出与检查明细保持一致。'],evidence:['Oracle / NOP 检查记录','隐藏测试与变体说明','检查明细与奖励结果'],acceptance:'按任务类型确认负向案例、保护性回归与验证器隔离方式。'},
    {id:'calibration',number:'03',en:'DIFFICULTY CALIBRATION',name:'难度与分布校准',headline:'“高难”，需要明确的测量条件。',description:'使用代表样例和约定的模型、工具、预算，观察完成情况和失败类型，讨论难度分层及覆盖范围。',checks:['模型、提示、工具、资源与尝试次数可追溯。','按能力和失败类型分层，避免只报告总体结果。','区分一次完成情况与多次尝试结果。'],evidence:['代表样例清单','测量配置与观察记录','难度分层与覆盖方案'],acceptance:'通过代表样例实测，共同约定目标难度、覆盖比例与测量配置。'},
    {id:'isolation',number:'04',en:'DEDUPLICATION & SPLITS',name:'去重与集合隔离',headline:'相似任务、共享材料，也需要被看见。',description:'按数据形态讨论精确重复、近似样本、共享来源和参数变体，定义训练与评测集合的隔离规则。',checks:['稳定标识与内容去重策略明确。','共享实体、文档与题目模板按约定分组。','参考解与隐藏验证材料的可见性被明确限制。'],evidence:['去重策略与记录','来源 / 实体分组映射','集合划分与访问规则'],acceptance:'按来源与任务形态确认去重方法、相似度阈值和训练评测隔离边界。'},
    {id:'expert',number:'05',en:'EXPERT JUDGMENT',name:'专家判据与复核',headline:'把领域判断，写成能够重复使用的标准。',description:'对难以只用程序判断的工作成果，将专家要求拆成明确的评分项，配合参考锚点、复核与分歧处理。',checks:['评分项对应明确的工作要求。','正确、部分正确与错误结果有可解释的边界。','专家或模型裁判的分歧可复查。'],evidence:['Rubric 与参考锚点','校准与复核说明','分歧案例与处理记录'],acceptance:'评分权重、复核比例、裁判条件与一致性目标在项目中约定。'},
    {id:'lineage',number:'06',en:'VERSIONING & LINEAGE',name:'版本与来源溯源',headline:'一条数据，应该能回到它的来源与版本。',description:'用任务、材料和批次标识连接变更记录、来源说明与使用范围，支持交付前后复查和版本管理。',checks:['任务、材料、环境和批次的版本关系清楚。','来源与授权说明可对应到交付范围。','更新、修订和校验记录可以关联。'],evidence:['批次 Manifest','来源与使用范围说明','变更记录与校验信息'],acceptance:'逐项确认数据来源、使用范围与更新机制，并将说明对应到具体交付批次。'}
  ];
  function artifactsFor(group){
    const common={document_type:'illustrative_package_manifest',status:'design_example',dataset_version:null,actual_capacity:null,origin_and_license:'项目确认',train_eval_split:'按来源、实体或任务变体约定',acceptance_thresholds:'样例校准后约定'};
    const variants={
      embodied:{task:{episode_id:'DEMO-ROBOT-001',instruction:'抓取并放置指定物体',environment:{source:'simulation',seed:42,physics_version:'project_confirmed'},streams:['rgb','depth','joint_state','action'],success:'object_inside_target'},rubric:{type:'episode_validation',checks:['timestamp_alignment','coordinate_frames','contact_constraints','held_out_scene_split']},layout:['episodes/','calibration/','scene_assets/','environment.json','verification.json','manifest.json']},
      agent:{task:{task_id:'DEMO-AGENT-001',instruction:'修复路由优先级，保留既有接口兼容性',inputs:['固定版本起始工程','行为规格'],environment:{type:'isolated_terminal',runtime:'项目确认'},expected_artifact:['可构建源码','执行记录']},rubric:{type:'programmatic_verifier',checks:[{id:'behavior',criterion:'路由匹配满足规格'},{id:'regression',criterion:'既有接口通过保护性回归'},{id:'negative_control',criterion:'未实现目标的产物不应通过'}],reward_contract:'与客户确认；此处未执行测试'},layout:['instruction.md','task.toml','environment/Dockerfile','solution/solve.sh','tests/test.sh','manifest.json']},
      knowledge:{task:{task_id:'DEMO-DOC-001',question:'核对跨文档的口径变化，并定位结论依据',inputs:['经营分析摘要（示意）','口径与附注（示意）'],expected_artifact:{answer:'结论与口径说明',evidence:['文档标识','页面 / 片段位置']}},rubric:{type:'evidence_and_artifact_rubric',criteria:[{id:'evidence',criterion:'引用的位置能够支持结论'},{id:'consistency',criterion:'区分不同文件的定义与口径'},{id:'artifact',criterion:'满足明确的产物要求'}],weights:'项目确认'},layout:['tasks.jsonl','documents/','references/','rubrics/','manifest.json']},
      science:{task:{task_id:'DEMO-SCIENCE-001',problem:'读取专业图表，并依据领域规则推断目标参数',inputs:['图表（示意）','领域假设','边界条件'],expected_artifact:['目标读数','专业推理','最终结果']},rubric:{type:'numeric_and_domain_verification',criteria:['读数对应正确曲线与区域','领域假设与计算规则一致','结果位于约定容差范围'],absolute_tolerance:null,relative_tolerance:null},layout:['problems.jsonl','figures/','references/','verifiers/','manifest.json']},
      custom:{task:{record_id:'DEMO-ENTITY-A017',context:'脱敏业务主体的连续状态',events:[{time:'T1',state:'初始状态'},{time:'T2',state:'材料与需求更新'},{time:'T3',state:'执行结果与反馈'}],expected_artifact:['按时间组织的事件链','状态关系','关联证据']},rubric:{type:'temporal_and_entity_validation',checks:['实体标识一致','时间顺序和状态变化一致','关联材料与对应事件匹配'],time_boundary:'项目确认'},layout:['records.jsonl','context/','linked_artifacts/','validation/','manifest.json']}
    };
    const v=variants[group];
    return[
      {id:'task',name:'task.json',label:'任务规格',content:JSON.stringify(v.task,null,2)},
      {id:'rubric',name:'verification.json',label:'评分与验证',content:JSON.stringify(v.rubric,null,2)},
      {id:'manifest',name:'manifest.json',label:'包与版本',content:JSON.stringify({...common,proposed_files:v.layout},null,2)}
    ];
  }
  root.AxisXEngineering={profileFor,specFor,qualityMethods,artifactsFor};
})(globalThis);
