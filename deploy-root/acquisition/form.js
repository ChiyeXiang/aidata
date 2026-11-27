const staticExport=window.AxisXDeployment?.staticExport===true;
const panel=document.querySelector('#panel'),actions=document.querySelector('#actions'),form=document.querySelector('form');
const titles=['提供方与资料范围','实际工作与交付','初评与合作沟通'];
const data={}, workflows=[{}];let step=0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function opts(k,title,items,multi=false){return '<fieldset><legend>'+title+'</legend><div class="opts">'+items.split('|').map(v=>'<label><input type="'+(multi?'checkbox':'radio')+'" name="'+k+'" value="'+v+'" '+((multi?(data[k]||[]).includes(v):data[k]===v)?'checked':'')+(!multi?' required':'')+'> '+v+'</label>').join('')+'</div></fieldset>'}
function field(k,title,hint='',obj=data,area=false,req=false){return '<label class="field">'+title+(area?'<textarea':'<input')+' name="'+k+'" maxlength="600" placeholder="'+hint+'" '+(req?'required ':'')+(area?'>'+esc(obj[k])+'</textarea>':'value="'+esc(obj[k])+'">')+'</label>'}
function capture(){for(const el of panel.querySelectorAll('[name]')){const k=el.name;if(el.closest('[data-w]')){workflows[el.closest('[data-w]').dataset.w][k]=el.value.trim();continue}if(el.type==='checkbox')data[k]=[...panel.querySelectorAll('input[name="'+k+'"]:checked')].map(e=>e.value);else if(el.type!=='radio'||el.checked)data[k]=el.value.trim()}}
function workflow(w,i){return '<div data-w="'+i+'"><h3>工作流程 '+(i+1)+'</h3>'+field('名称','工作名称','例如：设备返修与验收',w,false,true)+field('经过','从什么开始，怎样判断，到什么结果结束？','例如：收到故障单 → 核对设备日志 → 更换零件 → 复测验收',w,true,true)+field('难点','最容易判断错的一步（选填）','例如：症状相同，但根因不同；说明如何区分',w)+field('工具','系统或工具（选填）','例如：ERP、Excel、实验记录系统',w)+(i?'<button type="button" class="lite" data-remove="'+i+'">移除此流程</button>':'')+'</div>'}
function finding(){if(data.授权!=='可安排授权方确认'||data.身份==='仅引荐线索')return '先对接授权方。当前适合介绍业务范围，由负责方确认可核验的目录和用途后再估价。';if(data.材料?.includes('验收或复核记录')&&data.材料?.includes('过程与修订记录'))return '建议按完整案例核价。可先整理一条输入、判断、结果和验收能对应的案例，用于确认有效案例的计数口径。';return '建议先按资料批次盘点。可先准备一份目录，标明哪些文件属于同一个项目，再决定按批次还是按案例计价。'}
function reviewNotes(){
 if(data.方向==='待盘点')return ['准备一份目录概况，注明资料位置、来源部门和可联系的业务人员。','第一次沟通先确认授权窗口及盘点范围，再决定是否抽样。'];
 const notes=[];
 if(data.授权!=='可安排授权方确认') notes.push('授权：先联系可确认用途的负责人，只交换目录概况。');
 if(data.回放==='有初始版本和时间戳') notes.push('回放：抽取一个任务，将开始时可见的文件与后续修订分开，检查输入是否提前暴露答案。');
 else notes.push('回放：请标明现存最早版本。仅保留最终成果时，优先评估结果审阅用途。');
 if(data.校验==='有可复查的验收规则') notes.push('验收：准备一条规则和对应结果，由第二人独立核对。');
 else notes.push('验收：请业务人员写出接受或退回的具体条件，并提供一个判断示例。');
 if(data.异常==='有失败与修正记录')notes.push('纠错：保留失败尝试、修正理由与重做结果，单独抽样检查。');
 return notes;
}
function brief(){return Object.entries(data).filter(([k,v])=>!['同意','上次方向'].includes(k)&&String(v)).map(([k,v])=>k+'：'+(Array.isArray(v)?v.join('、'):v)).concat((data.方向==='待盘点'?[]:workflows).map((w,i)=>'工作流程 '+(i+1)+'\n'+Object.entries(w).filter(([,v])=>v).map(([k,v])=>k+'：'+v).join('\n')),finding(),...reviewNotes(),estimate().title,estimate().note).join('\n')}

