import React,{useState} from 'react';
import {Icon} from './Interface';
import {recoverRecords,linearFit,eulerTrace,responseDb,shutdownModel} from './verification';
const say=(l,z,e)=>l==='zh'?z:e;
const fixed=(n,d=4)=>Number(n).toFixed(d);
function CheckRows({rows,lang}){return <ul className="vx-checks">{rows.map(([label,pass,detail])=><li key={label} data-check={pass?'pass':'review'}><span className={pass?'vx-pass':'vx-review'}>{pass?<Icon name="check" size={14}/>:<span aria-hidden="true">!</span>}</span><div><strong>{label}</strong><small>{detail}</small></div><b>{pass?say(lang,'满足','PASS'):say(lang,'需检查','REVIEW')}</b></li>)}</ul>;}
function Values({items}){return <dl className="vx-values">{items.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;}
function Plot({series,label}){
 const all=series.flatMap(s=>s.points),xMax=Math.max(...all.map(p=>p[0]),.01),yMax=Math.max(...all.map(p=>p[1]),1),yMin=Math.min(...all.map(p=>p[1]),0),height=146,width=460;
 const xy=([x,y])=>[36+x/xMax*(width-55),18+(yMax-y)/(yMax-yMin)*(height-40)];
 return <figure className="vx-plot"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}><title>{label}</title>{[0,.5,1].map(t=><g key={t}><line x1="36" x2="444" y1={18+t*106} y2={18+t*106} stroke="#e5ebf3"/><text x="28" y={22+t*106} textAnchor="end">{(yMax-t*(yMax-yMin)).toFixed(1)}</text></g>)}{series.map((s,i)=><g key={s.name}><polyline points={s.points.map(p=>xy(p).join(',')).join(' ')} fill="none" stroke={i?'#8c9eb7':'#2964de'} strokeWidth={i?1.5:2.5} strokeDasharray={i?'4 4':undefined}/>{!i&&s.points.map((p,k)=><circle key={k} cx={xy(p)[0]} cy={xy(p)[1]} r="3" fill="#2964de" stroke="white" strokeWidth="1"/>)}</g>)}<text x="36" y="143">0</text><text x="442" y="143" textAnchor="end">{xMax.toFixed(1)}</text></svg><figcaption>{series.map((s,i)=><span key={s.name}><i style={{background:i?'#8c9eb7':'#2964de'}}/>{s.name}</span>)}</figcaption></figure>;
}
const originalRecords='{"id":"r1","parent":null}\n{"id":"r2","parent":"r1"}\n{"id":"r3"';
export function ProductVerifier({id,lang='zh'}) {
 const [revenue,setRevenue]=useState(150),[records,setRecords]=useState(originalRecords),[noisy,setNoisy]=useState(false),[answer,setAnswer]=useState(-20.04),[h,setH]=useState(.2);
 const reset=()=>{setRevenue(150);setRecords(originalRecords);setNoisy(false);setAnswer(-20.04);setH(.2);};
 let controls,body,title;
 if(id==='ale'){
  const total=220+revenue,margin=total-222,growth=(revenue/100-1)*100;
  title=say(lang,'工作文件之间，数字必须一致。','Numbers must agree across the delivered files.');
  controls=<label className="vx-range">{say(lang,'试调 M3 收入（示意单位）','Adjust M3 revenue (illustrative units)')}<output>{revenue}</output><input aria-label={say(lang,'M3 收入','M3 revenue')} type="range" min="80" max="220" step="5" value={revenue} onChange={e=>setRevenue(+e.target.value)}/></label>;
  body=<><Values items={[[say(lang,'三个月收入','Total revenue'),total],[say(lang,'三个月毛利','Total gross profit'),margin],[say(lang,'M1 → M3 收入变化','M1 → M3 revenue change'),fixed(growth,1)+'%']]}/><div className="vx-report"><span>{say(lang,'报告 / 计算摘要','REPORT / CALCULATED EXCERPT')}</span><p>{say(lang,`三个月收入合计 ${total}，成本合计 222，毛利 ${margin}。M3 相比 M1 收入变化 ${fixed(growth,1)}%。`,`Three-month revenue totals ${total}, costs total 222 and gross profit is ${margin}. M3 revenue changes ${fixed(growth,1)}% from M1.`)}</p></div><CheckRows lang={lang} rows={[[say(lang,'表格与报告同一口径','Shared table/report definitions'),true,'M1 = 100 · M2 = 120 · M3 = '+revenue],[say(lang,'毛利计算可复算','Reproducible gross-profit calculation'),true,`${total} − 222 = ${margin}`]]}/></>;
 }else if(id==='terminal-3'){
  const r=recoverRecords(records);title=say(lang,'恢复完整记录，隔离损坏行。','Recover complete records. Isolate damaged lines.');
  controls=<label className="vx-editor">damaged_records.jsonl<textarea aria-label={say(lang,'JSONL 示意输入','Illustrative JSONL input')} spellCheck="false" maxLength={4000} value={records} onChange={e=>setRecords(e.target.value)}/></label>;
  body=<><Values items={[[say(lang,'恢复记录','Recovered records'),r.records.length],[say(lang,'隔离行','Isolated lines'),r.rejected.length],[say(lang,'异常行号','Rejected line numbers'),r.rejected.join(', ')||'—']]}/><pre className="vx-json">{JSON.stringify({records:r.records,rejected_lines:r.rejected},null,2)}</pre><CheckRows lang={lang} rows={[[say(lang,'记录标识唯一','Unique record identifiers'),r.unique,say(lang,'对可恢复记录检查重复 id。','Duplicate IDs are checked in recovered records.')],[say(lang,'父子关系有效','Valid parent relationships'),r.linked,say(lang,'父记录须存在；不补造缺失字段。','Parents must exist; missing fields are not invented.')]]}/></>;
 }else if(id==='terminal-science'){
  const points=noisy?[[0,1.1],[1,2.9],[2,5.15],[3,6.85]]:[[0,1],[1,3],[2,5],[3,7]],r=linearFit(points);
  title=say(lang,'参数、残差和领域约束分开检查。','Inspect parameters, residuals and domain constraints.');
  controls=<div className="vx-options">{[[false,say(lang,'原始示意观测','Original observations')],[true,say(lang,'加入示意扰动','With illustrative noise')]].map(([v,label])=><button key={String(v)} aria-pressed={noisy===v} onClick={()=>setNoisy(v)}>{label}</button>)}</div>;
  body=<><Plot label={say(lang,'观测与最小二乘拟合','Observations and least-squares fit')} series={[{name:say(lang,'观测','Observed'),points},{name:say(lang,'拟合','Fit'),points:points.map(([x])=>[x,r.a*x+r.b])}]}/><Values items={[[say(lang,'斜率 a','Slope a'),fixed(r.a)],[say(lang,'截距 b','Intercept b'),fixed(r.b)],[say(lang,'残差平方和','Residual sum of squares'),fixed(r.residual)]]}/><CheckRows lang={lang} rows={[[say(lang,'领域约束 a ≥ 0','Domain constraint a ≥ 0'),r.a>=0,say(lang,'检查领域约束，独立于拟合误差。','Domain constraints are checked separately from fit error.')]]}/></>;
 }else if(id==='chartography'){
  const ref=responseDb(10),error=Math.abs(answer-ref),tolerance=.1;
  title=say(lang,'读数需要规则，也需要容差。','Readings need a rule and an error tolerance.');
  controls=<label className="vx-range">{say(lang,'频率比为 10 时，你的读数 / dB','Your reading at frequency ratio 10 / dB')}<output>{fixed(answer,2)}</output><input aria-label={say(lang,'图表读数','Chart reading')} type="range" min="-22" max="-18" step="0.01" value={answer} onChange={e=>setAnswer(+e.target.value)}/></label>;
  body=<><div className="vx-formula">A(f) = −10 log₁₀(1 + f²)<small>{say(lang,'f 为归一化频率比；本例仅说明验收计算。','f is a normalized frequency ratio; this illustrates acceptance calculations.')}</small></div><Values items={[[say(lang,'公式参考 / dB','Formula reference / dB'),fixed(ref)],[say(lang,'绝对误差 / dB','Absolute error / dB'),fixed(error)],[say(lang,'示意容差 / dB','Illustrative tolerance / dB'),'±0.10']]}/><CheckRows lang={lang} rows={[[say(lang,'读数处于示意容差内','Reading is within the illustrative tolerance'),error<=tolerance,`${fixed(answer,2)} vs ${fixed(ref)} dB`]]}/><p className="vx-footnote">{say(lang,'0.10 dB 为交互演示设定；真实任务容差由专家按图表校准。','0.10 dB is a demo setting. Experts calibrate actual tolerances per chart.')}</p></>;
 }else if(id==='scicode'){
  const points=eulerTrace(h,5),last=points.at(-1)[1],exact=Math.exp(-5*h);
  title=say(lang,'实现正确性与数值误差分别判断。','Separate implementation correctness from numerical error.');
  controls=<label className="vx-range">{say(lang,'步长 h · 保留 5 个递推步骤','Step size h · 5 recurrence steps')}<output>{fixed(h,2)}</output><input aria-label={say(lang,'Euler 步长','Euler step size')} type="range" min=".05" max=".4" step=".05" value={h} onChange={e=>setH(+e.target.value)}/></label>;
  body=<><Plot label={say(lang,'Euler 离散轨迹与连续理论解','Euler trajectory and continuous solution')} series={[{name:'Euler',points},{name:'exp(−t)',points:points.map(([t])=>[t,Math.exp(-t)])}]}/><Values items={[[say(lang,'第 5 步离散值','Discrete value at step 5'),fixed(last,6)],[say(lang,'连续理论值','Continuous value'),fixed(exact,6)],[say(lang,'两者差值','Absolute difference'),fixed(Math.abs(last-exact),6)]]}/><CheckRows lang={lang} rows={[[say(lang,'包含初始点和 5 步输出','Initial point plus 5 outputs'),points.length===6,'yₙ₊₁ = yₙ(1 − h) · y₀ = 1']]}/><p className="vx-footnote">{say(lang,'这里执行公式计算，不执行上传代码。真实实现按指定离散方法核验。','This computes the formula, not uploaded code. Actual implementations are checked against the specified discrete method.')}</p></>;
 }else return null;
 return <section className="vx-desk" data-verifier={id}><header><span className="vx-led"/>{say(lang,'交互核验台','INTERACTIVE VERIFICATION')}<small>{say(lang,'浏览器内示例计算','LOCAL EXAMPLE CALCULATION')}</small></header><div className="vx-body"><h3>{title}</h3>{controls}<div className="vx-result" aria-live="polite">{body}</div><button className="vx-reset" onClick={reset}>{say(lang,'恢复原始示例','Reset example')} ↺</button></div></section>;
}

