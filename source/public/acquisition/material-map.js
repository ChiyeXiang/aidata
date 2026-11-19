/* Live inventory map. Selected items are declarations, never verification scores. */
(()=>{
 const entries=[
  ['需求','原始需求或任务单','能说明工作从什么问题开始。可补充任务单、需求说明或工单目录。'],
  ['会话',null,'能串起讨论、角色与结论。优先保留线程关系、时间顺序及关联附件。'],
  ['修订','过程与修订记录','能解释改变了什么、为什么改。可补充初始版本、修改记录或操作日志。'],
  ['成果','最终交付物','能看到这项工作最终产出了什么。可提供脱敏后的成果类型和目录概况。'],
  ['核验','验收或复核记录','能解释何时算完成。可补充验收规则、复核意见或签收记录。']
 ];
 window.updateAxisMaterialMap=function(data){
  const selected=entries.map(([,key])=>data.方向==='待盘点'?false:key?(data.材料||[]).includes(key):data.方向==='正式业务会话'||(data.上次方向===data.方向?data.结构||[]:[]).some(x=>['讨论线程','回复或线程关系'].includes(x)));
  const count=selected.filter(Boolean).length,inventory=data.方向==='待盘点';
  document.querySelectorAll('[data-material-map]').forEach(root=>{
   const active=Math.max(0,Math.min(4,Number(root.dataset.active)||0));
   root.innerHTML='<div class="am-head"><small>YOUR MATERIAL MAP</small><strong>资料逐步成形</strong><span>'+ (inventory?'目录待盘点':count+' / 5 类已登记')+'</span></div><div class="am-nodes" role="group" aria-label="资料关联地图">'+entries.map(([label],i)=>'<button type="button" data-map-node="'+i+'" class="'+(selected[i]?'has-material':'')+'" aria-pressed="'+(active===i)+'" aria-label="'+label+'：'+(selected[i]?'已登记':'待补充')+'"><i aria-hidden="true">'+(selected[i]?'✓':String(i+1).padStart(2,'0'))+'</i><span>'+label+'</span></button>').join('')+'</div><p class="am-note">'+(inventory?'先从目录和知情人开始，不需要提前整理完整案例。':'亮起表示你已登记这类资料；关联关系仍需样例核验。')+'</p><div class="am-detail" aria-live="polite"><b>'+entries[active][0]+' · '+(selected[active]?'已登记':'待补充')+'</b><p>'+entries[active][2]+'</p></div><div class="am-rights"><span>用途确认</span><b>'+(data.授权==='可安排授权方确认'?'可安排授权方确认':'待确认授权窗口')+'</b></div>';
   root.querySelectorAll('[data-map-node]').forEach(button=>button.onclick=()=>{root.dataset.active=button.dataset.mapNode;root.querySelectorAll('[data-map-node]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const i=+button.dataset.mapNode;root.querySelector('.am-detail b').textContent=entries[i][0]+' · '+(selected[i]?'已登记':'待补充');root.querySelector('.am-detail p').textContent=entries[i][2]});
  });
 };
})();
