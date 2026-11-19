import React,{useRef,useState} from 'react';
import {HeroInstrument} from './Interface';
import {usePlayback} from './motion-tools';
import {assetUrl} from './asset-path';
import {productHref} from './catalog/data';
const layers=[
 {tag:'DOC',label:'文档',pos:'f-doc',id:'gdppdf',view:'sample',focus:'28% 18%',zh:'长文档里的结论能追溯到哪一页？',en:'Which page supports the conclusion?'},
 {tag:'CODE',label:'代码',pos:'f-code',id:'scicode',view:'sample',focus:'74% 45%',zh:'科研代码能否通过数值校验？',en:'Does the code pass its numerical checks?'},
 {tag:'TRACE',label:'执行轨迹',pos:'f-trace',id:'ale',view:'trace',focus:'34% 77%',zh:'哪一步工具调用改变了交付结果？',en:'Which tool step changed the deliverable?'}
];

export function SignatureField({lang}){
  const zh=lang==='zh', field=useRef(null);
  const [view,setView]=useState('specimen'),[focused,setFocused]=useState(false);
  const [layer,setLayer]=useState(null);
  const current=layers[layer];
  usePlayback(field,!focused,()=>{setLayer(null);setView(v=>v==='specimen'?'workspace':'specimen')},view==='specimen'?4200:8400);
  function select(v){setView(v);setLayer(null)}
  const still=view==='specimen';
  return <div className="xf-field" ref={field} data-view={view} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
    <div className="xf-switch" aria-label={zh?'首屏视图':'Hero view'}><small>AXISX　/　FIELD 01</small><div>
      <button type="button" aria-pressed={still} onClick={()=>select('specimen')}>{zh?'材料剖面':'Material study'}</button>
      <button type="button" aria-pressed={!still} onClick={()=>select('workspace')}>{zh?'子午台':'Meridian'} ↗</button>
    </div></div>
    <div className="xf-optics"><span className="xf-continuity-mark" aria-hidden="true">X</span><div className="xf-orbit" aria-hidden="true"/>
      <div className="xf-specimen" aria-hidden={!still} inert={!still}>
        <img src={assetUrl('/visuals/axisx-titanium-1440.webp')} srcSet={assetUrl('/visuals/axisx-titanium-720.webp')+' 720w, '+assetUrl('/visuals/axisx-titanium-1440.webp')+' 1440w'} sizes="(max-width: 900px) 94vw, 50vw" width="1440" height="960" fetchPriority="high" alt={zh?'缎面钛金属与烟灰玻璃交构的 AxisX 品牌视觉':'AxisX material study in satin titanium and smoked optical glass'}/>

        {current&&<div className={'xf-loupe '+current.pos} aria-hidden="true" style={{backgroundImage:'url('+assetUrl('/visuals/axisx-titanium-720.webp')+')',backgroundPosition:current.focus}}/>}
        {layers.map((l,i)=><button key={l.tag} className={'xf-file xf-pin '+l.pos} type="button" aria-pressed={layer===i} aria-label={(zh?'探索切面 ':'Explore layer ')+l.tag+(zh?' '+l.label:'')} onClick={()=>{setLayer(layer===i?null:i)}}><span><small>0{i+1}</small> {l.tag}{zh&&<em>{l.label}</em>}</span><b aria-hidden="true">{layer===i?'−':'+'}</b></button>)}
        {current&&<div className="xf-layer-note" key={current.tag}><small>{current.tag}　/　{zh?'任务索引':'TASK INDEX'}</small><p>{zh?current.zh:current.en}</p><a href={productHref(lang,current.id,current.view)}>{zh?'查看任务样例':'Inspect the example'} ↗</a></div>}
      </div>
      <div className="xf-console" aria-hidden={still} inert={still}><HeroInstrument lang={lang} active={!still}/></div>
    </div>
    <div className="xf-materials" aria-hidden="true"><span>{zh?"DOC 文档 → 输入":"DOC → INPUT"}</span><i>·</i><span>{zh?"CODE 代码 → 任务":"CODE → TASK"}</span><i>·</i><span>{zh?"TRACE 轨迹 → 复核":"TRACE → REVIEW"}</span></div>
    <div className="xf-caption"><span>{still?(zh?'图 01　选择切面，查看任务':'FIG. 01　Select a layer to inspect a task'):(zh?'图 02　交互工作台范例':'FIG. 02　Interactive workspace')}</span><span>{still?'DOC　/　CODE　/　TRACE':'MERIDIAN　/　TASK VIEW'}</span></div>
  </div>
}
