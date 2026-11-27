import React,{useRef,useState} from 'react';
import {Icon} from './Interface';
import {assetUrl} from './asset-path';
import {usePlayback,useTilt} from './motion-tools';

export function DataCinema({lang='zh'}){
 const zh=lang==='zh',ref=useRef(null),[active,setActive]=useState(0),[paused,setPaused]=useState(false);
 const {playing}=usePlayback(ref,!paused,()=>setActive(i=>(i+1)%3),3600);
 const scenes=[
  {art:'evidence',code:'01 / PROVENANCE',label:zh?'证据':'Evidence',title:zh?'让每个答案，\n找到它的来处。':'Every answer.\nA traceable origin.',body:zh?'把讨论、文档与修订放回同一项任务，让材料之间的联系成为可用的数据。':'Connect conversations, documents and revisions within a task. Preserve the relationships that make records useful.',path:'/methodology',cta:zh?'探索数据构建方法':'Explore our data methods',tags:zh?['任务上下文','来源版本','参考依据']:['Task context','Source versions','References']},
  {art:'memory',code:'02 / CONTINUITY',label:zh?'时序':'Continuity',title:zh?'世界持续变化，\n数据保留上下文。':'The world changes.\nContext stays connected.',body:zh?'记录信息在何时更新、对谁可见，以及判断如何随证据改变。':'Retain when information changes, who can access it and how decisions evolve with the evidence.',path:'/edge',cta:zh?'走进 AxisEdge 未来数据实验室':'Explore AxisEdge Future Data Lab',tags:zh?['时间边界','角色权限','历史证据']:['Time boundaries','Role access','Historical evidence']},
  {art:'evidence',code:'03 / VERIFICATION',label:zh?'验证':'Verification',title:zh?'完成之后，\n仍然可以验证。':'Beyond completion.\nReady to verify.',body:zh?'将参考成果、运行条件与复核记录随包关联，让技术团队可以继续检查与复现。':'Connect reference work, runtime conditions and review records so technical teams can inspect and reproduce the result.',path:'/delivery',cta:zh?'查看数据交付方式':'Explore data delivery',tags:zh?['参考产物','运行条件','独立复核']:['Reference artifacts','Runtime conditions','Independent review']}
 ];
 const select=i=>{setActive(i)};
 return <section ref={ref} id="data-in-motion" className={'dc-cinema '+(playing?'is-playing':'')} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}} aria-label={zh?'数据的三个维度':'Three dimensions of data'}>
  <div className="dc-art" aria-hidden="true">{['evidence','memory'].map(art=><img key={art} className={scenes[active].art===art?'is-active':''} src={assetUrl('/visuals/'+art+'-r23-1440.webp')} srcSet={`${assetUrl('/visuals/'+art+'-r23-720.webp')} 720w, ${assetUrl('/visuals/'+art+'-r23-1440.webp')} 1440w`} sizes="(max-width:760px) 100vw, 80vw" width="1672" height="941" loading="lazy" decoding="async" alt=""/>)}<i className="dc-light"/></div>
  <div className="dc-inner ax-container"><header><span>AXISX / DATA IN CONTEXT</span><span>{zh?'材料 · 关系 · 验证':'MATERIAL · RELATIONSHIPS · VERIFICATION'}</span></header>
   <div className="dc-scenes">{scenes.map((s,i)=><article className={active===i?'is-active':''} key={s.code} inert={active!==i} aria-hidden={active!==i}><small>{s.code}</small><h2>{s.title}</h2><p>{s.body}</p><a href={assetUrl('/'+lang+s.path)}>{s.cta}<Icon name="arrow"/></a></article>)}</div>
   <footer><div className="dc-selector" role="group" aria-label={zh?'选择数据维度':'Choose a data dimension'}>{scenes.map((s,i)=><button key={s.code} aria-pressed={active===i} onClick={()=>select(i)}><span>0{i+1}</span>{s.label}</button>)}</div><p key={active}>{scenes[active].tags.join(' / ')}</p></footer>
  </div>
 </section>;
}

export function ResearchArtwork({lang='zh'}){
 const ref=useRef(null);useTilt(ref);
 return <figure className="dc-research-art" ref={ref}><img src={assetUrl('/visuals/memory-r23-1440.webp')} srcSet={`${assetUrl('/visuals/memory-r23-720.webp')} 720w, ${assetUrl('/visuals/memory-r23-1440.webp')} 1440w`} sizes="(max-width:760px) 100vw, 50vw" alt={lang==='zh'?'以光学玻璃与金属环表现持续演进的证据关系':'Optical glass and metal arcs representing evolving evidence'} width="1672" height="941" loading="lazy" decoding="async"/><figcaption><span>AXIS EDGE / DATA LAB</span><span>{lang==='zh'?'记忆 · 协作 · 长程任务':'MEMORY · COLLABORATION · LONG-HORIZON TASKS'}</span></figcaption></figure>;
}
