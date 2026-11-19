import React, {useEffect, useRef, useState} from 'react';
import {CASES, COPY} from './content';
import {datasets, exampleFor, productHref, productText} from './catalog/data';
import {assetUrl} from './asset-path';
import {Icon} from './Interface';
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
  const zh=lang==='zh',dialog=useRef(null),trigger=useRef(null),input=useRef(null);
  const [query,setQuery]=useState(''),[group,setGroup]=useState('all');
  function open(){if(dialog.current.open)return;setQuery('');setGroup('all');dialog.current.showModal();input.current.focus();}
  useEffect(()=>{
    const onKey=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();open()}};
    window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
  },[]);
  const t=COPY[lang];
  const sections=[...t.nav,...t.secondaryNav,[zh?'联系团队':'Contact','/contact']].map(([name,path])=>({name,kind:'page',url:pageUrl(lang,path),desc:SITE_PAGES[path]?.[lang+'Description']||''}));
  sections.unshift({name:SITE_PAGES.acquisition[lang],kind:'page',url:assetUrl('/acquisition/'),desc:zh?'完整任务线 · 项目会话 · 工作空间 · 数据授权':'Complete task records, project conversations and workspaces (Chinese intake)'});
  const records=[...sections,...datasets.map(d=>{const p=productText(d,lang);return {name:p.name,kind:'product',url:productHref(lang,d.id,exampleFor(d.id)?'sample':'spec'),desc:p.title}}),...CASES.map(c=>({name:c[lang].title,kind:'case',desc:c[lang].summary,url:pageUrl(lang,'/work/'+c.slug)}))];
  const labels={all:zh?'全部':'All',page:zh?'栏目':'Pages',product:zh?'产品':'Products',case:zh?'案例':'Cases'};
  const terms=query.trim().toLowerCase().split(/\s+/);
  const hits=records.filter(r=>(group==='all'||r.kind===group)&&terms.every(q=>(r.name+' '+r.desc+' '+r.url).toLowerCase().includes(q)));
  return <><button ref={trigger} type="button" onClick={open} className="sx-search-trigger" aria-label={zh?'搜索全站':'Search site'}><Icon name="search"/></button>
    <dialog ref={dialog} className="sx-finder" aria-label={zh?'全站检索':'Site search'} onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target===dialog.current){const b=dialog.current.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.current.close()}}}>
      <div className="sx-finder-body"><div className="sx-find-head"><small>AXISX　/　INDEX</small><button onClick={()=>dialog.current.close()} aria-label={zh?'关闭搜索':'Close search'}>×</button></div>
      <label><b>{zh?'你想找什么？':'What are you looking for?'}</b><input type="search" ref={input} value={query} onChange={e=>setQuery(e.target.value)} placeholder={zh?'搜索产品、工作任务或案例':'Search products, tasks or case studies'}/></label>
      <div className="sx-chips">{Object.entries(labels).map(([k,v])=><button key={k} onClick={()=>setGroup(k)} aria-pressed={k===group}>{v}</button>)}</div>
      <p role="status">{hits.length} {zh?'项结果':'results'}</p><div className="sx-find-list">{hits.map(r=><a key={r.url} href={r.url}><small>{labels[r.kind]}</small><span>{r.name}</span><b>↗</b></a>)}{!hits.length&&<span>{zh?'换一个业务词试试，例如「金融」或「Agent」。':'Try another term, such as finance or agent.'}</span>}</div></div>
    </dialog></>;
}

export function ReadingPath({route}){
  const {lang,path}=route,zh=lang==='zh';
  if(path==='/')return null;
  const slug=path.startsWith('/work/')?path.slice(6):null;
  const lists={
    '/experts':[['/methodology','专家如何参与任务设计','How experts shape tasks'],['/quality','查看独立复核方法','Inspect independent review']],
    '/edge':[['/future','研究方向与任务环境','Research directions'],['/products?dataset=lifelong&view=spec','查看 Lifelong 数据规格','Explore Lifelong specifications']],
    '/future':[['/edge','进入 Axis Edge 数据实验室','Explore Axis Edge Data Lab'],['/architect','定义一项定制任务','Scope a custom task']],
    '/work':[['/meridian','进入子午台数据工作台','Explore the Meridian data workspace'],['/products','按产品查看样例','Browse product examples']],
    '/products':[['/work','查看实际任务结构','Explore case structures'],['/delivery','检查交付文件','Inspect delivery files']],
    '/delivery':[['/quality','查看验收方法','Review acceptance methods'],['/trust','查看使用与授权边界','Review usage boundaries']],
    '/quality':[['/delivery','查看交付清单','Inspect delivery packages'],['/work','进入项目案例','Browse case studies']]
  };
  const list=slug&&caseProducts[slug]?[['/products?dataset='+caseProducts[slug]+'&view=spec','查看对应产品规格','Inspect related product'],['/quality','查看核验方法','Review quality checks']]:lists[path]||[['/products','按任务浏览产品','Explore products by task'],['/experts','查看专家如何分工','Explore expert roles']];
  return <nav className="sx-reading ax-container" aria-label={zh?'相关内容':'Related pages'}><small>{zh?'继续查看':'EXPLORE NEXT'}</small>{list.map(([to,z,e])=><a href={pageUrl(lang,to)} key={to}>{zh?z:e}<span>↗</span></a>)}</nav>;
}
