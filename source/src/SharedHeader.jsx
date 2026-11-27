import React,{useEffect,useRef,useState} from 'react';
import {assetUrl} from './asset-path';
import {MegaNavigation,MobileIndex} from './MegaNavigation';
import {SiteSearch} from './SiteIndex';
import {NAV_SECTIONS} from './navigation-model';
export function SharedHeader({route,buyer}){
 const {lang,path,navigate}=route,zh=lang==='zh',[open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false),menu=useRef(null);
 const current=NAV_SECTIONS.find(s=>s.paths.some(p=>p.split('#')[0]===path||(p==='/work'&&path.startsWith('/work/'))));
 useEffect(()=>setOpen(false),[path,lang]);
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>24);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape'){setOpen(false);menu.current?.focus()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[open]);
 const link=(to,language=lang)=>({href:assetUrl('/'+language+(to==='/'?'/':to)),onClick:e=>{if(!navigate||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(to,language)}});
 return <header className={'site-header ax-unified-header'+(scrolled?' is-scrolled':'')} data-active-section={current?.id||path}>
 <div className="header-inner"><a {...link('/')} className="brand-lockup" aria-label={zh?'子午象限首页':'AxisX home'}><img className="brand-mark" src={assetUrl('/brand/mark.png')} alt=""/><span className="brand-type"><strong>Axis<span>X</span></strong><small>{zh?'子午象限 · 数据与评测':'DATA & EVALUATION'}</small></span></a>
 <div className="unified-location"><span>AXISX /</span><b>{path==='/acquisition'?(zh?'数据求购与评估':'Data assessment'):current?.[lang]||(zh?'专业数据基础设施':'Expert data infrastructure')}</b></div>
 <MegaNavigation route={route}/><div className="header-actions"><SiteSearch lang={lang}/><a {...link(path==='/acquisition'?'/':path+(route.search||''),zh?'en':'zh')} className="language-link">{zh?'EN':'中文'}</a>{buyer||<a {...link('/contact')} className="header-cta">{zh?'采购与样例':'Request samples'}</a>}<button ref={menu} type="button" className="menu-button" aria-controls="axisx-mobile-nav" aria-expanded={open} aria-label={zh?(open?'关闭菜单':'打开菜单'):(open?'Close menu':'Open menu')} onClick={()=>setOpen(!open)}><span/><span/></button></div></div>
 {open&&<div className="mobile-nav" id="axisx-mobile-nav"><div className="unified-mobile-label">{zh?'探索 AxisX':'Explore AxisX'}</div><MobileIndex lang={lang}/><a {...link('/contact')} className="mobile-contact">{zh?'讨论合作需求':'Discuss your project'}</a></div>}
 </header>
}
