import {useEffect,useRef,useState} from 'react';
import {flushSync} from 'react-dom';
export function usePlayback(ref,enabled,tick,delay=3400){
 const callback=useRef(tick),[reduced,setReduced]=useState(true),[visible,setVisible]=useState(false),[awake,setAwake]=useState(true);
 useEffect(()=>{callback.current=tick;},[tick]);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches),wake=()=>setAwake(!document.hidden);update();wake();media.addEventListener?.('change',update);document.addEventListener('visibilitychange',wake);const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting),{threshold:.1});if(observer&&ref.current)observer.observe(ref.current);else setVisible(true);return()=>{observer?.disconnect();media.removeEventListener?.('change',update);document.removeEventListener('visibilitychange',wake);};},[ref]);
 useEffect(()=>{if(!enabled||reduced||!visible||!awake)return;const timer=setInterval(()=>callback.current(),delay);return()=>clearInterval(timer);},[enabled,reduced,visible,awake,delay]);
 return {reduced,playing:enabled&&!reduced&&visible&&awake};
}
export function useTilt(ref){
 useEffect(()=>{const node=ref.current;if(!node)return;const media=window.matchMedia('(prefers-reduced-motion: reduce)'),pointer=window.matchMedia('(hover: hover) and (pointer: fine)');let frame=0;const reset=()=>{cancelAnimationFrame(frame);node.style.setProperty('--tilt-x','0deg');node.style.setProperty('--tilt-y','0deg');};const move=e=>{if(media.matches||!pointer.matches||window.innerWidth<1100)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=node.getBoundingClientRect();node.style.setProperty('--tilt-x',`${-(e.clientY-r.top-r.height/2)/r.height*4}deg`);node.style.setProperty('--tilt-y',`${(e.clientX-r.left-r.width/2)/r.width*5}deg`);});};node.addEventListener('pointermove',move);node.addEventListener('pointerleave',reset);media.addEventListener?.('change',reset);return()=>{reset();node.removeEventListener('pointermove',move);node.removeEventListener('pointerleave',reset);media.removeEventListener?.('change',reset);};},[ref]);
}
let productTransition=null;
export function transitionProduct(id,update,closing=false){
 if(typeof document==='undefined'||!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){update();return;}
 productTransition?.skipTransition();
 const trigger=document.activeElement?.closest('[data-product-id]');
 const source=trigger?.querySelector('.ax-product-name strong,h3 button')||document.querySelector(`[data-product-id="${id}"] .ax-product-name strong`)||document.querySelector(`[data-product-id="${id}"] h3 button`);
 const old=closing?document.querySelector('.ax-detail-heading h2'):source;let target,committed=false;
 if(old)old.style.viewTransitionName='ax-product-title';document.documentElement.classList.add('ax-product-transition');
 const commit=()=>{if(committed)return;committed=true;flushSync(update);if(old)old.style.viewTransitionName='';target=closing?source:document.querySelector('.ax-detail-heading h2');if(target)target.style.viewTransitionName='ax-product-title';};
 const clean=()=>{if(old)old.style.viewTransitionName='';if(target)target.style.viewTransitionName='';};
 try{const transition=document.startViewTransition(commit);productTransition=transition;transition.finished.catch(()=>commit()).finally(()=>{clean();if(productTransition===transition){document.documentElement.classList.remove('ax-product-transition');productTransition=null;}});}catch{commit();clean();document.documentElement.classList.remove('ax-product-transition');}
}
