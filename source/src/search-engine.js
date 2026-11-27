const normalize = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[’']/g, '').trim();
const aliases = [
 ['具身','具身智能','embodied','robotics'],['世界模型','world model'],['仿真','simulation','sim'],['rsi','递归自我改进'],
 ['智能体','agent','agents'],['金融','finance','financial'],['代码','code','coding'],
 ['文档','document','documents','pdf'],['轨迹','trace','trajectory'],['长期记忆','lifelong','memory'],
 ['案例','case','cases'],['数据求购','收购','sourcing','acquisition'],['子午台','meridian','workspace'],
 ['核验','验证','verification','validation'],['科研','science','scientific'],['专家','expert','experts']
];
export function rankSearch(records,query,group='all') {
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 return records.flatMap((record,index)=>{
  if(group!=='all'&&record.kind!==group)return [];
  const name=normalize(record.name),text=normalize([record.name,record.desc,record.searchText,record.url].join(' '));
  let score=0;
  for(const term of terms){
   const words=aliases.find(a=>a.includes(term))||[term];
   if(!words.some(word=>/^[a-z0-9]{1,3}$/.test(word)?new RegExp('(^|[^a-z0-9])'+word+'($|[^a-z0-9])').test(text):text.includes(word)))return [];
   score+=name===term?100:name.startsWith(term)?50:name.includes(term)?25:text.includes(term)?10:3;
  }
  return [{...record,score,index}];
 }).sort((a,b)=>b.score-a.score||a.index-b.index);
}
