import React,{useState} from 'react';
import {Icon} from './Interface';
import {assetUrl} from './asset-path';
import {evidenceFixtures,checkEvidence} from './evidence-checks';
export function EvidenceStudio({lang='zh'}){
 const zh=lang==='zh',l=zh?0:1,[index,setIndex]=useState(0),[stage,setStage]=useState(0),f=evidenceFixtures[index];
 const initial=fixture=>({value:String(fixture.expected),version:fixture.version,linked:true});
 const [draft,setDraft]=useState(()=>initial(evidenceFixtures[0]));
 const report=checkEvidence(f,draft),passed=report.checks.filter(c=>c.ok).length;
 const t=(z,e)=>zh?z:e;
 function choose(i){setIndex(i);setDraft(initial(evidenceFixtures[i]));setStage(0)}
 function download(){const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`AxisX-${f.id}-illustrative-check.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const records=[f.source,{source_ref:draft.linked?f.file:null,source_version:draft.version,answer:draft.value},report.checks.map(({id,ok})=>({check:id,passed:ok}))];
 return <section className="ev-studio ax-container" id="evidence-studio" aria-labelledby="ev-title">
  <header className="ev-intro"><div><span className="ax-kicker">AXISX / EVIDENCE ENGINE</span><h2 id="ev-title">{t('让技术能力，','Technical depth.')}<br/>{t('经得起一次改动。','Test it with a change.')}</h2></div><p>{t('修改一项结果、切换引用版本，或断开来源关联。看看这份交付能否通过同一组检查。','Change a result, switch the cited version or disconnect its source. See whether the delivery still passes the same checks.')}</p></header>
  <div className="ev-layout"><aside className="ev-select"><span>{t('选择任务','SELECT A TASK')}</span>{evidenceFixtures.map((item,i)=><button type="button" key={item.id} aria-pressed={i===index} onClick={()=>choose(i)}><small>0{i+1}</small><strong>{item.label[l]}</strong><Icon name="arrow" size={17}/></button>)}<p>{t('可交互的方法示例。检查在浏览器中根据你的输入计算。','Interactive method examples. Checks are computed in your browser from your inputs.')}</p><a href={assetUrl('/'+lang+'/work/'+f.slug)}>{t('查看对应案例','Explore this case')} ↗</a></aside>
  <div className="ev-console"><header><span><i/> {f.id} / {t('核验工作区','VERIFICATION WORKSPACE')}</span><small>{t('示例数据','ILLUSTRATIVE DATA')}</small></header>
   <div className="ev-console-title"><h3>{f.title[l]}</h3><p>{f.rule[l]}</p></div>
   <nav className="ev-lineage" aria-label={t('检查数据链路','Inspect the data lineage')}>{[t('来源材料','Source'),t('参考结果','Reference'),t('核验记录','Checks')].map((label,i)=><React.Fragment key={label}>{i>0&&<span className={'ev-wire '+(!report.accepted&&i===2?'has-issue':'')} aria-hidden="true"/>}<button type="button" aria-pressed={stage===i} onClick={()=>setStage(i)}><small>0{i+1}</small>{label}<Icon name={i===2?(report.accepted?'check':'close'):'layers'} size={15}/></button></React.Fragment>)}</nav>
   <div className="ev-inspector"><div className="ev-code"><small>{[f.file,'reference_output.json','check_results.json'][stage]}</small><pre key={f.id+stage}>{JSON.stringify(records[stage],null,2)}</pre></div><div className="ev-controls"><label htmlFor="ev-value">{t('修改参考结果','Edit the reference result')}<span><input id="ev-value" type="number" step="any" value={draft.value} onChange={e=>setDraft({...draft,value:e.target.value})}/><small>{f.unit[l]}</small></span></label><label htmlFor="ev-version">{t('引用的来源版本','Cited source version')}<select id="ev-version" value={draft.version} onChange={e=>setDraft({...draft,version:e.target.value})}><option value={f.version}>{f.version} — {t('当前版本','Current')}</option><option value="previous">{t('先前版本','Previous version')}</option></select></label><label className="ev-link-toggle"><input type="checkbox" checked={draft.linked} onChange={e=>setDraft({...draft,linked:e.target.checked})}/>{t('保留来源关联','Keep source linked')}</label><button type="button" className="ev-reset" onClick={()=>setDraft(initial(f))}>{t('恢复参考输入','Restore reference inputs')} ↺</button></div></div>
   <div className="ev-results" aria-live="polite" aria-atomic="true"><div className={'ev-verdict '+(report.accepted?'is-pass':'needs-review')}><span>{passed} / 3</span><strong>{report.accepted?t('检查通过','Checks passed'):t('需要复核','Review required')}</strong><small>{t('本算例检查项','Example checks')}</small></div><ul>{report.checks.map(c=><li key={c.id} data-pass={c.ok}><Icon name={c.ok?'check':'close'} size={15}/><strong>{c.label[l]}</strong><code>{c.detail}</code></li>)}</ul></div>
   <footer><span>{t('输入改变，检查结果随之更新。','Change an input. Inspect the resulting checks.')}</span><button type="button" onClick={download}>{t('下载本次核验 JSON','Download check JSON')}<Icon name="download" size={15}/></button></footer>
  </div></div>
 </section>;
}
