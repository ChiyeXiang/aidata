const evidence=[
 ['09:12　/　项目群 · 线程 018','采购提出拆单发运，仓储指出现有排期冲突。两条回复指向同一订单编号。'],
 ['10:46　/　交付计划 · v1 → v2','计划员将一笔交付拆成两批，修订记录保留原日期、新日期及引用的仓位表。'],
 ['次日 16:20　/　复核单 · 已签收','复核人按两张出库单核对数量总和与交期，记录通过依据并关闭工单。']
];
function selectEvidence(index){
 const figure=document.querySelector('#case-figure');
 figure.src='record-'+(index+1)+'.webp';
 figure.alt=['项目群会话与回复关系样例','交付计划修改前后对照样例','出库数量与复核结果样例'][index];
 const [label,note]=evidence[index];
 const region=document.querySelector('#tracebody');
 const title=document.createElement('b'),body=document.createElement('p');
 title.textContent=label;body.textContent=note;region.replaceChildren(title,body);
 document.querySelectorAll('[data-node]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
}
document.querySelectorAll('[data-node]').forEach((b,i)=>b.onclick=()=>selectEvidence(i));
selectEvidence(0);