function emailSummary(id=''){
 capture();
 return 'AxisX 数据合作评估\n'+(id?'申请编号：'+id+'\n':'')+'\n'+brief();
}
function mailActions(id=''){
 const section=document.createElement('section');section.className='assessment-mail';
 section.innerHTML='<small>DIRECT CONTACT / 直接对接</small><h3>让这份评估进入下一步。</h3><p>收件人 <strong>Kevin@ziwuxx.com</strong></p><div class="assessment-mail-actions"><a class="btn" data-mail href="#">生成评估邮件 ↗</a><button class="lite" type="button" data-copy>复制完整摘要</button></div><p class="hint">打开你的邮件应用，自动带入评估摘要，由你确认发送。原始材料可在沟通后另行提供。</p><p data-mail-status role="status"></p>';
 const link=section.querySelector('[data-mail]');
 const refresh=()=>{link.href='mailto:Kevin@ziwuxx.com?subject='+encodeURIComponent('AxisX 数据合作评估'+(id?' · '+id:''))+'&body='+encodeURIComponent(emailSummary(id));};
 refresh();link.addEventListener('click',()=>{refresh();section.querySelector('[data-mail-status]').textContent='请在邮件应用中确认发送。若未打开，可复制完整摘要发送至 Kevin@ziwuxx.com。';});
 section.querySelector('[data-copy]').onclick=async()=>{
  const value=emailSummary(id),status=section.querySelector('[data-mail-status]');
  try{await navigator.clipboard.writeText(value);status.textContent='完整评估摘要已复制。';}
  catch{let fallback=section.querySelector('textarea');if(!fallback){fallback=document.createElement('textarea');fallback.readOnly=true;fallback.setAttribute('aria-label','完整评估摘要');section.append(fallback);}fallback.value=value;fallback.focus();fallback.select();status.textContent='请复制下方已选中的摘要。';}
 };
 panel.append(section);
}

