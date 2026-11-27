import React,{useEffect,useRef,useState} from 'react';
import {Icon,ProgressiveImage} from './Interface';
import {AgentFlow} from './BrandExperience';
import {usePlayback} from './motion-tools';
import {FUTURE} from './content';
const BASE=(import.meta.env.BASE_URL||'/').replace(/\/$/,'');
const say=(lang,zh,en)=>lang==='zh'?zh:en;
function PageLink({route,to,children,className=''}){return <a className={className} href={`${BASE}/${route.lang}${to}`} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();const [path,anchor]=to.split('#');route.navigate(path,route.lang,{anchor});}}>{children}<Icon name="arrow"/></a>;}

export function NebulaBanner({lang}){
 const canvas=useRef(null),[paused,setPaused]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const preference=()=>{if(media.matches)setPaused(true);};preference();media.addEventListener?.('change',preference);
  return()=>media.removeEventListener?.('change',preference);
 },[]);
 useEffect(()=>{
  if(!canvas.current||typeof window.CanvasRenderingContext2D==='undefined')return;
  const element=canvas.current,ctx=element.getContext('2d');if(!ctx)return;
  let frame=0,visible=true,width=0,height=0,last=0,phase=0;
  const resize=()=>{const bounds=element.getBoundingClientRect();width=bounds.width;height=bounds.height;const ratio=Math.min(window.devicePixelRatio||1,2);element.width=width*ratio;element.height=height*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);};
  resize();let observer=null;
  const draw=time=>{
   frame=0;if(!visible||document.hidden)return;
   if(time-last>32){phase+=paused?0:.004;last=time;ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
    const count=width<650?140:300;
    for(let i=0;i<count;i++){
     const a=(i*.61803398875%1)*Math.PI,depth=.65+((i*37%101)/101)*.35;
     const drift=paused?0:Math.sin(phase*1.6+i*.21)*.016;
     const x=width*.5+Math.cos(a+drift)*width*.52*depth;
     const y=height*.99-Math.sin(a+drift)*height*.53*depth+Math.sin(i*.73+phase)*9;
     ctx.beginPath();ctx.fillStyle=`rgba(${i%3?135:220},${i%3?190:235},255,${.2+(.5+.5*Math.sin(phase+i))*.5})`;ctx.arc(x,y,i%11===0?1.8:.65,0,Math.PI*2);ctx.fill();
    }
   }
   if(!paused)frame=requestAnimationFrame(draw);
  };
  const start=()=>{if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);};
  observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{resize();last=0;start();});observer?.observe(element);
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else start();};document.addEventListener('visibilitychange',visibility);
  const intersection=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0;}});intersection?.observe(element);start();
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();intersection?.disconnect();document.removeEventListener('visibilitychange',visibility);};
 },[paused]);
 return <section className={`hz-banner ${paused?'is-paused':''}`}><ProgressiveImage priority src="/visuals/axisx-nebula-v22.png" alt=""/><canvas ref={canvas} aria-hidden="true"/><div className="hz-banner-copy"><p>{say(lang,'AxisX · 未来数据研究','AxisX · The next data frontier')}</p><h1>HI, DATA<span>.</span></h1><h2>{say(lang,'下一种智能，从下一种数据开始。','The next intelligence starts with the next data.')}</h2><p>{say(lang,'跨越时间，连接智能体，让专业判断成为可验证的行动。','Across time. Between agents. From expert judgment to verifiable action.')}</p><a href="#future-directions">{say(lang,'探索未来方向','Explore the directions')}<Icon name="arrow"/></a></div><button className="hz-motion-toggle" aria-pressed={paused} onClick={()=>setPaused(p=>!p)}><Icon name={paused?'play':'pause'} size={14}/>{say(lang,paused?'播放星云':'暂停星云',paused?'Play nebula':'Pause nebula')}</button><span className="hz-signature" aria-hidden="true">AXISX / RESEARCH IN MOTION</span></section>;
}

