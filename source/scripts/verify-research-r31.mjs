import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import React,{act} from 'react';
import {createRoot} from 'react-dom/client';
import {JSDOM} from 'jsdom';
const tmp=mkdtempSync(join(process.cwd(),'.r31-test-'));
try{
 await build({entryPoints:['src/CatalogLab.jsx'],outfile:join(tmp,'lab.mjs'),bundle:true,platform:'node',format:'esm',external:['react','react-dom'],loader:{'.css':'empty'},define:{'import.meta.env.BASE_URL':'"/"'},logLevel:'silent'});
 const dom=new JSDOM('<div id="root"></div>',{url:'https://example.test',pretendToBeVisual:true});
 for(const k of ['window','document','navigator','HTMLElement','Event','MouseEvent'])Object.defineProperty(globalThis,k,{configurable:true,value:dom.window[k]});
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;globalThis.requestAnimationFrame=dom.window.requestAnimationFrame.bind(dom.window);globalThis.cancelAnimationFrame=dom.window.cancelAnimationFrame.bind(dom.window);
 window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});HTMLElement.prototype.scrollIntoView=function(){};
 let blob;URL.createObjectURL=b=>(blob=b,'blob:test');URL.revokeObjectURL=()=>{};dom.window.HTMLAnchorElement.prototype.click=function(){};
 const {CatalogLab}=await import(pathToFileURL(join(tmp,'lab.mjs')));await import('../src/catalog/catalog.js');
 const root=createRoot(document.getElementById('root')),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],click=async s=>{const el=typeof s==='string'?q(s):s;assert(el,'missing '+s);await act(async()=>el.click())};
 for(const lang of ['zh','en'])for(const d of globalThis.AxisXCatalog.datasets){
  await act(async()=>root.render(React.createElement(CatalogLab,{key:lang+d.id,id:d.id,lang})));
  const initial=q('.cl-metrics').textContent,initialMetrics=all('.cl-metrics strong').map(e=>e.textContent);
  await click('.rs-history>div>button');
  await click('.cl-control-footer button');await click('.cl-presets button:last-child');
  await click(all('.cl-views button')[3]);assert.equal(all('.rs-compare-panes>section').length,2,d.id);assert(q('.rs-change-list p span'),d.id+' condition delta');
  await click('.rs-history>div>button');assert.equal(all('.rs-history-list article').length,2);
  await click('.rs-history-list article button');assert.deepEqual(all('.cl-metrics strong').map(e=>e.textContent),initialMetrics,d.id);
  await click('.cl-check-strip button');assert.equal(all('.rs-protocol nav button')[3].getAttribute('aria-pressed'),'true');
  await click('.rs-inspect-result');assert.equal(all('.rs-protocol nav button')[2].getAttribute('aria-pressed'),'true');assert(q('.rs-inspector pre').textContent.length);
  await click(all('.rs-history-list article button')[3]);assert.equal(all('.cl-views button')[3].getAttribute('aria-pressed'),'true');
  for(let i=0;i<4;i++)await click('.rs-history>div>button');assert.equal(all('.rs-history-list article').length,4);
  await click(all('.cl-views button')[2]);const record=JSON.parse(q('.cl-json').textContent);assert(record.reference_inputs);assert.equal(record.history.length,4);assert.notDeepEqual(record.inputs,record.reference_inputs,d.id+' reference snapshot retains its inputs');
  await click('.cl-lab-foot button');assert.deepEqual(JSON.parse(await blob.text()),record,d.id+' export matches displayed record');
  await click('.cl-presets button:first-child');assert.equal(q('.cl-metrics').textContent,initial);assert(!q('.cl-metrics em'));
 }
 await act(async()=>root.unmount());console.log('R31: 58 bilingual comparison, input provenance, snapshot retention/restore, result/check navigation, reset and exact JSON export paths passed.');
}finally{rmSync(tmp,{recursive:true,force:true})}
