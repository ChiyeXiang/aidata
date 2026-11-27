import React from 'react';
import {createRoot} from 'react-dom/client';
import {SharedHeader} from './SharedHeader';
import './unified-header.css';
import './research-r31.css';
createRoot(document.getElementById('axisx-shared-header')).render(<SharedHeader route={{lang:'zh',path:'/acquisition',search:''}}/>);
const entry=document.getElementById('aq-brand-entry');if(entry){entry.classList.add('ax-route-splash','ax-route-renewal');entry.insertAdjacentHTML('afterbegin','<div class="rs-route-aperture"></div><div class="rs-route-reticle"></div>');}
const clear=()=>document.getElementById('aq-brand-entry')?.remove();setTimeout(clear,580);
window.addEventListener('pageshow',e=>{if(e.persisted&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const el=document.createElement('div');el.id='aq-brand-entry';el.className='ax-route-splash ax-route-renewal';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="rs-route-aperture"></div><div class="rs-route-reticle"></div><strong>AxisX</strong><span>专业数据 · 探索下一代能力</span>';document.body.prepend(el);setTimeout(clear,580)}});
