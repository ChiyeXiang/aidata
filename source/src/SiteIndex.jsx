import React, {useEffect, useRef, useState} from 'react';
import {CASES, COPY} from './content';
import {datasets, exampleFor, productHref, productText} from './catalog/data';
import {assetUrl} from './asset-path';
import {Icon} from './Interface';
import {rankSearch} from './search-engine';
import {SITE_PAGES} from './site-navigation';

export const caseGroups = [
  {zh:'软件与 Agent', en:'Software & agents', slugs:['agent-trajectory','mle-mls-benchmark','programbench-reconstruction','frontier-swe']},
  {zh:'文档与行业判断', en:'Documents & decisions', slugs:['financial-reasoning','legal-long-context','medical-evidence']},
  {zh:'科学与测评', en:'Science & assessment', slugs:['stem-challenge-sets','geoscience-synthesis','education-assessment']}
];
const caseProducts = {
  'financial-reasoning':'finance','legal-long-context':'lcr','medical-evidence':'briefcase',
  'stem-challenge-sets':'stem','agent-trajectory':'ale','mle-mls-benchmark':'posttrainbench',
  'programbench-reconstruction':'programbench','frontier-swe':'frontierswe','geoscience-synthesis':'vertical','education-assessment':'vertical'
};
const pageUrl=(lang,path)=>assetUrl('/'+lang+(path==='/'?'/':path));

export function SiteSearch({lang}){
 const zh=lang==='zh',dialog=useRef(null),trigger=useRef(null),input=useRef(null),links=useRef([]);
 const [query,setQuery]=useState(''),[group,setGroup]=useState('all'),[selected,setSelected]=useState(0);
 function open(){if(dialog.current.open)return;setQuery('');setGroup('all');setSelected(0);dialog.current.showModal();input.current.focus();}
 useEffect(()=>{const key=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();open()}};window.addEventListener('keydown',key);window.addEventListener('axisx:search',open);return()=>{window.removeEventListener('keydown',key);window.removeEventListener('axisx:search',open)}},[]);
 const records=[...Object.entries(SITE_PAGES).map(([path,p])=>({name:p[lang],kind:'page',url:path==='acquisition'?assetUrl('/acquisition/'):pageUrl(lang,path),desc:p[lang+'Description'],searchText:p.zh+' '+p.en+' '+p.zhDescription+' '+p.enDescription})),...datasets.map(d=>{const p=productText(d,lang),other=productText(d,zh?'en':'zh');return {name:p.name,kind:'product',url:productHref(lang,d.id,exampleFor(d.id)?'sample':'spec'),desc:p.title,searchText:other.name+' '+other.title}}),...CASES.map(c=>({name:c[lang].title,kind:'case',desc:c[lang].summary,url:pageUrl(lang,'/work/'+c.slug),searchText:c.zh.title+' '+c.en.title,image:zh?c.image:c.imageEn||c.image}))];
 const labels={all:zh?'全部':'All',page:zh?'栏目':'Pages',product:zh?'产品':'Products',case:zh?'案例':'Cases'},hits=rankSearch(records,query,group),current=hits[Math.min(selected,hits.length-1)];
 const changeQuery=value=>{setQuery(value);setSelected(0)};
 function move(e,index){if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?hits.length-1:Math.max(0,Math.min(hits.length-1,index+(e.key==='ArrowDown'?1:-1)));setSelected(next);links.current[next]?.focus();}
 return <><button ref={trigger} type="button" onClick={open} className="sx-search-trigger" aria-label={zh?'搜索全站':'Search site'}><Icon name="search"/><span>{zh?'搜索':'Search'}</span><kbd>⌘ K</kbd></button>
 <dialog ref={dialog} className="sx-finder" aria-label={zh?'全站检索':'Site search'} onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target===dialog.current){const b=dialog.current.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.current.close()}}}>
  <div className="sx-finder-body"><div className="sx-find-head"><small>AXISX / KNOWLEDGE INDEX</small><button onClick={()=>dialog.current.close()} aria-label={zh?'关闭搜索':'Close search'}>×</button></div>
  <label className="sx-query"><b>{zh?'从一个问题，找到入口。':'Find the right starting point.'}</b><span><Icon name="search" size={23}/><input type="search" ref={input} value={query} onChange={e=>changeQuery(e.target.value)} onKeyDown={e=>{if((e.key==='ArrowDown'||e.key==='Enter')&&hits.length&&!e.nativeEvent.isComposing){e.preventDefault();links.current[0]?.focus();if(e.key==='Enter')links.current[0]?.click();}}} placeholder={zh?'产品、案例、任务或数据需求':'Products, cases, tasks or data needs'}/></span></label>
  <div className="sx-search-tools"><div className="sx-chips">{Object.entries(labels).map(([k,v])=><button key={k} onClick={()=>{setGroup(k);setSelected(0)}} aria-pressed={k===group}>{v}</button>)}</div><p role="status">{hits.length} {zh?'项结果':'results'}</p></div>
  {!query&&<div className="sx-suggestions"><span>{zh?'试试':'TRY'}</span>{(zh?['RSI','具身智能','世界模型','数据求购']:['RSI','Embodied AI','World models','Sourcing']).map(q=><button key={q} onClick={()=>changeQuery(q)}>{q} ↗</button>)}</div>}
  <div className="sx-search-layout"><div className="sx-find-list" aria-label={zh?'搜索结果':'Search results'}>{hits.map((r,i)=><a ref={el=>{links.current[i]=el}} key={r.url} href={r.url} data-selected={current?.url===r.url} onFocus={()=>setSelected(i)} onPointerEnter={()=>setSelected(i)} onKeyDown={e=>move(e,i)}><small>{labels[r.kind]}</small><span><strong>{r.name}</strong><em>{r.desc}</em></span><b aria-hidden="true">↗</b></a>)}{!hits.length&&<div className="sx-empty"><Icon name="search" size={30}/><h3>{zh?'暂时没有匹配内容':'No matching entries yet'}</h3><p>{zh?'换一个任务词，或直接告诉我们你需要的数据。':'Try a task keyword, or tell us what data you need.'}</p><button onClick={()=>{changeQuery('');setGroup('all')}}>{zh?'重置搜索':'Reset search'}</button><a href={pageUrl(lang,'/contact')}>{zh?'讨论定制需求':'Discuss a custom request'} ↗</a></div>}</div>
  {current&&<aside className="sx-search-preview" key={current.url}><span className="sx-preview-label">{labels[current.kind]} / PREVIEW</span><div className="sx-preview-art"><img src={assetUrl(current.image||'/visuals/evidence-r23-720.webp')} alt=""/></div><h3>{current.name}</h3><p>{current.desc}</p><a href={current.url}>{zh?'查看完整内容':'Open this page'}<Icon name="arrow"/></a></aside>}</div>
  <footer className="sx-search-foot"><span><kbd>↑ ↓</kbd> {zh?'选择':'Select'} <kbd>↵</kbd> {zh?'打开':'Open'} <kbd>esc</kbd> {zh?'关闭':'Close'}</span><span>{zh?'产品 · 案例 · 方法':'PRODUCTS · CASES · METHODS'}</span></footer>
 </div></dialog></>;
}