export function WorkflowReview({demoId,lang,traceMode,onTraceMode}) {
 const [threshold,setThreshold]=useState(1.1),[population,setPopulation]=useState('bounded'),[awaitCancellation,setAwaitCancellation]=useState(true),[clearRegistry,setClearRegistry]=useState(true);
 let controls,rows,context;
 if(demoId==='finance'){
  controls=<label className="vx-range">{say(lang,'示意政策阈值','Illustrative policy threshold')}<output>{fixed(threshold,2)}×</output><input aria-label={say(lang,'政策阈值','Policy threshold')} type="range" min=".7" max="1.3" step=".05" value={threshold} onChange={e=>setThreshold(+e.target.value)}/></label>;
  context=say(lang,'示例覆盖率为 0.82×。调整政策阈值，观察同一证据何时触发关注条件。','The illustrative coverage ratio is 0.82×. Change the policy threshold to see when the same evidence triggers review.');
  rows=[[say(lang,'覆盖率达到当前阈值','Coverage meets the current threshold'),.82>=threshold,`E07 · 0.82× / ${fixed(threshold,2)}×`],[say(lang,'结论保留原始来源','Conclusion retains its source'),true,'E07 · R4.1']];
 }else if(demoId==='medical'){
  controls=<div className="vx-options">{[['bounded',say(lang,'限定成人样本','Bounded adult sample')],['general',say(lang,'外推全部人群','Generalize to everyone')]].map(([v,l])=><button key={v} aria-pressed={population===v} onClick={()=>setPopulation(v)}>{l}</button>)}</div>;
  context=say(lang,'虚构材料仅覆盖限定成人样本。比较结论范围是否超出了来源支持的范围。','The fictional source only covers a bounded adult sample. Compare the claim with the scope supported by the source.');
  rows=[[say(lang,'结论人群与来源一致','Claim population matches the source'),population==='bounded','PICO · 18–65'],[say(lang,'超范围表述已被拦截','Over-generalization is avoided'),population==='bounded',say(lang,'不据此提供诊断或治疗建议。','No diagnosis or treatment advice is provided.')]];
 }else if(demoId==='agent'){
  controls=<div className="vx-options">{[['original',say(lang,'原始路径','Original path')],['corrected',say(lang,'修正路径','Corrected path')]].map(([v,l])=><button key={v} aria-pressed={traceMode===v} onClick={()=>onTraceMode(v)}>{l}</button>)}</div>;
  context=say(lang,'工单条件为 EU / ENTERPRISE / BILLING。修正路径在路由前检查合同等级。','The ticket is EU / ENTERPRISE / BILLING. The corrected path checks contract tier before routing.');
  rows=[[say(lang,'路由前读取合同等级','Contract tier checked before routing'),traceMode==='corrected',traceMode==='corrected'?'validate_tier(ENTERPRISE)':'route_to(GENERAL-EU)'],[say(lang,'首次路由命中目标队列','First route reaches the target queue'),traceMode==='corrected','ENT-BILLING-EU'],[say(lang,'最终状态满足目标','Final state reaches the goal'),true,say(lang,'原路径经过恢复也到达目标；过程与结果分开评价。','The original path recovers to the goal; process and outcome are evaluated separately.')]];
 }else{
  const r=shutdownModel({awaitCancellation,clearRegistry});
  controls=<div className="vx-toggles"><label><input type="checkbox" checked={awaitCancellation} onChange={e=>setAwaitCancellation(e.target.checked)}/>{say(lang,'等待取消完成，再关闭服务','Await cancellation before closing')}</label><label><input type="checkbox" checked={clearRegistry} onChange={e=>setClearRegistry(e.target.checked)}/>{say(lang,'清理 Registry 注册记录','Clear registry entries')}</label></div>;
  context=say(lang,'用 3 个虚构任务模拟关闭条件。取消等待与清理注册记录是不同检查项。','Model shutdown conditions for 3 fictional tasks. Awaiting cancellation and clearing registry entries are separate checks.');
  rows=[[say(lang,'活动任务已结束','Active tasks have ended'),r.active===0,`${r.active} active`],[say(lang,'注册记录已清理','Registry entries cleared'),r.registered===0,`${r.registered} registered`],[say(lang,'两项关闭条件均满足','Both shutdown conditions hold'),r.ordered,say(lang,'规则模拟；不运行仓库代码或 CI。','Rule simulation; no repository code or CI is executed.')]];
 }
 return <section className="vx-review-desk"><div><p className="ax-kicker">INSPECT THE ACCEPTANCE RULE</p><h2>{say(lang,'改变一个条件，看看验收如何变化。','Change a condition. Inspect the acceptance result.')}</h2><p>{context}</p><small>{say(lang,'本地规则演示 · 与上方虚构工作流对应','LOCAL RULE DEMO · MATCHES THE FICTIONAL WORKFLOW ABOVE')}</small></div><div className="vx-review-workspace">{controls}<CheckRows lang={lang} rows={rows}/></div></section>;
}
