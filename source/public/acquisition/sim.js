const stages=[
 ['88 份原始记录','60 段聊天、18 份排期表、10 张验收单。先按资料类型清点。','按订单归组'],
 ['12 个独立任务','每列是一笔订单。一个任务可以同时有聊天、排期表和多份验收记录。','核对验收记录'],
 ['8 个可核验 · 4 个待补','前八笔有验收依据。后四笔只有聊天和排期，先移入补件清单。','计算示例区间'],
 ['¥1,600 – ¥8,000','8 个完整任务 × 示例单价 ¥200–1,000。实际报价需核验样例、用途和整理工作量。','重新体验']
];
const map=document.querySelector('#sim-map');
const records=[];
function add(kind,count,orderFor){
  for(let i=0;i<count;i++){
    const dot=document.createElement('i');
    dot.className='xf-record '+kind;
    map.appendChild(dot);
    records.push({dot,order:orderFor(i),original:records.length});
  }
}
add('thread',60,i=>i%12);
add('plan',18,i=>i%12);
add('accept',10,i=>i%8);
let stage=0,chosen=0;
const columns=document.querySelector('#sim-columns'),select=document.querySelector('#inspect-order');
for(let i=0;i<12;i++){
  const code='AX–'+String(i+1).padStart(3,'0');
  const option=new Option(code,String(i));
  select.appendChild(option);
  const key=document.createElement('button');
  key.type='button';key.setAttribute('aria-label','检查订单 '+code);key.textContent=String(i+1).padStart(2,'0');
  key.onclick=()=>inspect(i);columns.appendChild(key);
}
select.onchange=()=>inspect(Number(select.value));
function inspect(index){
  chosen=index;select.value=String(index);
  const group=records.filter(r=>r.order===index);
  const counts=['thread','plan','accept'].map(kind=>group.filter(r=>r.dot.classList.contains(kind)).length);
  for(const r of records)r.dot.classList.toggle('under-lens',stage>0&&r.order===index);
  Array.from(columns.children).forEach((key,i)=>key.setAttribute('aria-pressed',String(i===index)));
  const check=stage<2?'尚未核验':counts[2]?'有验收依据，计为 1 个任务':'缺验收依据，本轮计为 0 个任务';
  document.querySelector('#inspect-copy').textContent=counts[0]+' 段聊天 · '+counts[1]+' 份排期 · '+counts[2]+' 张验收单。'+check+'。';
}
function showStage(){
  const [title,copy,action]=stages[stage];
  const heights=Array(12).fill(0);
  for(const {dot,order,original} of records){
    const x=stage===0 ? 4+(original%18)*5.2 : 4+order*8.15;
    const y=stage===0 ? 28+Math.floor(original/18)*12 : 78-heights[order]++*7;
    dot.style.left=x+'%';dot.style.top=y+'%';
    dot.classList.toggle('missing',stage>=2&&order>=8);
  }
  map.dataset.stage=String(stage);
  columns.hidden=stage===0;document.querySelector('#sim-inspect').hidden=stage===0;
  inspect(stage===0?0:chosen);
  document.querySelector('#sim-index').textContent='0'+(stage+1)+' / 04　·　虚构算例';
  document.querySelector('#sim-title').textContent=title;
  document.querySelector('#sim-copy').textContent=copy;
  document.querySelector('#sim-next').textContent=action+'　→';
  document.querySelector('#sim-detail').textContent=[
    '一枚标记代表一份记录。',
    '按订单编号排列，每列保留各自的来源记录。',
    '浅灰四列待补验收，目前不进入估值。',
    '已将四个待补任务排除在演算区间外。'
  ][stage];
}
document.querySelector('#sim-next').onclick=()=>{stage=(stage+1)%stages.length;showStage()};
showStage();
