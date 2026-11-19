export function recoverRecords(text) {
  const records=[], rejected=[];
  text.split(/\r?\n/).forEach((line,i)=>{if(!line.trim())return;try{const row=JSON.parse(line);if(!row||typeof row!=='object'||Array.isArray(row)||(typeof row.id!=='string'||!row.id.trim())||!Object.hasOwn(row,'parent')||(row.parent!==null&&typeof row.parent!=='string'))throw new Error('schema');records.push(row);}catch{rejected.push(i+1);}});
  const ids=new Set(records.map(x=>x.id));
  const parents=new Map(records.map(row=>[row.id,row.parent]));
  const linked=records.every(row=>{
    const seen=new Set([row.id]);let next=row.parent;
    while(next!==null){if(!ids.has(next)||seen.has(next))return false;seen.add(next);next=parents.get(next);}
    return true;
  });
  return {records,rejected,unique:ids.size===records.length,linked};
}
export function linearFit(points) {
  const n=points.length,sx=points.reduce((s,p)=>s+p[0],0),sy=points.reduce((s,p)=>s+p[1],0),sxx=points.reduce((s,p)=>s+p[0]*p[0],0),sxy=points.reduce((s,p)=>s+p[0]*p[1],0);
  const a=(n*sxy-sx*sy)/(n*sxx-sx*sx),b=(sy-a*sx)/n;
  return {a,b,residual:points.reduce((s,[x,y])=>s+(y-a*x-b)**2,0)};
}
export function eulerTrace(h,n) {const points=[[0,1]];for(let i=1;i<=n;i++)points.push([i*h,points[i-1][1]*(1-h)]);return points;}
export const responseDb=x=>-10*Math.log10(1+x*x);
export function shutdownModel({awaitCancellation,clearRegistry}) {const handles=['task-a','task-b','task-c'];return {active:awaitCancellation?0:handles.length,registered:clearRegistry?0:handles.length,ordered:awaitCancellation&&clearRegistry};}
