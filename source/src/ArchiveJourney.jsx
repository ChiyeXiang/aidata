import React,{useEffect,useState} from 'react';
import {assetUrl} from './asset-path';
const chapters=[['/','认识材料','Discover',0],['/products','定义任务','Define',1],['/meridian','进入工作台','Work',3],['/delivery','检查交付','Review',4]];
const KEY='axisx-archive-014-visits';
function readVisits(){try{const a=JSON.parse(sessionStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>chapters.some(c=>c[0]===x)):[]}catch{return []}}
export function ArchiveJourney({route}){
 const zh=route.lang==='zh',index=chapters.findIndex(x=>x[0]===route.path),[visited,setVisited]=useState(readVisits);
 useEffect(()=>{if(index<0)return;const next=[...new Set([...readVisits(),route.path])];setVisited(next);try{sessionStorage.setItem(KEY,JSON.stringify(next))}catch{}},[route.path,index]);
 if(index<0)return null;
 function follow(e,path){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();route.navigate(path,route.lang,{anchor:'archive014'})}
 return <section className="aj-section ax-container" id="archive014" aria-labelledby="aj-title"><div className="aj-intro"><div><small>THE CONNECTED ARCHIVE</small><h2 id="aj-title">{zh?<><span>跟随一项工作，</span><span>读懂数据。</span></>:<><span>Follow the work. </span><span>Understand the data.</span></>}</h2></div><p>{zh?'同一份示例档案，贯穿材料、任务、工作台与交付。':'One illustrative archive connects materials, tasks, the workspace and delivery.'}</p></div><nav className="aj-route" aria-label={zh?'档案浏览路径':'Archive journey'}>{chapters.map(([path,z,en],i)=><a key={path} href={assetUrl('/'+route.lang+(path==='/'?'':path))+'#archive014'} onClick={e=>follow(e,path)} aria-current={index===i?'step':undefined} className={visited.includes(path)?'is-visited':''}><span>{visited.includes(path)&&index!==i?'✓':String(i+1).padStart(2,'0')}</span><strong>{zh?z:en}</strong><i aria-hidden="true">↗</i></a>)}</nav><axis-record key={route.lang+route.path} lang={route.lang} stage={chapters[index][3]}><p>{zh?'订单 AX–014 · 会话、修订、执行与验收。':'Order AX–014 · Threads, revisions, execution and acceptance.'}</p></axis-record></section>
}
