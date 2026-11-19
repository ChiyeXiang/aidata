import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const script=readFileSync('public/experience/record.js','utf8');
for(const lang of ['zh','en']){
 const dom=new JSDOM('<axis-record lang="'+lang+'"></axis-record>',{url:'https://example.test/'+lang,runScripts:'outside-only'}),w=dom.window,d=w.document;
 w.eval(script);const root=d.querySelector('axis-record');
 root.querySelector('[data-action="open"]').click();assert.equal(root.querySelectorAll('[role="tab"]').length,5);
 root.querySelector('[data-stage="1"]').click();root.querySelector('[data-reply="0"]').click();const first=root.querySelector('.ar-margin>p').textContent;root.querySelector('[data-reply="2"]').click();assert.notEqual(root.querySelector('.ar-margin>p').textContent,first);
 root.querySelector('[data-action="follow"]').click();assert(root.querySelector('.ar-file').textContent.includes('schedule-v2'));
 const slider=root.querySelector('[data-range="revision"]');slider.value='82';slider.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(root.querySelector('.ar-revision').style.getPropertyValue('--reveal'),'82%');
 root.querySelector('[data-action="lens"]').click();const scan=root.querySelector('[data-range="lens"]');scan.value='100';scan.dispatchEvent(new w.Event('input',{bubbles:true}));assert(root.querySelector('.ar-lens-note').textContent.includes(lang==='zh'?'核验条件':'Review criteria'));assert(scan.getAttribute('aria-valuetext'));
 root.querySelector('[data-stage="2"]').dispatchEvent(new w.KeyboardEvent('keydown',{key:'End',bubbles:true}));assert.equal(root.querySelector('[aria-selected=true]').dataset.stage,'4');assert(root.querySelector('.ar-records').textContent.includes('30 + 50 = 80'));assert.equal(w.sessionStorage.getItem('axisx-archive-014-layer'),'4');
 root.querySelector('[data-action="close"]').click();assert(root.querySelector('.ar-cover'));assert.equal(d.activeElement,root.querySelector('[data-action="open"]'));
 root.remove();d.body.append(root);assert.equal(root.querySelectorAll('.ar-study').length,1);
 if(lang==='en')assert(!/[\u3400-\u9fff]/.test(root.textContent));dom.window.close();
}
const dom=new JSDOM(readFileSync('public/acquisition/index.html','utf8'),{url:'https://example.test/acquisition/',runScripts:'outside-only'}),w=dom.window,d=w.document;
w.HTMLElement.prototype.scrollIntoView=()=>{};
w.eval(['valuation.js','material-map.js','form.js'].map(file=>readFileSync('public/acquisition/'+file,'utf8')).join('\n'));
function pick(name,value){const e=[...d.querySelectorAll('[name="'+name+'"]')].find(e=>e.value===value);assert(e);e.checked=true;e.dispatchEvent(new w.Event('change',{bubbles:true}))}
pick('方向','完整任务工作空间');pick('身份','企业负责人或授权代表');pick('授权','可安排授权方确认');pick('材料','原始需求或任务单');pick('材料','过程与修订记录');pick('材料','最终交付物');
assert.equal(d.querySelectorAll('#guide .has-material').length,3);
d.querySelector('#guide [data-map-node="4"]').click();assert(d.querySelector('#guide .am-detail b').textContent.includes('待补充'));
pick('材料','验收或复核记录');assert.equal(d.querySelectorAll('#guide .has-material').length,4);assert(d.querySelector('#guide .am-detail b').textContent.includes('已登记'));
d.querySelector('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));pick('结构','讨论线程');assert.equal(d.querySelectorAll('#guide .has-material').length,5);
assert(d.querySelector('.am-rights').textContent.includes('可安排授权方确认'));
d.querySelector('#back').click();pick('方向','待盘点');assert.equal(d.querySelectorAll('#guide .has-material').length,0);assert(d.querySelector('#guide .am-head').textContent.includes('目录待盘点'));
assert.equal(d.querySelectorAll('.am-map').length,2);dom.window.close();
console.log('Passed: bilingual archive links, layer navigation, revision comparison, lens, keyboard, reconnect, live intake map and inventory reset.');
