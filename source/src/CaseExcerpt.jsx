import React,{useState} from 'react';

export function CaseExcerpt({lang,title,record}){
  const zh=lang==='zh',[page,setPage]=useState(1);
  const leaves=[
    [zh?'输入材料':'Input pack',record.profile[0][1]],
    [zh?'参考成果':'Reference work',record.proof[1]],
    [zh?'复核依据':'Review evidence',record.proof[2]]
  ];
  return <section className="ed-artifact xf-leaf" aria-label={zh?'案例交付摘录':'Case deliverable excerpt'}>
    <div className="xf-leaf-head"><span>{zh?'交付物示例':'DELIVERABLE EXAMPLE'}</span><small>0{page+1} / 03</small></div><h2>{title}</h2>
    <div className="xf-leaf-choices" role="group" aria-label={zh?'查看案例依据':'Inspect evidence'}>{leaves.map(([label],i)=><button aria-pressed={page===i} key={label} onClick={()=>setPage(i)}>{label}</button>)}</div>
    <p className="xf-leaf-text" key={page} aria-live="polite">{leaves[page][1]}</p>
  </section>
}
