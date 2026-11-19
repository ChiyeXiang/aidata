import React,{useState} from 'react';
import {CASES} from './content';
import {workbenchForCase} from './workbenches';
import {Icon,ProgressiveImage} from './Interface';
import {ReliableVideo} from './Media';
const BASE=(import.meta.env.BASE_URL||'/').replace(/\/$/,'');
const say=(lang,zh,en)=>lang==='zh'?zh:en;
export function VideoLibrary({route}){
 const [index,setIndex]=useState(0),lang=route.lang,item=CASES[index],src=lang==='en'?item.videoEn:item.video,poster=lang==='en'?item.imageEn:item.image;
 return <section className="ax-video-library ax-container" id="workflow-films"><div className="ax-section-top"><div><h2>{say(lang,'子午台工作流','Meridian workflows')}</h2></div></div><div className="ax-cinema"><div className="ax-film"><ReliableVideo key={src} src={src} poster={poster} lang={lang} label={item[lang].title}/><div className="ax-film-caption"><div><span>{String(index+1).padStart(2,'0')} / 10</span><strong>{item[lang].title}</strong></div><a href={`${BASE}/${lang}/work/${item.slug}`} onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();route.navigate('/work/'+item.slug,lang);}}}>{say(lang,'查看说明','Read the project')}<Icon name="arrow"/></a></div></div><div className="ax-film-list" aria-label={say(lang,'选择流程影片','Select a workflow film')}>{CASES.map((c,i)=><button key={c.slug} aria-pressed={index===i} onClick={()=>setIndex(i)}><span>{String(i+1).padStart(2,'0')}</span><strong>{c[lang].title}</strong><Icon name={index===i?'check':'arrow'} size={14}/></button>)}</div></div><p className="ax-experience-scope">{say(lang,'子午台工作流范例','Meridian workflow examples')}</p></section>;
}
export function CaseWorkspace({item,lang}){
 const [mode,setMode]=useState('film'),video=lang==='en'?item.videoEn:item.video,poster=lang==='en'?item.imageEn:item.image;
 return <figure className="ax-case-workspace"><div className="ax-case-workspace-toolbar"><span>{say(lang,'子午台 / 工作台','MERIDIAN / WORKSPACE')}</span><div><button aria-pressed={mode==='workspace'} onClick={()=>setMode('workspace')}>{say(lang,'界面示意','Workspace')}</button><button aria-pressed={mode==='film'} onClick={()=>setMode('film')}>{say(lang,'流程视频','Workflow film')}</button></div></div>{mode==='workspace'?<ProgressiveImage priority src={workbenchForCase(item.slug)} alt={say(lang,item.zh.title+' · 工作台示意',item.en.title+' · workbench concept')}/>:<div className="ax-case-native-film"><ReliableVideo key={video} src={video} poster={poster} lang={lang} label={item[lang].title}/></div>}<figcaption>{mode==='workspace'?say(lang,'子午台工作台范例','Meridian workspace example'):say(lang,'子午台工作流范例','Meridian workflow example')}</figcaption></figure>;
}