export function FutureVisionPage({route}){
 const lang=route.lang,t=FUTURE[lang];
 const fields=lang==='zh'?[
 ['长期状态与记忆','模型需要在信息持续更新的环境中，记住谁知道什么、哪个版本有效，以及结论为何改变。','时点问答 · 状态修正 · 证据追踪','/edge#lifelong'],
 ['智能体之间的协作','从一个智能体完成任务，走向多个智能体交换约束、交接材料、复核产物并处理异常。','任务委派 · 权限边界 · 失败恢复','/edge#a2a-research'],
 ['持续更新的评测','把模型失败拆成可复现的任务，再用新的参考、环境和验证器，检查下一次迭代是否真正解决问题。','失败归因 · 任务变体 · 版本回归','/edge']
 ]:[
 ['Longitudinal state & memory','In changing environments, a model must retain who knows what, which version applies, and why a conclusion changes.','Time-scoped questions · State revision · Evidence lineage','/edge#lifelong'],
 ['Collaboration between agents','Move from individual execution to agents exchanging constraints, handing off evidence, reviewing artifacts and recovering from failure.','Delegation · Access boundaries · Recovery','/edge#a2a-research'],
 ['Continuously renewed evaluation','Turn model failures into reproducible tasks. Use new references, environments and verifiers to check whether the next iteration resolves them.','Failure analysis · Task variants · Regression','/edge']
 ];
 return <main className="hz-future"><NebulaBanner lang={lang}/><section className="hz-intro ax-container" id="future-directions"><div><h2>{say(lang,'我们研究的，\n是模型下一步要完成的工作。','We study the work\nmodels need to do next.')}</h2><p>{say(lang,'数据的价值，来自它能否暴露真实能力边界。AxisX 将专家判断、任务环境与可执行验证连接起来，让每一次研究都能落到具体的训练与评测问题。','Useful data exposes a real capability boundary. AxisX connects expert judgment, task environments and executable verification, grounding research in concrete training and evaluation problems.')}</p></div><div className="hz-glass-statement"><span>AxisX</span><p>{say(lang,'发现边界。构造任务。验证进步。','Find the boundary. Build the task. Verify progress.')}</p><PageLink route={route} to="/edge">{say(lang,'走进 AxisEdge 未来数据实验室','Inside AxisEdge Future Data Lab')}</PageLink></div></section>
 <section className="hz-directions ax-container">{fields.map(([title,body,scope,to])=><article key={title}><div><h2>{title}</h2><p>{body}</p><span>{scope}</span></div><PageLink route={route} to={to}>{say(lang,'查看研究样例','Explore the research')}</PageLink></article>)}</section>
 <section className="hz-path ax-container"><div className="hz-section-heading"><h2>{say(lang,'把研究，变成持续演进的能力。','Turn research into an evolving capability.')}</h2><p>{say(lang,'从当下的交付记录，到持续更新的挑战集与模型反馈。','From delivery records today to maintained challenge sets and model feedback.')}</p></div><div className="hz-horizons">{t.horizons.map(item=><article key={item.no}><span>{item.phase}</span><h3>{item.title}</h3><p>{item.body}</p><ul>{item.items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div></section>
 <section className="hz-focus ax-container"><h2>{say(lang,'研究覆盖，从科学推理到复杂执行。','From scientific reasoning to complex execution.')}</h2><div>{t.bets.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section className="hz-closing ax-container"><div><h2>{say(lang,'下一批数据，\n从你的能力目标开始。','The next dataset starts\nwith your capability goal.')}</h2><p>{say(lang,'告诉我们现有评测没有覆盖的问题，一起定义值得构建的新任务。','Share the gaps your existing evaluations miss. Define the next task worth building with us.')}</p></div><PageLink route={route} to="/contact" className="ax-primary">{say(lang,'讨论研究合作','Discuss research collaboration')}</PageLink></section></main>;
}

const A2A_SCENARIOS={
 normal:{zh:'正常交接',en:'Normal handoff',events:[['planner','submitted','提交研究任务','Submit research task'],['researcher','working','按授权范围查找证据','Retrieve evidence in scope'],['researcher','working','返回证据包及来源引用','Return evidence and source references'],['reviewer','completed','核对版本后接受产物','Accept after version review']]},
 timeout:{zh:'超时恢复',en:'Timeout recovery',events:[['planner','submitted','提交研究任务','Submit research task'],['researcher','working','等待远端响应','Await the remote response'],['planner','working','重试前核对已有任务状态','Inspect task state before retrying'],['reviewer','completed','按产物标识去重并继续','Deduplicate by artifact ID and continue']]},
 mismatch:{zh:'证据版本冲突',en:'Evidence mismatch',events:[['planner','submitted','明确当前证据版本为 v2','Require evidence version v2'],['researcher','working','收到旧版证据包 v1','Receive evidence package v1'],['reviewer','input-required','请求版本澄清与补充来源','Request version clarification'],['reviewer','input-required','等待匹配证据后再验收','Await matching evidence before acceptance']]}
};
export function A2AWorkbench({lang}){
 const [scenario,setScenario]=useState('normal'),[step,setStep]=useState(0),[verified,setVerified]=useState(false),[evidence,setEvidence]=useState('v2'),[playing,setPlaying]=useState(false),flowRef=useRef(null);
 const {reduced:flowReduced}=usePlayback(flowRef,playing,()=>{if(step>=2)setPlaying(false);setStep(Math.min(3,step+1));},1800);
 const data=A2A_SCENARIOS[scenario],current=data.events[step],accepted=verified&&evidence==='v2';
 const choose=id=>{setPlaying(false);setScenario(id);setStep(0);setVerified(false);setEvidence(id==='mismatch'?'v1':'v2');};
 const labels={planner:say(lang,'任务规划','Planner'),researcher:say(lang,'证据研究','Researcher'),reviewer:say(lang,'产物复核','Reviewer')};
 const stateLabels={submitted:say(lang,'已提交','Submitted'),working:say(lang,'进行中','Working'),'input-required':say(lang,'需要补充输入','Input required'),completed:say(lang,'已完成','Completed')};
 const inspect=()=>setVerified(true);
 const download=()=>{const payload={sample:'Axis Edge A2A-001',type:'browser-research-prototype',scenario,contextId:'ctx-demo-001',taskId:'task-demo-001',artifactId:'evidence-demo-001',expectedVersion:'v2',suppliedVersion:evidence,validation:verified?(accepted?'accepted':'version-mismatch'):'not-checked',trace:data.events.map(([agent,state,zh,en])=>({agent,state,event:lang==='zh'?zh:en}))};const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='AxisX-A2A-001-research-sample.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return <div ref={flowRef} className="a2a-workbench" data-a2a-workbench><header><div><span className="a2a-app-mark" aria-hidden="true">X</span><strong>Axis Edge</strong><span>{say(lang,'协作轨迹工作台','Collaboration trace studio')}</span></div><small>{say(lang,'浏览器研究样例','Browser research prototype')}</small></header><div className="a2a-scenarios" role="group" aria-label={say(lang,'A2A 场景','A2A scenario')}>{Object.entries(A2A_SCENARIOS).map(([id,s])=><button key={id} aria-pressed={id===scenario} onClick={()=>choose(id)}>{say(lang,s.zh,s.en)}</button>)}</div><AgentFlow lang={lang} actor={current[0]} step={step} playing={playing} onPlay={()=>{if(flowReduced){setStep(3);setPlaying(false);return;}if(!playing&&step===3)setStep(0);setPlaying(p=>!p);}}/><div className="a2a-layout"><section className="a2a-trace"><div className="a2a-panel-title"><h3>{say(lang,'任务轨迹','Task trace')}</h3><span>{step+1} / {data.events.length}</span></div><div className="a2a-actors">{Object.entries(labels).map(([id,label])=><span className={current[0]===id?'active':''} key={id}><i/>{label}</span>)}</div><ol>{data.events.map(([actor,state,zh,en],i)=><li key={i}><button className={i===step?'active':''} aria-current={i===step?'step':undefined} onClick={()=>{setPlaying(false);setStep(i);}}><span className="a2a-event-index">{String(i+1).padStart(2,'0')}</span><span><strong>{say(lang,zh,en)}</strong><small>{labels[actor]} · {stateLabels[state]}</small></span><Icon name={i<step?'check':'arrow'} size={15}/></button></li>)}</ol><div className="a2a-step-controls"><button disabled={step===0} onClick={()=>{setPlaying(false);setStep(x=>x-1);}}>{say(lang,'上一步','Previous')}</button><button disabled={step===data.events.length-1} onClick={()=>{setPlaying(false);setStep(x=>x+1);}}>{say(lang,'下一步','Next')}<Icon name="arrow" size={15}/></button></div></section><section className="a2a-inspector"><div className="a2a-panel-title"><h3>{say(lang,'交接验收','Handoff acceptance')}</h3><span>A2A-001</span></div><p>{say(lang,'复核代理要求 v2 证据包。更换收到的版本，检查交接是否满足任务约定。','The reviewer requires evidence package v2. Change the received version and check whether the handoff meets the task contract.')}</p><dl><div><dt>{say(lang,'任务上下文','Task context')}</dt><dd>ctx-demo-001</dd></div><div><dt>{say(lang,'交付产物','Artifact')}</dt><dd>evidence_pack.json</dd></div><div><dt>{say(lang,'预期版本','Expected version')}</dt><dd>v2</dd></div></dl><label>{say(lang,'收到的证据版本','Received evidence version')}<select aria-label={say(lang,'A2A 证据版本','A2A evidence version')} value={evidence} onChange={e=>{setEvidence(e.target.value);setVerified(false);}}><option value="v1">v1</option><option value="v2">v2</option></select></label><button className="ax-primary" onClick={inspect}>{say(lang,'核验交接','Check handoff')}<Icon name="check" size={16}/></button><output role="status" className={verified?(accepted?'a2a-ok':'a2a-wait'):''}>{verified?say(lang,accepted?'版本匹配，可进入后续验收。':'版本不匹配，需补充证据。',accepted?'Version matches. Proceed to further acceptance checks.':'Version mismatch. Request updated evidence.'):say(lang,'等待核验','Awaiting check')}</output><button className="a2a-download" onClick={download}>{say(lang,'下载此研究样例','Download this research sample')}<Icon name="download" size={16}/></button></section></div></div>;
}

export function A2AResearch({route}){
 const lang=route.lang;
 const axes=lang==='zh'?[
 ['任务契约','记录目标、角色、输入约束与完成条件，让委派任务可以被另一智能体正确接手。'],['交接证据','把来源、版本、任务标识与交付产物一起保留，研究多次转交后信息是否仍然可靠。'],['异常恢复','构造超时、重复响应、缺少输入和版本冲突，检查系统能否澄清、重试或安全停止。'],['端到端验收','分别检查局部产物质量、协作过程与最终目标，避免把一次成功调用当成整个任务成功。']
 ]:[['Task contracts','Retain goals, roles, input constraints and completion conditions so another agent can take over the delegated work.'],['Handoff evidence','Preserve sources, versions, task identifiers and artifacts to examine reliability across repeated handoffs.'],['Recovery behavior','Introduce timeouts, repeated responses, missing inputs and version conflicts; inspect clarification, retry and stopping behavior.'],['End-to-end acceptance','Check local artifact quality, collaboration and the final goal separately. A successful call alone does not establish task success.']];
 return <section className="a2a-research ax-container" id="a2a-research"><div className="a2a-heading"><div><span className="a2a-sample-label">A2A-001 · {say(lang,'研究样例','Research sample')}</span><h2>{say(lang,'让智能体之间的协作，\n成为可研究的数据。','Make collaboration\nbetween agents inspectable.')}</h2></div><p>{say(lang,'一个智能体的正确答案，不保证多个智能体能完成同一件事。我们将任务委派、信息边界、证据交接和异常恢复组织成可检查的协作轨迹。','One agent’s correct answer does not guarantee that a team completes the work. We organize delegation, information boundaries, evidence handoffs and recovery into inspectable collaboration traces.')}</p></div><div className="a2a-scope"><span><b>3</b>{say(lang,'类协作角色','agent roles')}</span><span><b>3</b>{say(lang,'种演示场景','demo scenarios')}</span><span><b>4</b>{say(lang,'个研究维度','research dimensions')}</span><p>{say(lang,'本页样例的设计范围','Scope of the sample on this page')}</p></div><figure className="a2a-concept"><ProgressiveImage src="/research/a2a-studio-v22.png" alt={say(lang,'Axis Edge A2A 研究工作台概念界面','Axis Edge A2A research studio interface concept')}/><figcaption>{say(lang,'A2A 研究工作台 · 界面概念','A2A Research Studio · Interface concept')}</figcaption></figure><A2AWorkbench lang={lang}/><div className="a2a-research-axes">{axes.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><div className="a2a-delivery"><h3>{say(lang,'从一次协作，形成一组研究材料。','From a collaboration to a research package.')}</h3><p>{say(lang,'场景规格、代理能力描述、交互轨迹、产物引用、故障注入条件和验收规则共同组成样例包。公开演示聚焦版本交接；更多任务可按目标能力扩展。','Scenario specifications, agent capability descriptions, interaction traces, artifact references, fault conditions and acceptance rules form the sample package. The public demo focuses on version handoff; further tasks can be scoped around target capabilities.')}</p><a href="https://a2a-protocol.org/latest/topics/key-concepts/" target="_blank" rel="noreferrer">{say(lang,'协议研究参考：A2A 官方文档','Protocol reference: official A2A documentation')}<Icon name="arrow" size={16}/></a></div></section>;
}
