import React,{useEffect,useRef,useState} from 'react';

// Each wheel advances upward, then settles on its final digit. The accessible
// value stays stable throughout; no stream of announcements during animation.
export function RollingNumber({value,className=''}){
 const ref=useRef(null),[play,setPlay]=useState(false);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setPlay(true);observer.disconnect();}},{threshold:.4});
  observer.observe(ref.current);return()=>observer.disconnect();
 },[value]);
 return <span ref={ref} className={`ax-rolling ${className}`} aria-label={String(value)} role="img"><span className="ax-sr-only">{value}</span><span aria-hidden="true">{Array.from(String(value)).map((c,i)=>/\d/.test(c)?<span className={`ax-digit ${play?'is-rolling':''}`} key={i}><span className="ax-wheel" style={{'--digit':Number(c),'--delay':`${i*.055}s`}}>{Array.from({length:30},(_,j)=><span key={j}>{j%10}</span>)}</span></span>:<span key={i}>{c}</span>)}</span></span>;
}

export function SplitTitle({text,as:Tag='h1',className=''}){
 const ref=useRef(null),[ready,setReady]=useState(false);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setReady(true);observer.disconnect();}},{threshold:.15});
  observer.observe(ref.current);return()=>observer.disconnect();
 },[text]);
 let index=0;
 return <Tag ref={ref} className={`ax-split-title ${ready?'is-revealed':''} ${className}`} aria-label={text}><span aria-hidden="true">{text.split('\n').map((line,l)=><React.Fragment key={l}>{l>0&&<br/>}{line.split(/(\s+)/).map((word,w)=><span className="ax-split-word" key={w}>{Array.from(word).map(c=><span className="ax-char-mask" key={index}><span style={{'--char-delay':`${index++*.03}s`}}>{c===' '?'\u00a0':c}</span></span>)}</span>)}</React.Fragment>)}</span></Tag>;
}

export function ResearchField({lang}){
 const zh=lang==='zh';
 return <div className="ax-research-field" role="img" aria-label={zh?'时序证据、角色权限与版本更新的研究示意':'Research concept: temporal evidence, role access and version updates'}><svg viewBox="0 0 640 320" fill="none" aria-hidden="true"><defs><linearGradient id="edge-line"><stop stopColor="#6a89ff"/><stop offset="1" stopColor="#79e8e1"/></linearGradient></defs>{[60,110,160,210,260].map((y,i)=><g key={y}><path className="ax-field-line" style={{animationDelay:`${i*.35}s`}} d={`M0 ${y} C150 ${y-70},220 ${y+65},340 ${y} S510 ${y-65},640 ${y}`} stroke="url(#edge-line)" strokeWidth={i===2?2:1} opacity={i===2?1:.35}/>{[140,320,500].map((x,j)=><circle key={x} cx={x} cy={y+(j===1?0:-12)} r={i===2?4:2} fill="#98dbe8"/>)}</g>)}<path d="M320 25V295" stroke="#abbefb" opacity=".4" strokeDasharray="3 8"/></svg><div className="ax-field-labels"><span>{zh?'历史证据':'Historical evidence'}</span><span>{zh?'提问时点':'Question cutoff'}</span><span>{zh?'状态更新':'State updates'}</span></div><p>{zh?'记忆 × 推理 × 可验证执行':'Memory × reasoning × verifiable execution'}</p></div>;
}