function render(){document.querySelector('#notice').textContent='';
 document.querySelectorAll('.steps li').forEach((li,i)=>{
   li.classList.toggle('done',i<step);
   if(i===step)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
 });
 updateRecap();
 let content='';
if(step===0)content=opts('方向','本次希望评估哪一类资料？',[...Object.keys(tracks),'待盘点'].join('|'))+opts('身份','你以什么身份对接？','企业负责人或授权代表|破产管理人或清算团队|业务专家|仅引荐线索')+opts('授权','谁能确认这批资料的用途？','可安排授权方确认|需协助联系权利方|尚不清楚')+opts('行业','资料来自哪个行业？','制造与工程|零售与电商|金融与资产管理|医疗与生命科学|建筑能源与物流|营销与设计|法律财税|软件与科研|其他')+opts('范围','这批资料覆盖多大范围？','一个项目或一次完整工作|反复开展的同类工作|一个业务部门|多个部门或整家公司')+opts('材料','有哪些材料？（可多选）','原始需求或任务单|过程与修订记录|专业计算或系统操作|最终交付物|验收或复核记录|目录待盘点',true);
if(step===0 && data.方向==='待盘点')content=opts('方向','从什么资料开始？',[...Object.keys(tracks),'待盘点'].join('|'))+opts('身份','你以什么身份对接？','企业负责人或授权代表|破产管理人或清算团队|业务专家|仅引荐线索')+opts('授权','谁能确认这批资料的用途？','可安排授权方确认|需协助联系权利方|尚不清楚')+'<p class="hint">行业、资料规模和案例数量可在回访中补充。</p>';
if(step===1 && data.方向!=='待盘点')content='<p class="hint">用概况说明即可，请省略客户姓名、账号、合同原文及其他敏感细节。</p>'+opts('结构',tracks[data.方向].question,tracks[data.方向].options,true)+opts('导出','目前能以什么形式核验？','结构化导出或原生文件|仅可查看界面|仅有截图或PDF|待盘点')+opts('用途','现阶段可讨论哪些用途？','内部研究|模型评测|模型训练|需向权利方确认',true)+opts('协助','希望 AxisX 提供哪些支持？','直接采购|匹配合作需求方|资料盘点与估值咨询|脱敏与结构化整理',true)+opts('回放','能否还原处理开始时可见的资料？','有初始版本和时间戳|仅有最终版本|待核实')+opts('校验','换一位业务人员，能否判断任务是否完成？','有可复查的验收规则|可安排专家判断|仅有结果说明|待核实')+opts('异常','是否保留走错、退回或重做的过程？','有失败与修正记录|只有成功案例|待盘点')+workflows.map(workflow).join('')+'<button type="button" id="add" class="lite">＋ 添加另一条工作流程</button>'+opts('年限','资料积累了多久？','不足1年|1年至不足3年|3年至不足5年|5年以上|待确认')+opts('状态','资料目前是什么状态？','按现状保存|已有目录但尚未脱敏|已整理并处理敏感信息|待确认')+ '<label class="field">预计可提供多少'+tracks[data.方向].unit+'？（选填）<input type="number" min="1" max="1000000" step="1" name="计价数量" value="'+esc(data.计价数量)+'" placeholder="例如 30，未知可留空"></label><p class="hint">同一任务的多条消息、附件与版本合计为一份。选定一个方向测算，避免重复计算。</p>' +opts('样例','后续可如何核验？','可提供脱敏样例|可安排受控查看|先核实权限|暂不确定');
if(step===1 && data.方向==='待盘点')content='<p class="hint">不必计算案例数量。先说明资料可能在哪里，团队可据此与你安排盘点。</p>'+opts('位置','现有资料主要存放在哪里？','共享盘或旧电脑|办公协作平台|业务系统|纸质归档|暂不清楚',true)+field('线索','你知道的情况（选填）','例如：前运营负责人熟悉项目档案，系统能否导出还需确认',data,true);
if(step===2)content='<div class="estimate"><small>INDICATIVE RANGE　/　参考区间</small><strong>'+esc(estimate().title)+'</strong><p>'+esc(estimate().note)+'</p></div><h3>'+esc(finding())+'</h3><div class="review"><small>SAMPLE REVIEW　/　下一步核验</small><ul>'+reviewNotes().map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></div><p class="hint">参考核价方式：双方确认的可用数量 × 协商单价。授权期限、使用范围和整理工作量会影响最终报价。</p><details><summary>查看本次评估摘要</summary><pre>'+esc(brief())+'</pre></details>'+field('主体','企业或对接主体（选填）','便于团队判断由谁跟进')+field('联系','你的称呼与回访方式','邮箱、电话或微信任选一种',data,false,true)+field('期望','期望价格或合作条件（选填）','例如：希望按批授权，或需团队协助整理')+'<label><input name="同意" value="是" type="checkbox" required '+(data.同意?.length?'checked':'')+'> 同意将以上摘要用于本次收购洽谈与回访。</label><p class="hint">'+(staticExport?'生成邮件后，请在邮件应用中确认发送；本页不会直接提交或生成申请编号。':'提交后将获得申请编号，供后续回访核对。')+'</p>';
panel.innerHTML='<h2>'+titles[step]+'</h2>'+content;actions.innerHTML=(step?'<button type="button" id="back" class="lite">上一步</button>':'')+'<button type="submit">'+['继续描述资料 →','查看初评 →',staticExport?'生成评估邮件':'请 AxisX 联系我 →'][step]+'</button>'+(step===2?'<button type="button" id="download" class="lite">下载摘要</button>':'');
if(step===2)mailActions();
if(step>0)document.querySelector('#back').onclick=()=>{capture();step--;show()};
if(step===1 && data.方向!=='待盘点'){document.querySelector('#add').onclick=()=>{capture();workflows.push({});render();panel.querySelectorAll('[data-w] input')[panel.querySelectorAll('[data-w] input').length-3]?.focus()};panel.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{capture();workflows.splice(+b.dataset.remove,1);render()})}
if(step===2)document.querySelector('#download').onclick=()=>{capture();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([brief()],{type:'text/plain;charset=utf-8'}));a.download='AxisX-企业数据合作摘要.txt';a.click();document.querySelector("#notice").textContent="已生成摘要文件，可用于后续洽谈。";setTimeout(()=>URL.revokeObjectURL(a.href),1000)}}
function updateRecap(){
 window.updateAxisMaterialMap?.(data);
 const rows=[['评估方向',data.方向],['资料规模',data.计价数量 && tracks[data.方向] ? data.计价数量+tracks[data.方向].unit : ''],['对接身份',data.身份]];
 const markup=rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd class="'+(v?'':'pending')+'">'+esc(v||'待填写')+'</dd></div>').join('');
 document.querySelector('#recap').innerHTML=markup;
 document.querySelector('#mobile-fields').innerHTML=markup;
 document.querySelector('#mobile-context').textContent=[data.方向||'资料登记',rows[1][1],'第 '+(step+1)+'/3 步'].filter(Boolean).join(' · ');
 document.querySelectorAll('[data-route]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.route===data.方向)));
}
form.addEventListener('change',e=>{
 const previous=data.方向;
 capture();
 if(step===0 && e.target.name==='方向' && (previous==='待盘点'||data.方向==='待盘点')){
   if(data.方向==='待盘点')for(const key of ['行业','范围','材料'])delete data[key];
   render();panel.querySelector('input[name="方向"]:checked')?.focus();
 }else updateRecap();
});
function show(){render();form.scrollIntoView({block:'start'})}
document.querySelectorAll('[data-route]').forEach(button=>button.onclick=()=>{
 capture();data.方向=button.dataset.route;if(data.方向==='待盘点')for(const key of ['行业','范围','材料'])delete data[key];step=0;show();
});
let lastPayload='',requestKey='',submitting=false;
form.onsubmit=async e=>{
 e.preventDefault();
 if(submitting)return;
 capture();
 if(step<2){
  if(step===0 && data.上次方向!==data.方向){
   for(const k of ['结构','计价数量','位置','线索','导出','用途','协助','回放','校验','异常','状态','年限','样例'])delete data[k];
   workflows.splice(0,workflows.length,{});
   data.上次方向=data.方向;
  }
  step++;show();return;
 }
 if(staticExport){const link=panel.querySelector('[data-mail]')||form.querySelector('[data-mail]');if(link){link.click();document.querySelector('#notice').textContent='邮件草稿已准备，请在邮件应用中确认发送。也可复制或下载摘要。';}return;}
 const payload=JSON.stringify({contact:data.联系,category:data.方向,summary:brief(),consent:Boolean(data.同意?.length)});
 if(payload!==lastPayload){lastPayload=payload;requestKey=crypto.randomUUID()}
 const notice=document.querySelector('#notice');
 submitting=true;
 actions.querySelectorAll('button').forEach(b=>b.disabled=true);
 notice.textContent='正在提交，请稍候…';
 try{
  const res=await fetch('../api/acquisition',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...JSON.parse(payload),key:requestKey}),signal:AbortSignal.timeout(18000)});
  const result=await res.json();
  if(!res.ok||typeof result.id!=='string')throw Error('unconfirmed');
  panel.innerHTML='<div class="receipt"><small>REQUEST RECEIVED　/　已登记</small><h2>回访申请已收到</h2><strong>'+esc(result.id)+'</strong><p>请保留编号。团队将根据你提供的联系方式跟进资料概况。</p></div>';
  actions.innerHTML='';mailActions(result.id);notice.textContent='';form.scrollIntoView({block:'start'});
 }catch{
  notice.textContent='暂未确认收件。可直接重试，或下载摘要发至 kevin@ziwuxx.com。';
  actions.querySelectorAll('button').forEach(b=>b.disabled=false);
 }finally{submitting=false}
};render();