export function ReadingPath({route}){
  const {lang,path}=route,zh=lang==='zh';
  if(path==='/')return null;
  const slug=path.startsWith('/work/')?path.slice(6):null;
  const lists={
    '/experts':[['/methodology','专家如何参与任务设计','How experts shape tasks'],['/quality','查看独立复核方法','Inspect independent review']],
    '/edge':[['/future','研究方向与任务环境','Research directions'],['/products?dataset=lifelong&view=spec','查看 Lifelong 数据规格','Explore Lifelong specifications']],
    '/future':[['/edge','进入 AxisEdge 未来数据实验室','Explore AxisEdge Future Data Lab'],['/architect','定义一项定制任务','Scope a custom task']],
    '/work':[['/meridian','进入子午台数据工作台','Explore the Meridian data workspace'],['/products','按产品查看样例','Browse product examples']],
    '/products':[['/work','查看实际任务结构','Explore case structures'],['/delivery','检查交付文件','Inspect delivery files']],
    '/delivery':[['/quality','查看验收方法','Review acceptance methods'],['/trust','查看使用与授权边界','Review usage boundaries']],
    '/quality':[['/delivery','查看交付清单','Inspect delivery packages'],['/work','进入项目案例','Browse case studies']]
  };
  const list=slug&&caseProducts[slug]?[['/products?dataset='+caseProducts[slug]+'&view=spec','查看对应产品规格','Inspect related product'],['/quality','查看核验方法','Review quality checks']]:lists[path]||[['/products','按任务浏览产品','Explore products by task'],['/experts','查看专家如何分工','Explore expert roles']];
  return <nav className="sx-reading ax-container" aria-label={zh?'相关内容':'Related pages'}><small>{zh?'继续查看':'EXPLORE NEXT'}</small>{list.map(([to,z,e])=><a href={pageUrl(lang,to)} key={to}>{zh?z:e}<span>↗</span></a>)}</nav>;
}
