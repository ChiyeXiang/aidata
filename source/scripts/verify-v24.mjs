import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdtempSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import React,{act} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {EXPERT_PROFILES} from '../src/expert-profiles.js';
import {CASES,STATS,DOMAINS} from '../src/content.js';
import {PRODUCT_GUIDES,guideFor} from '../src/catalog/explainers.js';
import {recoverRecords,linearFit,eulerTrace,responseDb,shutdownModel} from '../src/verification.js';
import '../src/catalog/catalog.js';
import '../src/catalog/engineering.js';
import '../src/catalog/dataset-examples.js';
import '../src/catalog/dataset-explorer.js';
const {datasets,groups}=globalThis.AxisXCatalog;
const {exampleFor,assetFor,renderAsset}=globalThis.AxisXExplorer;
const root=process.cwd(),temp=mkdtempSync(join(root,'.verify-'));
const routes=['/','/products','/services','/methodology','/delivery','/work','/meridian','/quality','/future','/architect','/lab','/trust','/about','/experts','/edge','/contact',...CASES.map(c=>'/work/'+c.slug)];
const result={version:'24.0.0',datasets:datasets.length,cases:CASES.length,routes:0,examples:0,assets:0,interactions:[],browser_visual_qa:'This script checks DOM behavior. Browser layout is inspected separately.'};
assert.equal(Object.keys(PRODUCT_GUIDES).length,24);assert.equal(DOMAINS.zh.length,12);assert.equal(DOMAINS.en.length,12);
for(const d of datasets)for(const lang of ['zh','en']){
 const guide=guideFor(d.id,lang);for(const key of ['purpose','use','input','output','acceptance','example','difference'])assert(guide[key]?.length>12,d.id+' '+lang+' '+key);
 assert(PRODUCT_GUIDES[d.id].related.every(id=>datasets.some(x=>x.id===id)&&id!==d.id));
}
assert.equal(recoverRecords('{"id":"r1","parent":null}\n{"id":"r2","parent":"r1"}\n{"id":"r3"').records.length,2);
assert.equal(recoverRecords('{"id":"r1","parent":"missing"}').linked,false);
assert.equal(recoverRecords('{"id":"r1","parent":"r1"}').linked,false);
assert.equal(recoverRecords('{"id":"r1","parent":"r2"}\n{"id":"r2","parent":"r1"}').linked,false);
assert.equal(recoverRecords('{"id":"r1","parent":null}\n{"id":"r1","parent":null}').unique,false);
assert.equal(recoverRecords('{"id":"","parent":null}').rejected.length,1);
assert.deepEqual(linearFit([[0,1],[1,3],[2,5],[3,7]]),{a:2,b:1,residual:0});
assert(Math.abs(eulerTrace(.2,5).at(-1)[1]-.32768)<1e-12);
assert(Math.abs(responseDb(10)-(-20.043213737826427))<1e-10);
assert.equal(shutdownModel({awaitCancellation:false,clearRegistry:true}).ordered,false);
result.interactions.push('24 bilingual explanations and deterministic verification formulas, including damaged records and cyclic parents');
assert.equal(datasets.length,24);assert.equal(new Set(datasets.map(d=>d.id)).size,24);assert.equal(CASES.length,10);
for(const group of groups)assert.equal(datasets.filter(d=>d.group===group.id).length,group.count);
for(const d of datasets){assert(d.description&&d.tasks.length&&d.structure.length&&d.evaluation);const e=exampleFor(d.id);if(!e)continue;result.examples++;for(const a of [...e.inputs,...e.artifacts,e.reference]){assert(renderAsset(a).length>20);result.assets++;}for(const stage of e.stages)assert(assetFor(e,stage.asset),d.id+' missing stage asset '+stage.asset);}
try{
 await build({entryPoints:['src/main.jsx'],outfile:join(temp,'site.mjs'),bundle:true,platform:'node',format:'esm',target:'node20',external:['react','react-dom','react-dom/client'],loader:{'.css':'empty','.woff':'empty'},define:{'import.meta.env.BASE_URL':'"/"','import.meta.env.VITE_ARCHITECT_API_URL':'""','import.meta.env.VITE_PUBLIC_SITE_URL':'"https://example.test"'},logLevel:'silent'});
 const {JSDOM}=await import('jsdom');
 const dom=new JSDOM('<!doctype html><html><body><div id="test-root"></div></body></html>',{url:'https://example.test/zh',pretendToBeVisual:true});
 for(const name of ['window','document','navigator','HTMLElement','HTMLDialogElement','Event','MouseEvent','KeyboardEvent','localStorage','history','location'])Object.defineProperty(globalThis,name,{configurable:true,value:dom.window[name]});
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;
 let motionReduced=true;
 globalThis.requestAnimationFrame=dom.window.requestAnimationFrame.bind(dom.window);globalThis.cancelAnimationFrame=dom.window.cancelAnimationFrame.bind(dom.window);dom.window.HTMLElement.prototype.scrollIntoView=function(){};
 dom.window.matchMedia=()=>({get matches(){return motionReduced;},addEventListener(){},removeEventListener(){}});
 dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};dom.window.HTMLDialogElement.prototype.close=function(){this.open=false;};
 dom.window.HTMLMediaElement.prototype.play=()=>Promise.resolve();dom.window.HTMLMediaElement.prototype.pause=()=>{};
 const {SiteView,routeFromLocation}=await import(pathToFileURL(join(temp,'site.mjs')).href);
 for(const lang of ['zh','en'])for(const path of routes){
  const html=renderToStaticMarkup(React.createElement(SiteView,{route:{lang,path,search:'',navigate(){}}}));
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,lang+' '+path+' must have exactly one h1');
  assert(!/(百度|字节跳动|阿里云|高德地图|比亚迪|广汽传祺|中国航空工业|金邦达|多邻国|学而思|威士顿|文思海辉|高新数科|数据堂|Baidu|ByteDance|Alibaba Cloud|Duolingo|Pactera|Datatang|Goldpac|GAC Trumpchi)/i.test(html),'Named client remains on '+lang+path);
  for(const [,src] of html.matchAll(/(?:src|data-src|poster)="(\/[^\"]+)"/g)){assert(existsSync(resolve(root,'public',src.slice(1))),'Missing asset '+src);}
  for(const [,href] of html.matchAll(/href="(\/(?:zh|en)(?:[^\"]*))"/g)){const target=new URL(href.replaceAll('&amp;','&'),'https://example.test');const path=target.pathname.slice(3).replace(/\/$/,'')||'/';assert(routes.includes(path),'Broken route '+href);}
  if(path==='/'||path==='/products'){for(const d of datasets)assert(html.includes('data-product-id="'+d.id+'"'),'Missing index product '+d.id);}
  if(path==='/')for(const [value] of STATS[lang])assert(html.includes(value));
  result.routes++;
 }
 // Language audit excludes supplied source artifacts and language-switch labels.
 const languageAudit=[];
 for(const path of routes){const markup=renderToStaticMarkup(React.createElement(SiteView,{route:{lang:'en',path,search:'',navigate(){}}}));const fragment=new JSDOM(markup).window.document;fragment.querySelectorAll('.ax-asset,.language-link,.eyebrow,.ax-kicker,.brand-type small').forEach(n=>n.remove());const walker=fragment.createTreeWalker(fragment.body,4);let node;const mixed=[];while((node=walker.nextNode()))if(/[\u3400-\u9fff]/.test(node.textContent))mixed.push(node.textContent.trim());if(mixed.length)languageAudit.push({path,text:mixed});}
 assert.deepEqual(languageAudit,[],'English pages contain untranslated Chinese UI');
 // DOM integration checks exercise state transitions without launching a browser.
 const {createRoot}=await import('react-dom/client');
 const container=document.getElementById('test-root'),client=createRoot(container);
 let currentRoute;
 const mount=(path='/',search='',lang='zh')=>{currentRoute={path,search,lang,navigate(to,nextLang=lang){const url=new URL(to,'https://example.test');mount(url.pathname,url.search,nextLang);}};client.render(React.createElement(SiteView,{route:currentRoute}));};
 const render=(path='/',search='',lang='zh')=>act(async()=>mount(path,search,lang));
 const click=async el=>{assert(el,'Missing clickable target');await act(async()=>{el.dispatchEvent(new MouseEvent('click',{bubbles:true}));});};
 const button=text=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(text));
 await render();assert.equal(document.querySelectorAll('[data-product-id]').length,24);
 for(const d of datasets){await click(document.querySelector('[data-product-id="'+d.id+'"] .ax-product-name'));assert(document.querySelector('dialog[open]'),'Detail did not open');assert(document.querySelector('.ax-detail-heading h2').textContent.includes(d.name));assert(document.querySelector('[data-guide="'+d.id+'"]'));assert(document.querySelector('.ax-product-explanation').textContent.includes(guideFor(d.id,'zh').acceptance));await click(document.querySelector('.ax-modal-toolbar button'));assert(!document.querySelector('dialog[open]'));}
 result.interactions.push('24 product detail open / close journeys');
 for(const lang of ['zh','en']){
  await render('/products','',lang);await click(document.querySelector('[data-product-id="deepswe"] .ax-product-name'));
  await click(document.querySelector('.ax-review-enter'));assert(document.querySelector('.rv-review'));
  const fileButtons=[...document.querySelectorAll('.rv-files>button')];assert(fileButtons.length>1);
  await click(fileButtons[1]);assert(document.querySelector('.rv-toolbar').textContent.includes(fileButtons[1].querySelector('strong').textContent));
  await click(document.querySelector('.rv-toolbar button'));assert.equal(document.querySelectorAll('.rv-canvas figure').length,2);
  const stages=[...document.querySelectorAll('.rv-process nav button')], before=document.querySelector('.rv-process-note').textContent;await click(stages.at(-1));assert.notEqual(document.querySelector('.rv-process-note').textContent,before);assert.equal(document.querySelector('.rv-process nav [aria-pressed=true]'),stages.at(-1));assert(document.querySelector('.rv-toolbar').textContent.includes(exampleFor('deepswe',lang).stages.at(-1).asset));
  await act(async()=>document.querySelector('.rv-files').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})));assert.equal(document.querySelector('.rv-files [aria-current=true]'),document.querySelector('.rv-files>button'));
  await click(document.querySelector('.rv-head .ax-primary'));assert(JSON.parse(localStorage.getItem('axisx-data-atlas-selection-v1')).includes('deepswe'));
  await click(document.querySelector('.rv-head .ax-primary'));assert(!JSON.parse(localStorage.getItem('axisx-data-atlas-selection-v1')).includes('deepswe'));
  await click(document.querySelector('.rv-head .ax-outline'));assert(!document.querySelector('.rv-review'));assert(document.querySelector('.ax-detail-heading'));
  await click(document.querySelector('.ax-modal-toolbar button'));
 }
 await render();
 result.interactions.push('Bilingual full-screen review, material selection, reference comparison, process-to-file navigation, keyboard navigation, saved shortlist and exit');

 await click(document.querySelector('[data-product-id="ale"] .ax-pick'));await click(document.querySelector('[data-product-id="scicode"] .ax-pick'));assert.equal(JSON.parse(localStorage.getItem('axisx-data-atlas-selection-v1')).length,2);assert(document.querySelector('.ax-dock').textContent.includes('02'));
 await click(button('对比规格'));assert(document.querySelector('.ax-compare').textContent.includes('SciCode'));await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Persistent shortlist and specification comparison');
 await click(document.querySelector('[data-product-id="chartography"] .ax-product-name'));await click(document.getElementById('ax-tab-sample'));assert(document.querySelector('.ax-file-viewer'));const files=[...document.querySelectorAll('.ax-file-tabs button')];await click(files.at(-1));assert(document.querySelector('.ax-file-tabs button[aria-pressed=true]').textContent.includes(exampleFor('chartography').reference.name));await click(document.getElementById('ax-tab-trace'));await click([...document.querySelectorAll('.ax-stages button')].at(-1));assert.equal(document.querySelector('.ax-stages button[aria-current=step]').textContent,document.querySelector('.ax-stages li:last-child button').textContent);await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Input/reference material switching and trace step navigation');
 await click(document.querySelector('.header-actions .header-cta'));const input=document.querySelector('.ax-request-fields input');await act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(input,'Custom model goal');input.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(document.querySelector('.ax-request-fields input').value,'Custom model goal');
 const mail=document.querySelector('.ax-request-actions a');assert(new URL(mail.href).searchParams.get('body').includes('SciCode'));assert(new URL(mail.href).searchParams.get('body').includes('Custom model goal'));assert.equal(new URL(mail.href).pathname,'kevin@ziwuxx.com');assert(!document.querySelector('.ax-request button[type="submit"]'));await click(document.querySelector('.ax-modal-toolbar button'));await click(document.querySelector('.header-actions .header-cta'));assert.equal(document.querySelector('.ax-request-fields input').value,'Custom model goal');await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Edited request persists across dialog close and is serialized into the email draft');
 await render('/products');assert.equal(document.querySelectorAll('.fx-product-row').length,24);await click([...document.querySelectorAll('.ax-group-tabs button')].find(b=>b.textContent.includes('行业定制')));assert.equal(document.querySelectorAll('.fx-product-row').length,2);await click(button('重置筛选'));assert.equal(document.querySelectorAll('.fx-product-row').length,24);result.interactions.push('Category filtering and reset');
 await render('/products','?dataset=scicode&view=trace&step=2');assert(document.querySelector('dialog[open]'));assert(document.querySelector('#ax-tab-trace[aria-selected=true]'));result.interactions.push('Shared product URL opens the specified trace view');
 await render('/quality');for(const q of globalThis.AxisXEngineering.qualityMethods){await click([...document.querySelectorAll('.ax-quality-tabs button')].find(b=>b.textContent.includes(q.name)));assert.equal(document.querySelector('.ax-quality-panel h3').textContent,q.headline);}result.interactions.push('All 6 quality dimensions reveal their acceptance evidence');
 await render('/delivery');for(let groupIndex=0;groupIndex<groups.length;groupIndex++){await click(document.querySelectorAll('.ax-package-section .ax-group-tabs button')[groupIndex]);for(let fileIndex=0;fileIndex<3;fileIndex++){await click(document.querySelectorAll('.ax-package-filelist button')[fileIndex]);assert(document.querySelector('.ax-package-section figcaption').textContent.includes(globalThis.AxisXEngineering.artifactsFor(groups[groupIndex].id)[fileIndex].name));assert(document.querySelector('.ax-package-section .ax-asset').textContent.length>100);}}result.interactions.push('4 delivery directions × 3 package files switch correctly');
 await render('/contact');await click(document.querySelector('.email-panel-body>.ax-primary'));await click([...document.querySelectorAll('.ax-request-products label')].find(x=>x.textContent==='DeepSWE').querySelector('input'));await click(document.querySelector('.ax-modal-toolbar button'));await click(document.querySelector('.email-panel-body>.ax-primary'));assert([...document.querySelectorAll('.ax-request-products label')].find(x=>x.textContent==='DeepSWE').querySelector('input').checked);await click(document.querySelector('.ax-modal-toolbar button'));result.interactions.push('Contact brief preserves product choices across closing and reopening');
 history.replaceState({},'','/');assert.equal(routeFromLocation().lang,'zh');history.replaceState({},'','/en/products');assert.equal(routeFromLocation().lang,'en');assert.equal(routeFromLocation().path,'/products');history.replaceState({},'','/zh/products');assert.equal(routeFromLocation().lang,'zh');result.interactions.push('Chinese default and bilingual route resolution');

 // V19: actual state changes in the new buyer-facing controls.
 const setValue=async(selector,value)=>{const el=document.querySelector(selector);assert(el,selector);await act(async()=>{const proto=el.tagName==='TEXTAREA'?dom.window.HTMLTextAreaElement.prototype:dom.window.HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,String(value));el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));});};
 await render('/');
 await click(document.querySelector('[data-product-id="ale"] .ax-product-name'));
 await click(document.querySelector('.ax-related-products button'));
 assert.notEqual(document.querySelector('[data-guide]').dataset.guide,'ale');
 const priorName=document.querySelector('.ax-detail-heading h2').textContent;
 await click(document.querySelector('.ax-product-pagination button:last-child'));
 assert.notEqual(document.querySelector('.ax-detail-heading h2').textContent,priorName);
 await click(document.querySelector('.ax-modal-toolbar button'));
 for(const id of ['ale','terminal-3','terminal-science','chartography','scicode']){
  await click(document.getElementById('ax-show-'+id));await click([...document.querySelectorAll('.ax-segment button')].at(-1));assert(document.querySelector('[data-verifier="'+id+'"]'));
  if(id==='ale'){await setValue('input[aria-label="M3 收入"]',200);assert(document.querySelector('.vx-values').textContent.includes('420'));}
  if(id==='terminal-3'){await setValue('.vx-editor textarea','{"id":"r1","parent":"r1"}');assert(document.querySelector('.vx-checks [data-check=review]'));}
  if(id==='terminal-science'){await click(document.querySelector('.vx-options button:last-child'));assert(!document.querySelector('.vx-values').textContent.includes('0.0000'));}
  if(id==='chartography'){await setValue('input[aria-label="图表读数"]',-18);assert(document.querySelector('.vx-checks [data-check=review]'));}
  if(id==='scicode'){await setValue('input[aria-label="Euler 步长"]',.1);assert(document.querySelector('.vx-values').textContent.includes('0.590490'));}
  await click(document.querySelector('.vx-reset'));
 }
 result.interactions.push('5 interactive product checks respond to changed values; reset restores the original example');
 await render('/work');assert(!document.querySelector('[data-project-company]'));assert(!document.querySelector('#project-experience'));
 result.interactions.push('All named-client showcase sections removed');
 await render('/meridian','?view=films');const originalFilm=document.querySelector('.ax-film video').getAttribute('src');await click(document.querySelectorAll('.ax-film-list button')[2]);assert.notEqual(document.querySelector('.ax-film video').getAttribute('src'),originalFilm);assert(document.querySelector('.ax-film-poster'));assert(!document.querySelector('.ax-film .ax-media-player.is-ready'));await act(async()=>document.querySelector('.ax-film video').dispatchEvent(new Event('loadeddata',{bubbles:true})));assert(document.querySelector('.ax-film .ax-media-player.is-ready'));assert(!document.querySelector('.ax-film video').hasAttribute('controls'));assert(!document.querySelector('.ax-film video').hasAttribute('autoplay'));
 result.interactions.push('Workflow film selection changes the video; poster clears on decoded frame; frameless playback with reduced motion respected');
 await render('/lab','?demo=finance');await setValue('input[aria-label="政策阈值"]',.7);assert.equal(document.querySelectorAll('.vx-review-desk [data-check=review]').length,0);
 await render('/lab','?demo=medical');await click(document.querySelector('.vx-review-desk .vx-options button:last-child'));assert.equal(document.querySelectorAll('.vx-review-desk [data-check=review]').length,2);
 await render('/lab','?demo=agent');await click(document.querySelector('.vx-review-desk .vx-options button:last-child'));assert(document.querySelector('.trace-mode-switch button:last-child').classList.contains('active'));assert.equal(document.querySelectorAll('.vx-review-desk [data-check=review]').length,0);
 await render('/lab','?demo=swe');await click(document.querySelector('.vx-toggles input'));assert.equal(document.querySelectorAll('.vx-review-desk [data-check=review]').length,2);
 result.interactions.push('4 workflow acceptance controls change visible outcomes; agent path shares state with the main trace');
 await render('/');assert(document.querySelector('.ax-site-rail nav a[href="/zh/products"]'));assert(!document.querySelector('.ax-splash'),'Reduced-motion visitors must not receive the splash');assert([...document.querySelectorAll('.loop-video video')].every(v=>!v.hasAttribute('autoplay')));
 const image=document.querySelector('.ax-hero-instrument img');assert(image);await act(async()=>image.dispatchEvent(new Event('load',{bubbles:true})));assert(document.querySelector('.ax-hero-instrument .ax-progressive.is-ready'));
 await click(document.getElementById('ax-show-ale'));await act(async()=>document.getElementById('ax-show-ale').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true})));assert.notEqual(document.querySelector('.ax-sample-tabs [aria-selected=true]').id,'ax-show-ale');
 result.interactions.push('SVG navigation, genuine image loading state, sample tab keyboard navigation, reduced-motion splash/video defaults');
 await click(document.querySelector('.ax-custom-data button'));assert(document.querySelector('.ax-custom-fields'));assert(document.querySelector('.ax-custom-check input').checked);
 await setValue('.ax-custom-fields input','Industrial inspection');await setValue('.ax-custom-fields textarea','Inspect annotations and verify expert agreement');
 assert(new URL(document.querySelector('.ax-request-actions a').href).searchParams.get('body').includes('Industrial inspection'));
 assert(new URL(document.querySelector('.ax-request-actions a').href).searchParams.get('body').includes('自定义数据'));
 await click(document.querySelector('.ax-modal-toolbar button'));await click(document.querySelector('.ax-custom-data button'));assert.equal(document.querySelector('.ax-custom-fields input').value,'Industrial inspection');await click(document.querySelector('.ax-modal-toolbar button'));
 await render('/about');assert.equal(document.querySelectorAll('.domain-grid>div').length,12);
 await render('/work');assert.equal(document.querySelectorAll('.work-grid .case-card .ax-progressive img').length,10);
 for(const c of CASES){await render('/work/'+c.slug);assert(document.querySelector('.ax-case-native-film video[loop]:not([controls])'));await click(document.querySelector('.ax-case-workspace-toolbar button:first-child'));assert(document.querySelector('.ax-case-workspace img'));}
 result.interactions.push('Custom data scope survives reopening and enters the email brief; 12 domain categories; 10 workbench concepts with matching Meridian walkthroughs');


 // V20: expert filtering, detail state, research evidence access and supplied scene navigation.
 const selectValue=async(selector,value)=>{const el=document.querySelector(selector);assert(el,selector);await act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLSelectElement.prototype,'value').set.call(el,value);el.dispatchEvent(new Event('change',{bubbles:true}));});};
 await render('/experts','','en');assert.equal(document.querySelectorAll('.fx-profile-row').length,30);assert(document.querySelector('main[lang="en"]'));assert(document.querySelector('.fx-expert-count').textContent.includes('900+'));
 await selectValue('select[aria-label="Expert domain"]','Law');assert.equal(document.querySelectorAll('.fx-profile-row').length,3);assert(document.querySelector('.fx-profile-detail h3').textContent.includes('Commercial law'));
 await selectValue('select[aria-label="Expert region"]','APAC');assert.equal(document.querySelectorAll('.fx-profile-row').length,1);await setValue('input[aria-label="Search expert profiles"]','nonexistent-skill');assert.equal(document.querySelectorAll('.fx-profile-row').length,0);assert(document.querySelector('.fx-empty'));assert(!document.querySelector('.fx-console-cta'));
 await click(button('Reset filters'));await selectValue('select[aria-label="Expert role"]','Reviewer');assert.equal(document.querySelectorAll('.fx-profile-row').length,EXPERT_PROFILES.filter(p=>p.role==='Reviewer').length);
 await click(button('Reset filters'));await setValue('input[aria-label="Search expert profiles"]','AX-107');assert.equal(document.querySelectorAll('.fx-profile-row').length,1);assert(document.querySelector('.fx-profile-detail h3').textContent.includes('Numerical methods'));
 const expertMail=new URL(document.querySelector('.fx-console-cta').href);assert(expertMail.searchParams.get('body').includes('AX-107'));assert(expertMail.searchParams.get('body').includes('Task goal:'));
 await click(button('Reset filters'));await click([...document.querySelectorAll('.fx-profile-row')].find(n=>n.textContent.includes('AX-411')));assert(document.querySelector('.fx-profile-detail h3').textContent.includes('Experiment design'));
 for(const p of EXPERT_PROFILES){await click([...document.querySelectorAll('.fx-profile-row')].find(n=>n.textContent.includes(p.id)));assert(document.querySelector('.fx-profile-detail').textContent.includes(p.en.education));assert(document.querySelector('.fx-profile-detail').textContent.includes(p.en.task));}assert(document.querySelector('.fx-directory footer').textContent.includes('synthetic')); 
 result.interactions.push('Expert directory: search, intersecting domain/region/role filters, empty state, reset, profile selection and scoped email draft; all public profiles marked illustrative');
 await render('/edge','','en');assert.equal(document.querySelectorAll('.fx-research-metrics>div').length,4);assert(document.querySelector('.fx-research-metrics').textContent.includes('1,593'));
 await click(button('Check numeric tolerance'));assert(document.querySelector('.fx-pass'));
 await selectValue('select[aria-label="Evidence version"]','prior');await click(button('Check numeric tolerance'));assert(document.querySelector('.fx-fail'));
 await setValue('input[aria-label="Candidate revenue answer"]','20654.64');await click(button('Check numeric tolerance'));assert(document.querySelector('.fx-pass'));
 await setValue('input[aria-label="Candidate revenue answer"]','');await click(button('Check numeric tolerance'));assert(document.querySelector('.fx-fail'));
 await selectValue('select[aria-label="Evidence viewer role"]','public');assert(document.querySelector('.fx-restricted'));assert(!document.querySelector('input[aria-label="Candidate revenue answer"]'));assert(!document.querySelector('.fx-lens-evidence').textContent.includes('20,654.64'));
 await selectValue('select[aria-label="Evidence viewer role"]','audit');assert(document.querySelector('input[aria-label="Candidate revenue answer"]'));
 result.interactions.push('Lifelong evidence demo: version selection changes the reference, tolerance accepts/rejects inputs, blank input fails, restricted role hides the numeric reference');
 await render('/meridian','?view=screens');const sceneTabs=[...document.querySelectorAll('.fx-screen-tabs [role=tab]')];assert.equal(sceneTabs.length,10);
 for(const tab of sceneTabs){await click(tab);assert.equal(document.querySelector('#meridian-scene-panel').getAttribute('aria-labelledby'),tab.id);assert(document.querySelector('#meridian-scene-panel img').src.includes(tab.id.replace('scene-tab-','')+'-v20.png'));}
 await act(async()=>document.querySelector('.fx-screen-tabs [aria-selected=true]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})));assert.equal(document.querySelector('.fx-screen-tabs [aria-selected=true]').id,'scene-tab-finance');
 result.interactions.push('All ten uploaded Meridian scenes switch with meaningful captions and full-image links; keyboard navigation selects the correct panel');
 await render('/methodology');assert(!document.querySelector('.section-head .eyebrow'));
 await render('/products');assert(!document.querySelector('.ax-product-table'));await click(document.querySelector('.fx-product-row h3 button'));assert(document.querySelector('dialog[open]'));
 result.interactions.push('Removed decorative section labels; catalogue uses expandable editorial rows with working detail and procurement actions');


 await render('/experts','','zh');assert(document.querySelector('main[lang="zh-CN"]'));assert(document.querySelector('.fx-directory').textContent.includes('财务分析'));
 await selectValue('select[aria-label="专家领域"]','Law');assert(document.querySelector('.fx-profile-detail h3').textContent.includes('商事法律'));
 await click(button('重置筛选'));await setValue('input[aria-label="搜索专家档案"]','数值方法');assert.equal(document.querySelectorAll('.fx-profile-row').length,1);
 await render('/edge','','zh');assert(document.querySelector('.fx-edge-hero h1').getAttribute('aria-label').includes('下一代能力'));assert(document.querySelector('.fx-lifelong-lens[lang="zh-CN"]'));
 await click(button('核验数值容差'));assert(document.querySelector('.fx-pass'));
 await selectValue('select[aria-label="证据访问角色"]','public');assert(!document.querySelector('.fx-revenue'));assert(document.querySelector('.fx-restricted').textContent.includes('无法访问'));
 await render('/work');assert.equal(document.querySelectorAll('.ax-client-logos img').length,0);
 await render('/');assert(document.querySelector('.ax-portfolio-note').textContent.includes('专属数据'));
 const heroFirst=document.querySelector('.ax-product-window img').src;await click(document.querySelectorAll('.ax-window-tabs button')[1]);assert.notEqual(document.querySelector('.ax-product-window img').src,heroFirst);
 assert(document.querySelector('.ax-rolling[aria-label="900+"]'));assert(!document.querySelector('.ax-digit.is-rolling'));assert(!document.querySelector('.ax-route-splash'));
 await render('/products','','en');
 for(const d of datasets){await click(document.querySelector('[data-product-id="'+d.id+'"] .ax-product-name'));await click(document.getElementById('ax-tab-sample'));assert(!/[\u3400-\u9fff]/.test(document.querySelector('.ax-question').textContent));await click(document.getElementById('ax-tab-trace'));assert(!/[\u3400-\u9fff]/.test(document.querySelector('.ax-trace-stage h3').textContent));assert(!/[\u3400-\u9fff]/.test(document.querySelector('.ax-trace-stage>p').textContent));await click(document.querySelector('.ax-modal-toolbar button'));}
 result.interactions.push('V21: Chinese and English expert/evidence controls; Chinese search; 24 English sample instructions and trace copy; logo-free project experience; expanding portfolio; hero scene switching; reduced-motion fallbacks');
 // V22: the new research demo changes data rather than only selection styling.
 for(const lang of ['zh','en']){
  await render('/future','',lang);assert.equal(document.querySelector('main h1').textContent,'HI, DATA.');assert(!document.querySelector('.roadmap-note'));assert.equal(document.querySelectorAll('.hz-directions article').length,3);assert.equal(document.querySelectorAll('.hz-horizons article').length,3);assert.equal(document.querySelector('.hz-motion-toggle').getAttribute('aria-pressed'),'true');await click(document.querySelector('.hz-motion-toggle'));assert.equal(document.querySelector('.hz-motion-toggle').getAttribute('aria-pressed'),'false');await click(document.querySelector('.hz-motion-toggle'));assert.equal(document.querySelector('.hz-motion-toggle').getAttribute('aria-pressed'),'true');
  await render('/edge','',lang);assert.equal(document.querySelectorAll('.a2a-scenarios button').length,3);assert.equal(document.querySelectorAll('.a2a-research-axes article').length,4);
  await click(document.querySelector('.a2a-step-controls button:last-child'));assert(document.querySelector('.a2a-trace li:nth-child(2) [aria-current=step]'));
  await click(document.querySelectorAll('.a2a-scenarios button')[1]);assert(document.querySelector('.a2a-trace li:first-child [aria-current=step]'));assert(document.querySelector('.a2a-trace').textContent.includes(lang==='zh'?'重试前':'before retrying'));
  await click(document.querySelectorAll('.a2a-scenarios button')[2]);assert.equal(document.querySelector('.a2a-inspector select').value,'v1');await click(document.querySelector('.a2a-inspector .ax-primary'));assert(document.querySelector('.a2a-wait'));
  await selectValue('.a2a-inspector select','v2');assert(!document.querySelector('.a2a-wait'));await click(document.querySelector('.a2a-inspector .ax-primary'));assert(document.querySelector('.a2a-ok'));
  let exported;const originalCreate=URL.createObjectURL,originalRevoke=URL.revokeObjectURL,originalClick=dom.window.HTMLAnchorElement.prototype.click;
  URL.createObjectURL=blob=>{exported=blob;return 'blob:axisx-test';};URL.revokeObjectURL=()=>{};dom.window.HTMLAnchorElement.prototype.click=function(){assert.equal(this.download,'AxisX-A2A-001-research-sample.json');};
  await click(document.querySelector('.a2a-download'));const fixture=JSON.parse(await exported.text());assert.equal(fixture.scenario,'mismatch');assert.equal(fixture.suppliedVersion,'v2');assert.equal(fixture.validation,'accepted');assert.equal(fixture.trace.length,4);URL.createObjectURL=originalCreate;URL.revokeObjectURL=originalRevoke;dom.window.HTMLAnchorElement.prototype.click=originalClick;
 }
 result.interactions.push('V22: bilingual HI, DATA future page, reduced-motion pause/play controls, 3 A2A scenarios, trace stepping and reset, evidence mismatch/recovery, downloadable 4-event research fixture; English UI audit passes on all routes');
 await render('/');await click(document.querySelector('.pn-nav>button[data-nav="index"]'));assert(document.querySelector('.pn-panel a[href="/zh/future"]'));await click(document.querySelector('.pn-heading>button'));assert(!document.querySelector('.stats-caption'));assert(document.querySelector('.fx-entrance-visual img[src*="expert-network"]'));assert(document.querySelector('.dc-research-art img[src*="memory-r23"]'));for(const [v] of STATS.zh)assert(v.endsWith('+'));
 for(const id of ['ale','terminal-3','terminal-science','chartography','scicode']){await click(document.getElementById('ax-show-'+id));assert.equal(document.querySelector('.mx-studio').dataset.studio,id);const first=document.querySelector('.mx-context strong').textContent;await click(document.querySelector('.mx-studio footer button'));assert(document.querySelector('.mx-state').textContent.includes('参考结果'));await click(document.querySelector('.mx-studio footer button'));assert(document.querySelector('[data-verifier="'+id+'"]'));await click(document.querySelector('.mx-studio footer button'));assert.equal(document.querySelector('.mx-context strong').textContent,first);}
 result.interactions.push('V23: 30 detailed bilingual expert examples, all client names removed on 52 routes, future in top navigation, four plus metrics, two home research images, all five Meridian workspaces navigate inputs/references/checks');
 // V24: explicit navigation, error recovery and linked research states.
 for(const lang of ['zh','en']){
  await render('/','',lang);assert.equal(!!document.querySelector('.ax-site-rail'),lang==='zh');
  for(let i=0;i<4;i++){await click(document.querySelectorAll('.ax-live-controls>div button')[i]);assert.equal(document.querySelectorAll('.ax-live-controls>div button')[i].getAttribute('aria-pressed'),'true');}
  assert(document.querySelector('.ax-live-package').textContent.includes('review_record.json'));
  await click(document.querySelectorAll('.ax-window-tabs button')[2]);await click(document.querySelectorAll('.ax-live-controls>div button')[1]);assert(document.querySelector('.ax-live-document').textContent.includes('y = 2x + 1'));
  await render('/meridian','',lang);await click(document.getElementById('hub-demos'));assert.equal(currentRoute.path,'/meridian');assert(document.querySelector('.workflow-lab-page.is-embedded'));assert.equal(document.querySelectorAll('main').length,1);assert.equal(document.querySelectorAll('h1').length,1);
  await click(document.querySelectorAll('.lab-demo-tab')[2]);assert(currentRoute.search.includes('view=demos'));assert(document.querySelector('.trace-mode-switch'));
  await click(document.getElementById('hub-films'));assert(document.querySelector('.ax-film video[loop]:not([controls])'));
  for(let i=0;i<CASES.length;i++){await click(document.querySelectorAll('.ax-film-list button')[i]);assert(document.querySelector('.ax-film video').src.endsWith(lang==='en'?CASES[i].videoEn:CASES[i].video));}
  const before=document.querySelector('.ax-film video');await act(async()=>before.dispatchEvent(new Event('error')));assert(document.querySelector('.ax-media-recovery'));await click(document.querySelector('.ax-media-recovery button'));assert.notEqual(document.querySelector('.ax-film video'),before);assert(!document.querySelector('.ax-media-recovery'));
  await click(document.getElementById('hub-screens'));assert(document.querySelector('.fx-screen-stage img'));await click(document.getElementById('hub-overview'));assert(document.querySelector('.meridian-reel video'));
  await render('/experts','',lang);await click(document.querySelector('[data-region="AMER"]'));assert.equal(document.querySelector('.fx-directory-toolbar select:nth-of-type(1)')?.value||'','All domains');assert.equal(document.querySelectorAll('.fx-profile-row').length,EXPERT_PROFILES.filter(p=>p.region==='AMER').length);
  await click(document.querySelectorAll('.ax-expert-domains button')[1]);assert.equal(document.querySelectorAll('.fx-profile-row').length,1);assert(document.querySelector('.fx-profile-detail').textContent.includes(lang==='en'?'Americas':'美洲'));
  await render('/edge','',lang);await setValue('input[type=range][id=lifelong-snapshot]',0);assert(document.querySelector('.fx-revenue').textContent.includes('20,654.64'));await setValue('input[type=range][id=lifelong-snapshot]',1);assert(document.querySelector('.fx-revenue').textContent.includes('19,991.34'));
  await click(document.querySelector('.ax-flow-play'));assert(document.querySelector('.a2a-trace li:last-child [aria-current=step]')); // reduced-motion playback completes without animation
 }
 result.interactions.push('V24: four-step bilingual hero, English rail removal, Meridian tab navigation and embedded demos, all 20 localized film sources, media-error retry, map + domain filtering, linked Lifelong timeline and A2A reduced-motion playback');
 // Motion entry and cleanup without asserting visual timing in a simulated DOM.
 await render('/','','en');
 motionReduced=false;
 const observed=[];dom.window.IntersectionObserver=globalThis.IntersectionObserver=class{constructor(callback){this.callback=callback;observed.push(this);}observe(target){this.target=target;}disconnect(){this.disconnected=true;}unobserve(){}};
 await render('/edge','','en');await act(async()=>{for(const o of observed)if(o.target)o.callback([{target:o.target,isIntersecting:true}]);});assert(document.querySelector('.ax-split-title.is-revealed'));assert(document.querySelector('.ax-digit.is-rolling'));
 await act(async()=>window.dispatchEvent(new Event('axisx:navigation')));assert(document.querySelector('.ax-route-pulse'));assert(!document.querySelector('.ax-route-splash'));
 result.interactions.push('V24: intersection-triggered digit wheels and split title; subsequent navigation uses a short progress pulse');

 // Shared directory and method controls.
 for(const lang of ['zh','en']){
  await render('/', '', lang);
  await click(document.querySelector('.pn-nav>button'));
  assert.equal(document.querySelectorAll('.pn-products a').length,24);
  await act(async()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})));
  assert(!document.querySelector('.pn-panel:not([inert])'));
  await click(document.querySelector('.pn-nav>button[data-nav="index"]'));
  assert.equal(document.querySelectorAll('.pn-columns a').length,16);
  await act(async()=>document.body.dispatchEvent(new Event('pointerdown',{bubbles:true})));
  assert(!document.querySelector('.pn-panel:not([inert])'));
  assert.equal(document.querySelectorAll('.dc-selector button').length,3);
  await click(document.querySelectorAll('.dc-selector button')[1]);
  assert(document.querySelector('.dc-scenes article.is-active a').getAttribute('href').endsWith('/edge'));
  assert.equal(document.querySelector('.dc-pause'),null);
  await click(document.querySelector('.menu-button'));
  assert.equal(document.querySelectorAll('.pn-mobile-groups a').length,16);
  await click(document.querySelector('.menu-button'));
  for(const path of ['/products','/work','/delivery']){
   await render(path,'',lang);
   const record=document.querySelector('.pi-record.is-current').textContent;
   await click(document.querySelectorAll('.pi-tabs button')[2]);
   assert.notEqual(document.querySelector('.pi-record.is-current').textContent,record);
   assert.equal(document.querySelector('.pi-tabs button[aria-pressed=true]').textContent.slice(0,2),'03');
  }
 }
 result.interactions.push('Bilingual product directory (24), site/mobile directory (16), Escape/outside close and 3 method studies');
 await render('/about');motionReduced=false;
 const nativeInterval=globalThis.setInterval,nativeClear=globalThis.clearInterval,oldObserver=globalThis.IntersectionObserver,timers=new Map();let timerId=0;
 globalThis.IntersectionObserver=class{constructor(cb){this.cb=cb}observe(target){this.cb([{target,isIntersecting:true,intersectionRatio:1}])}disconnect(){}unobserve(){}};
 globalThis.setInterval=(fn,delay)=>{timers.set(++timerId,{fn,delay});return timerId};
 globalThis.clearInterval=id=>{timers.delete(id)};
 try{
  await render('/');
  const fire=async delay=>{const timer=[...timers.values()].find(t=>t.delay===delay);assert(timer,'Missing timer '+delay);await act(async()=>timer.fn())};
  for(let cycle=0;cycle<2;cycle++){
   assert.equal(document.querySelector('.xf-field').dataset.view,'specimen');
   await fire(4200);assert.equal(document.querySelector('.xf-field').dataset.view,'workspace');
   await fire(2100);assert.equal(document.querySelectorAll('.ax-live-controls button[aria-pressed=true]')[0].textContent.trim()[0],'2');
   await fire(8400);assert.equal(document.querySelector('.xf-field').dataset.view,'specimen');
  }
  await click(document.querySelector('.xf-pin'));assert(document.querySelector('.xf-layer-note'));
  assert.equal(document.querySelector('.xf-play'),null);
  await act(async()=>document.querySelector('.xf-pin').dispatchEvent(new dom.window.FocusEvent('focusin',{bubbles:true})));
  assert(![...timers.values()].some(t=>t.delay===4200||t.delay===8400));
  await act(async()=>document.querySelector('.xf-pin').dispatchEvent(new dom.window.FocusEvent('focusout',{bubbles:true,relatedTarget:document.body})));
  await fire(4200);assert.equal(document.querySelector('.xf-field').dataset.view,'workspace');
  assert.equal(document.querySelector('.xf-scrubber'),null);
  assert.equal(document.querySelector('.ax-live-progress'),null);
  assert.equal(document.querySelector('.ax-live-play'),null);
  assert.equal(document.querySelectorAll('.ax-live-pane[aria-hidden="false"]').length,1);
  await fire(8400);assert.equal(document.querySelector('.xf-field').dataset.view,'specimen');
  await render('/about');
 }finally{globalThis.setInterval=nativeInterval;globalThis.clearInterval=nativeClear;globalThis.IntersectionObserver=oldObserver;motionReduced=true}
 result.interactions.push('Two shorter hero cycles, workspace progression, focus reading and automatic resumption without pause controls, one accessible panel and no playback timelines');
 await act(async()=>client.unmount());dom.window.close();
 console.log(JSON.stringify(result,null,2));writeFileSync('VALIDATION.json',JSON.stringify(result,null,2)+'\n');
}finally{rmSync(temp,{recursive:true,force:true});}
