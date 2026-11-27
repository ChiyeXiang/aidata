import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {build} from 'esbuild';
import {JSDOM} from 'jsdom';
import {NAV_SECTIONS} from '../src/navigation-model.js';
const temp=mkdtempSync('.qa-header-');
try{
 const result=await build({entryPoints:['src/acquisition-header.jsx'],bundle:true,write:false,format:'iife',platform:'browser',loader:{'.css':'empty'},define:{'import.meta.env.BASE_URL':'"/ai/data/"','process.env.NODE_ENV':'"production"'},logLevel:'silent'});
 const dom=new JSDOM('<body><div id="aq-brand-entry"></div><div id="axisx-shared-header"></div></body>',{url:'https://example.test/ai/data/acquisition/',runScripts:'outside-only',pretendToBeVisual:true});const {window:w}=dom;w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.eval(result.outputFiles[0].text);const wait=()=>new Promise(r=>setTimeout(r,160));await wait();const d=w.document;
 const buttons=[...d.querySelectorAll('.pn-nav>button')];assert.equal(buttons.length,7);
 for(let i=0;i<buttons.length;i++){buttons[i].click();await wait();const links=[...d.querySelectorAll('.pn-columns a')];assert.equal(links.length,i===0?29:NAV_SECTIONS[i].paths.length);if(i>0)assert.deepEqual(links.map(a=>a.getAttribute('href')),NAV_SECTIONS[i].paths.map(p=>'/ai/data/zh'+p));assert.equal(buttons.filter(b=>b.getAttribute('aria-expanded')==='true').length,1)}
 d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await wait();assert.equal(d.querySelectorAll('.pn-nav>button[aria-expanded=true]').length,0);
 buttons[0].click();await wait();d.body.dispatchEvent(new w.Event('pointerdown',{bubbles:true}));await wait();assert.equal(buttons[0].getAttribute('aria-expanded'),'false');
 d.querySelector('.menu-button').click();await wait();assert(d.querySelector('#axisx-mobile-nav'));const mobile=[...d.querySelectorAll('.pn-mobile-groups section>button')];mobile[1].click();await wait();assert.equal(d.querySelectorAll('.pn-mobile-groups section>div').length,1);mobile[5].click();await wait();assert.equal(d.querySelectorAll('.pn-mobile-groups section>div').length,1);assert.equal(mobile[1].getAttribute('aria-expanded'),'false');
 d.querySelector('.sx-search-trigger').click();await wait();assert(d.querySelector('.sx-finder').open);assert(d.querySelectorAll('.sx-find-list a').length>=50);assert.equal(d.querySelector('.pn-sourcing').getAttribute('aria-current'),'page');
 const html=readFileSync('public/acquisition/index.html','utf8');assert(html.includes('shared-header.js'));assert(!html.includes('src="navigation-r26.js"'));assert(readFileSync('src/main.jsx','utf8').includes('<SharedHeader'));
 w.close();console.log('Shared navigation verified: seven sections, 29 products, exclusive panels, subpath links, Escape/outside close, mobile accordion, search, and current-page state.');
}finally{rmSync(temp,{recursive:true,force:true})}
