import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInContext} from 'node:vm';
const dom=new JSDOM(readFileSync('public/acquisition/index.html','utf8'),{url:'https://example.test/acquisition/',runScripts:'outside-only'}),w=dom.window;
w.HTMLElement.prototype.scrollIntoView=()=>{};
w.AbortSignal.timeout=()=>undefined;
let requests=0;w.fetch=async()=>{requests++;throw Error('Static export must not call an API')};w.AxisXDeployment={staticExport:true};
for(const file of ['valuation.js','form.js'])runInContext(readFileSync('public/acquisition/'+file,'utf8'),dom.getInternalVMContext());
runInContext(`Object.assign(data,{方向:'完整任务工作空间',身份:'企业负责人或授权代表',授权:'可安排授权方确认',材料:['过程与修订记录','验收或复核记录'],计价数量:'3',联系:'QA example@example.test',同意:['是']});Object.assign(workflows[0],{名称:'QA 工作流',经过:'输入 → 修改 → 验收'});step=2;render();`,dom.getInternalVMContext());
const link=w.document.querySelector('[data-mail]');let href=new URL(link.href);
assert.equal(href.pathname,'Kevin@ziwuxx.com');
assert.match(href.searchParams.get('body'),/¥600 – ¥3,000/);
assert.match(href.searchParams.get('body'),/QA 工作流/);
w.document.querySelector('[name="联系"]').value='Updated qa@example.test';
link.addEventListener('click',e=>e.preventDefault());link.click();
assert.match(new URL(link.href).searchParams.get('body'),/Updated qa@example.test/);
await w.document.querySelector('form').onsubmit({preventDefault(){}});
assert.equal(requests,0);assert.equal(w.document.querySelector('.receipt'),null);assert.match(w.document.querySelector('#notice').textContent,/邮件草稿/);assert.match(new URL(link.href).searchParams.get('body'),/Updated qa@example.test/);assert(!w.document.querySelector('#panel').textContent.includes('提交后将获得申请编号'));dom.window.close();console.log('R32 static assessment: complete email draft, no API call and no false receipt.');
// The procurement component uses the same compile-time mode in SSR and browser builds.
const {build}=await import('esbuild');const {mkdtempSync,rmSync}=await import('node:fs');const {join}=await import('node:path');const {pathToFileURL}=await import('node:url');const React=(await import('react')).default;const {renderToStaticMarkup}=await import('react-dom/server');
const temp=mkdtempSync(join(process.cwd(),'.static-check-'));
try{await build({entryPoints:['src/BuyerIntake.jsx'],outfile:join(temp,'intake.mjs'),bundle:true,platform:'node',format:'esm',external:['react'],define:{'import.meta.env.BASE_URL':'"/ai/data/"','import.meta.env.VITE_STATIC_EXPORT':'"true"'},logLevel:'silent'});const {BuyerIntake}=await import(pathToFileURL(join(temp,'intake.mjs')));for(const lang of ['zh','en']){const html=renderToStaticMarkup(React.createElement(BuyerIntake,{lang,brief:'test',ready:true}));assert(html.includes('sx-static-intake'));assert(!html.includes('<form'));}console.log('R32 static procurement: both languages use draft/copy/download mode.');}finally{rmSync(temp,{recursive:true,force:true});}
