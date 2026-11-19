import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdtempSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import React,{act} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CASES,STATS} from '../src/content.js';
import '../src/catalog/catalog.js';
import '../src/catalog/engineering.js';
import '../src/catalog/dataset-examples.js';
import '../src/catalog/dataset-explorer.js';
const {datasets,groups}=globalThis.AxisXCatalog;
const {exampleFor,assetFor,renderAsset}=globalThis.AxisXExplorer;
const root=process.cwd(),temp=mkdtempSync(join(root,'.verify-'));
const routes=['/','/products','/services','/methodology','/delivery','/work','/meridian','/quality','/future','/architect','/lab','/trust','/about','/contact',...CASES.map(c=>'/work/'+c.slug)];
const result={version:'18.0.0',datasets:datasets.length,cases:CASES.length,routes:0,examples:0,assets:0,interactions:[],browser_visual_qa:'Not performed: control-browser unavailable. DOM simulation is not a browser layout or native-dialog test.'};
assert.equal(datasets.length,24);assert.equal(new Set(datasets.map(d=>d.id)).size,24);assert.equal(CASES.length,10);
for(const group of groups)assert.equal(datasets.filter(d=>d.group===group.id).length,group.count);
for(const d of datasets){assert(d.description&&d.tasks.length&&d.structure.length&&d.evaluation);const e=exampleFor(d.id);if(!e)continue;result.examples++;for(const a of [...e.inputs,...e.artifacts,e.reference]){assert(renderAsset(a).length>20);result.assets++;}for(const stage of e.stages)assert(assetFor(e,stage.asset),d.id+' missing stage asset '+stage.asset);}
try{
 await build({entryPoints:['src/main.jsx'],outfile:join(temp,'site.mjs'),bundle:true,platform:'node',format:'esm',target:'node20',external:['react','react-dom','react-dom/client'],loader:{'.css':'empty','.woff':'empty'},define:{'import.meta.env.BASE_URL':'"/"','import.meta.env.VITE_ARCHITECT_API_URL':'""','import.meta.env.VITE_PUBLIC_SITE_URL':'"https://example.test"'},logLevel:'silent'});
 const {JSDOM}=await import('jsdom');
 const dom=new JSDOM('<!doctype html><html><body><div id="test-root"></div></body></html>',{url:'https://example.test/zh',pretendToBeVisual:true});
 for(const name of ['window','document','navigator','HTMLElement','HTMLDialogElement','Event','MouseEvent','KeyboardEvent','localStorage','history','location'])Object.defineProperty(globalThis,name,{configurable:true,value:dom.window[name]});
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;
 dom.window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
 dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};dom.window.HTMLDialogElement.prototype.close=function(){this.open=false;};
 dom.window.HTMLMediaElement.prototype.play=()=>Promise.resolve();dom.window.HTMLMediaElement.prototype.pause=()=>{};
 const {SiteView,routeFromLocation}=await import(pathToFileURL(join(temp,'site.mjs')).href);
 for(const lang of ['zh','en'])for(const path of routes){
  const html=renderToStaticMarkup(React.createElement(SiteView,{route:{lang,path,search:'',navigate(){}}}));
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,lang+' '+path+' must have exactly one h1');
  for(const [,src] of html.matchAll(/(?:src|data-src|poster)="(\/[^\"]+)"/g)){assert(existsSync(resolve(root,'public',src.slice(1))),'Missing asset '+src);}
  for(const [,href] of html.matchAll(/href="(\/(?:zh|en)(?:[^\"]*))"/g)){const target=new URL(href.replaceAll('&amp;','&'),'https://example.test');const path=target.pathname.slice(3).replace(/\/$/,'')||'/';assert(routes.includes(path),'Broken route '+href);}
  if(path==='/'||path==='/products'){for(const d of datasets)assert(html.includes('data-product-id="'+d.id+'"'),'Missing index product '+d.id);}
  if(path==='/')for(const [value] of STATS[lang])assert(html.includes(value));
  result.routes++;
 }
 // DOM integration checks exercise state transitions without launching a browser.
 const {createRoot}=await import('react-dom/client');
 const container=document.getElementById('test-root'),client=createRoot(container);
 const render=(path='/',search='',lang='zh')=>act(async()=>{client.render(React.createElement(SiteView,{route:{path,search,lang,navigate(){}}}));});
 const click=async el=>{assert(el,'Missing clickable target');await act(async()=>{el.dispatchEvent(new MouseEvent('click',{bubbles:true}));});};
 const button=text=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(text));
 await render();assert.equal(document.querySelectorAll('[data-product-id]').length,24);
 for(const d of datasets){await click(document.querySelector('[data-product-id="'+d.id+'"] .ax-product-name'));assert(document.querySelector('dialog[open]'),'Detail did not open');assert(document.querySelector('.ax-detail-heading h2').textContent.includes(d.name));await click(document.querySelector('.ax-modal-toolbar button'));assert(!document.querySelector('dialog[open]'));}
 result.interactions.push('24 product detail open / close journeys');
 await click(document.querySelector('[data-product-id="ale"] .ax-pick'));await click(document.querySelector('[data-product-id="scicode"] .ax-pick'));assert.equal(JSON.parse(localStorage.getItem('axisx-data-atlas-selection-v1')).length,2);assert(document.querySelector('.ax-dock').textContent.includes('02'));
 await click(button('对比规格'));assert(document.querySelector('.ax-compare').textContent.includes('SciCode'));await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Persistent shortlist and specification comparison');
 await click(document.querySelector('[data-product-id="chartography"] .ax-product-name'));await click(document.getElementById('ax-tab-sample'));assert(document.querySelector('.ax-file-viewer'));const files=[...document.querySelectorAll('.ax-file-tabs button')];await click(files.at(-1));assert(document.querySelector('.ax-file-tabs button[aria-pressed=true]').textContent.includes(exampleFor('chartography').reference.name));await click(document.getElementById('ax-tab-trace'));await click([...document.querySelectorAll('.ax-stages button')].at(-1));assert.equal(document.querySelector('.ax-stages button[aria-current=step]').textContent,document.querySelector('.ax-stages li:last-child button').textContent);await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Input/reference material switching and trace step navigation');
 await click(document.querySelector('.header-actions .header-cta'));const input=document.querySelector('.ax-request-fields input');await act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(input,'Custom model goal');input.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(document.querySelector('.ax-request-fields input').value,'Custom model goal');
 const mail=document.querySelector('.ax-request-actions a');assert(new URL(mail.href).searchParams.get('body').includes('SciCode'));assert(new URL(mail.href).searchParams.get('body').includes('Custom model goal'));assert.equal(new URL(mail.href).pathname,'kevin@ziwuxx.com');assert(!document.querySelector('.ax-request button[type="submit"]'));await click(document.querySelector('.ax-modal-toolbar button'));await click(document.querySelector('.header-actions .header-cta'));assert.equal(document.querySelector('.ax-request-fields input').value,'Custom model goal');await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Edited request persists across dialog close and is serialized into the email draft');
 await render('/products');assert.equal(document.querySelectorAll('.ax-product-table tbody tr').length,24);await click([...document.querySelectorAll('.ax-group-tabs button')].find(b=>b.textContent.includes('行业定制')));assert.equal(document.querySelectorAll('.ax-product-table tbody tr').length,2);await click(button('重置筛选'));assert.equal(document.querySelectorAll('.ax-product-table tbody tr').length,24);result.interactions.push('Category filtering and reset');
 await render('/products','?dataset=scicode&view=trace&step=2');assert(document.querySelector('dialog[open]'));assert(document.querySelector('#ax-tab-trace[aria-selected=true]'));result.interactions.push('Shared product URL opens the specified trace view');
 await render('/quality');for(const q of globalThis.AxisXEngineering.qualityMethods){await click([...document.querySelectorAll('.ax-quality-tabs button')].find(b=>b.textContent.includes(q.name)));assert.equal(document.querySelector('.ax-quality-panel h3').textContent,q.headline);}result.interactions.push('All 6 quality dimensions reveal their acceptance evidence');
 await render('/delivery');for(let groupIndex=0;groupIndex<groups.length;groupIndex++){await click(document.querySelectorAll('.ax-package-section .ax-group-tabs button')[groupIndex]);for(let fileIndex=0;fileIndex<3;fileIndex++){await click(document.querySelectorAll('.ax-package-filelist button')[fileIndex]);assert(document.querySelector('.ax-package-section figcaption').textContent.includes(globalThis.AxisXEngineering.artifactsFor(groups[groupIndex].id)[fileIndex].name));assert(document.querySelector('.ax-package-section .ax-asset').textContent.length>100);}}result.interactions.push('4 delivery directions × 3 package files switch correctly');
 await render('/contact');await click(document.querySelector('.email-panel-body>.ax-primary'));await click([...document.querySelectorAll('.ax-request-products label')].find(x=>x.textContent==='DeepSWE').querySelector('input'));await click(document.querySelector('.ax-modal-toolbar button'));await click(document.querySelector('.email-panel-body>.ax-primary'));assert([...document.querySelectorAll('.ax-request-products label')].find(x=>x.textContent==='DeepSWE').querySelector('input').checked);await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Contact brief preserves product choices across closing and reopening');
 history.replaceState({},'','/');assert.equal(routeFromLocation().lang,'zh');history.replaceState({},'','/en/products');assert.equal(routeFromLocation().lang,'en');assert.equal(routeFromLocation().path,'/products');history.replaceState({},'','/zh/products');assert.equal(routeFromLocation().lang,'zh');result.interactions.push('Chinese default and bilingual route resolution');
 await act(async()=>client.unmount());dom.window.close();
 console.log(JSON.stringify(result,null,2));writeFileSync('VALIDATION.json',JSON.stringify(result,null,2)+'\n');
}finally{rmSync(temp,{recursive:true,force:true});}
