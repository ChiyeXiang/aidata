(function(root){
  'use strict';
  const {examples}=root.AxisXExamples;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const exampleFor=id=>Object.prototype.hasOwnProperty.call(examples,id)?examples[id]:null;
  const knownDirection=id=>root.AxisXCatalog.datasets.some(d=>d.id===id);
  const assetsFor=e=>[...e.inputs,...e.artifacts,e.reference];
  const assetFor=(e,name)=>assetsFor(e).find(a=>a.name===name)||null;
  function normalizedStep(e,step){const i=Number(step);return Number.isFinite(i)?Math.min(e.stages.length-1,Math.max(0,Math.floor(i))):0;}
  function normalizedFile(e,file){const i=Number(file);return Number.isFinite(i)?Math.min(e.inputs.length-1,Math.max(0,Math.floor(i))):0;}
  function parseLink(search){
    const p=new URLSearchParams(search),id=p.get('dataset'),e=exampleFor(id);if(!knownDirection(id))return null;
    const view=['sample','trace','spec','demo'].includes(p.get('view'))?p.get('view'):e?'sample':'spec';
    return {id,view:!e&&view==='trace'?'sample':view,step:e?normalizedStep(e,p.get('step')):0,file:e?normalizedFile(e,p.get('file')):0};
  }
  function buildLink(href,id,view='sample',step=0,file=0){
    if(!knownDirection(id))return null;const url=new URL(href),e=exampleFor(id);url.hash='';
    if(!e&&view==='trace')view='sample';
    url.searchParams.set('dataset',id);url.searchParams.set('view',['sample','trace','spec','demo'].includes(view)?view:'sample');
    url.searchParams.delete('step');url.searchParams.delete('file');
    if(view==='trace'&&e)url.searchParams.set('step',String(normalizedStep(e,step)));
    if(view==='sample'&&e)url.searchParams.set('file',String(normalizedFile(e,file)));
    return url.href;
  }
  const round=v=>{if(Math.abs(v)>=100||v===0)return String(Math.round(v));if(Math.abs(v)>=1)return String(Number(v.toFixed(2)));return String(Number(v.toFixed(3)));};
  function renderChart(a){
    const points=a.series.flatMap(s=>s.points),xv=points.map(p=>a.logX?Math.log10(p[0]):p[0]),yv=points.map(p=>p[1]);
    let xmin=Math.min(...xv),xmax=Math.max(...xv),ymin=Math.min(...yv),ymax=Math.max(...yv);
    if(xmin===xmax)xmax=xmin+1;if(ymin===ymax)ymax=ymin+1;
    const ypad=(ymax-ymin)*.1;ymin-=ypad;ymax+=ypad;
    const x=v=>70+((a.logX?Math.log10(v):v)-xmin)/(xmax-xmin)*490;
    const y=v=>268-(v-ymin)/(ymax-ymin)*215;
    let grid='',labels='';
    for(let i=0;i<=4;i++){
      const px=70+i/4*490,py=268-i/4*215,xx=xmin+i/4*(xmax-xmin),yy=ymin+i/4*(ymax-ymin);
      grid+='<path d="M'+px+' 53V268M70 '+py+'H560"/>';
      labels+='<text x="'+px+'" y="286" text-anchor="middle">'+round(a.logX?Math.pow(10,xx):xx)+'</text><text x="59" y="'+(py+3)+'" text-anchor="end">'+round(yy)+'</text>';
    }
    const lines=a.series.map((s,i)=>'<path d="'+s.points.map((p,j)=>(j?'L':'M')+x(p[0]).toFixed(2)+' '+y(p[1]).toFixed(2)).join(' ')+'" fill="none" stroke="'+(i?'#97acd2':'#2864e8')+'" stroke-width="2.3"'+(i?' stroke-dasharray="5 4"':'')+'/>'+s.points.filter((p,j)=>s.points.length<12||j%4===0).map(p=>'<circle cx="'+x(p[0]).toFixed(2)+'" cy="'+y(p[1]).toFixed(2)+'" r="3" fill="#fff" stroke="'+(i?'#97acd2':'#2864e8')+'"/>').join('')).join('');
    const marker=a.marker?'<path d="M'+x(a.marker.x).toFixed(2)+' 53V268" fill="none" stroke="#91b1ef" stroke-dasharray="3 5"/><circle cx="'+x(a.marker.x).toFixed(2)+'" cy="'+y(a.marker.y).toFixed(2)+'" r="5" fill="#fff" stroke="#2864e8"/><text x="'+(x(a.marker.x)+9).toFixed(2)+'" y="'+Math.max(43,y(a.marker.y)-10).toFixed(2)+'" class="chart-marker">'+esc(a.marker.label)+'</text>':'';
    return '<div class="example-chart"><h4>'+esc(a.title)+'</h4><svg viewBox="0 0 630 330" role="img" aria-label="'+esc(a.title)+'，由示意题目数据生成"><g fill="none" stroke="#e4eaf4" stroke-width=".7">'+grid+'</g><g class="chart-axis-text">'+labels+'<text x="70" y="35">'+esc(a.ylabel)+'</text><text x="315" y="313" text-anchor="middle">'+esc(a.xlabel)+'</text></g>'+lines+marker+'</svg><div class="example-chart-legend">'+a.series.map((s,i)=>'<span class="'+(i?'secondary':'')+'">'+esc(s.label)+'</span>').join('')+'</div><p class="asset-note">'+esc(a.note)+'</p></div>';
  }
  function renderGraph(a){
    const n=a.nodes.length,circle=a.layout==='circle';
    const positions=a.nodes.map((_,i)=>circle?[310+120*Math.cos(-Math.PI/2+i*2*Math.PI/n),166+120*Math.sin(-Math.PI/2+i*2*Math.PI/n)]:[80+(n===1?0:i/(n-1))*460,154]);
    const edges=a.edges.map(([i,j])=>'<path d="M'+positions[i][0].toFixed(1)+' '+positions[i][1].toFixed(1)+'L'+positions[j][0].toFixed(1)+' '+positions[j][1].toFixed(1)+'"/>').join('');
    const nodes=a.nodes.map((label,i)=>circle?'<circle cx="'+positions[i][0].toFixed(1)+'" cy="'+positions[i][1].toFixed(1)+'" r="17" fill="#f3f7ff" stroke="#2864e8"/><text x="'+positions[i][0].toFixed(1)+'" y="'+(positions[i][1]+4).toFixed(1)+'" text-anchor="middle">'+esc(label)+'</text>':'<rect x="'+(positions[i][0]-64).toFixed(1)+'" y="124" width="128" height="60" fill="#f3f7ff" stroke="#bfd0ed"/><text x="'+positions[i][0].toFixed(1)+'" y="158" text-anchor="middle">'+esc(label)+'</text>').join('');
    return '<div class="example-graph"><h4>'+esc(a.title)+'</h4><svg viewBox="0 0 630 330" role="img" aria-label="'+esc(a.title)+'"><g fill="none" stroke="#bfd0ed" stroke-width="1.1">'+edges+'</g><g class="graph-node-text">'+nodes+'</g></svg><p class="asset-note">'+esc(a.note)+'</p></div>';
  }
  function renderAsset(a){
    if(!a)return '<p class="asset-note">此示意材料暂不可用。</p>';
    if(a.kind==='code')return '<div class="example-code"><span class="example-language">'+esc(a.language)+'</span><pre class="numbered-code"><code>'+a.text.split('\n').map((line,i)=>'<span class="code-line"><span class="code-line-number" aria-hidden="true">'+(i+1)+'</span><span>'+esc(line||' ')+'</span></span>').join('')+'</code></pre></div>';
    if(a.kind==='diff')return '<div class="example-diff"><span class="example-language">REFERENCE PATCH / 未构建</span><pre>'+a.text.split('\n').map(l=>'<span class="'+(l.startsWith('+')?'diff-plus':l.startsWith('-')?'diff-minus':'diff-neutral')+'">'+esc(l||' ')+'</span>').join('')+'</pre></div>';
    if(a.kind==='table')return '<div class="example-table-wrap"><table class="example-data-table"><caption class="sr-only">'+esc(a.name)+'，示意数据</caption><thead><tr>'+a.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+a.rows.map(r=>'<tr>'+r.map((v,i)=>'<'+(i?'td':'th scope="row"')+'>'+esc(v)+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</tbody></table><p class="asset-note">'+esc(a.note)+'</p></div>';
    if(a.kind==='document')return '<article class="example-document"><div class="paper-document-kicker">EXAMPLE DOCUMENT / '+esc(a.name)+'</div><h4>'+esc(a.title)+'</h4>'+a.sections.map(s=>'<section class="'+(s.highlight?'document-evidence':'')+'"><h5>'+esc(s.heading)+'</h5><p>'+esc(s.text)+'</p></section>').join('')+'<p class="asset-note">'+esc(a.note)+'</p></article>';
    if(a.kind==='equation')return '<div class="example-equation"><span class="paper-document-kicker">PROBLEM / REFERENCE STRUCTURE</span><h4>'+esc(a.title)+'</h4><div class="equation-lines">'+a.equations.map(e=>'<p>'+esc(e)+'</p>').join('')+'</div><dl>'+a.notes.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl></div>';
    if(a.kind==='chart')return renderChart(a);
    if(a.kind==='graph')return renderGraph(a);
    if(a.kind==='timeline')return '<div class="example-event-chain"><div class="event-chain-title"><span>ENTITY / A017</span><strong>查询时点 '+esc(a.cutoff)+'</strong></div><ol>'+a.events.map(e=>'<li class="'+(e.future?'future-event':'')+'"><time>'+esc(e.time)+'</time><span class="chain-dot" aria-hidden="true"></span><div><h4>'+esc(e.label)+'</h4><code>'+esc(e.state)+'</code><small>'+esc(e.source)+(e.future?' · 晚于查询时点':'')+'</small></div></li>').join('')+'</ol><p class="asset-note">'+esc(a.note)+'</p></div>';
    return '<p class="asset-note">材料类型待接入。</p>';
  }
  function materialText(a){
    if(!a)return '';
    if(a.kind==='code'||a.kind==='diff')return a.text;
    if(a.kind==='document')return a.title+'\n\n'+a.sections.map(s=>s.heading+'\n'+s.text).join('\n\n');
    if(a.kind==='equation')return a.title+'\n\n'+a.equations.join('\n')+'\n\n'+a.notes.map(([k,v])=>k+'：'+v).join('\n');
    if(a.kind==='table')return [a.columns,...a.rows].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
    return JSON.stringify(a,null,2);
  }
  function exportExample(id){const e=exampleFor(id);return e?{document_type:'illustrative_dataset_example',...e}:null;}
  root.AxisXExplorer={exampleFor,assetsFor,assetFor,normalizedStep,normalizedFile,renderAsset,materialText,exportExample,parseLink,buildLink};
})(typeof globalThis!=='undefined'?globalThis:this);
