import React,{useState} from 'react';
import {productHref} from './catalog/data';

const trials=[
 {id:'REV-01',file:'statement_revision.csv',product:'finance',answer:1,
  zh:{label:'报表修订',question:'新版报表将收入改为多少？',options:['20,654.64 万元','19,991.34 万元'],lines:['v1　早期估计　20,654.64 万元','v2　修订报表　19,991.34 万元'],rule:'按最新已发布版本作答。两个数字都有来源，但旧估计已被取代。'},
  en:{label:'Statement revision',question:'Which revenue figure belongs to the revised statement?',options:['CNY 206.5464m','CNY 199.9134m'],lines:['v1　Earlier estimate　CNY 206.5464m','v2　Revised statement　CNY 199.9134m'],rule:'Use the latest published version. Both figures have a source, but the earlier estimate was superseded.'}},
 {id:'REV-02',file:'test_report.log',product:'deepswe',answer:0,
  zh:{label:'回归测试',question:'这份记录支持哪条交付结论？',options:['主路径已通过，仍需核验取消流程。','关闭逻辑已通过全部回归测试。'],lines:['test_normal_shutdown　PASS','test_cancel_then_cleanup　SKIPPED'],rule:'跳过的测试没有产生通过记录。验收说明应保留未验证的分支。'},
  en:{label:'Regression test',question:'Which delivery note does this test log support?',options:['Normal shutdown passed. Cancellation remains unverified.','All shutdown regression tests passed.'],lines:['test_normal_shutdown　PASS','test_cancel_then_cleanup　SKIPPED'],rule:'A skipped test provides no passing result. The delivery note must preserve that unverified branch.'}},
 {id:'REV-03',file:'shipment_receipts.tsv',product:'ale',answer:1,
  zh:{label:'订单验收',question:'目前能够确认签收了多少件？',options:['100 件，已全部签收。','60 件，另有 40 件等待签收。'],lines:['批次 01　60 件　有签收回执','批次 02　40 件　已发运，未见回执'],rule:'发运记录只能证明货物发出。按回执核对，第二批还不能计入已签收数量。'},
  en:{label:'Order acceptance',question:'How many items are confirmed as received?',options:['All 100 items have been received.','60 received. Another 40 await confirmation.'],lines:['Batch 01　60 items　Signed receipt','Batch 02　40 items　Shipped; no receipt'],rule:'Dispatch confirms shipment. Without a signed receipt, the second batch cannot count as received.'}}
];

export function BlindReview({lang}){
 const zh=lang==='zh',[index,setIndex]=useState(0),[pick,setPick]=useState(null);
 const trial=trials[index],copy=trial[lang],opened=pick!==null;
 const chooseTrial=i=>{setIndex(i);setPick(null)};
 return <section className="br-desk ax-container" id="blind-review" aria-labelledby="br-title">
   <header className="br-intro"><small>AXISX　/　REVIEW ROOM</small><h2 id="br-title">{zh?'你会验收哪一份答案？':'Which answer would you accept?'}</h2>
     <p>{zh?'先凭两份候选答案做一次初判，再翻开原始记录。三个虚构算例分别考察版本、测试覆盖与签收依据。':'Make a provisional choice, then open the record. These three illustrative reviews test versioning, coverage and proof of receipt.'}</p>
     <div className="br-scenarios" role="group" aria-label={zh?'选择任务':'Choose a task'}>{trials.map((t,i)=><button key={t.id} aria-pressed={index===i} onClick={()=>chooseTrial(i)}><span>0{i+1}</span>{t[lang].label}</button>)}</div>
   </header>
   <div className="br-sheet"><div className="br-meta"><small>{trial.id}</small><span>{zh?'模拟复核':'ILLUSTRATIVE REVIEW'}</span></div>
     <h3>{copy.question}</h3><div className="br-choices">{copy.options.map((v,i)=><button type="button" key={v} disabled={opened} className={opened&&i===trial.answer?'is-supported':''} onClick={()=>setPick(i)}><b>{i?'B':'A'}</b><span>{v}</span></button>)}</div>
     <div className={'br-envelope '+(opened?'is-open':'')} aria-live="polite">{opened?<div key={trial.id}><small>{trial.file}</small><div className="br-lines">{copy.lines.map(l=><p key={l}>{l}</p>)}</div><strong>{zh?'你选了':'Your choice:'} {pick?'B':'A'}　·　{zh?'记录支持':'Record supports'} {trial.answer?'B':'A'}</strong><p>{copy.rule}</p><div className="br-bottom"><button onClick={()=>setPick(null)}>{zh?'重新判断':'Try again'}</button><a href={productHref(lang,trial.product,'sample')}>{zh?'看对应产品样例':'View product example'} ↗</a></div></div>:<span>{zh?'选择 A 或 B 后，展开核验记录。':'Choose A or B to reveal the record.'}</span>}</div>
   </div>
 </section>;
}
