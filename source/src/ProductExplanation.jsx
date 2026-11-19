import React from 'react';
import {guideFor,PRODUCT_GUIDES} from './catalog/explainers';
import {byId,productText} from './catalog/data';
import {Icon} from './Interface';
export function ProductExplanation({product,lang,onOpen}){
 const g=guideFor(product.id,lang),zh=lang==='zh';
 return <section className="ax-product-explanation" data-guide={product.id}><div className="ax-explanation-intro"><span className="ax-kicker">WHAT THIS DATA IS FOR</span><h3>{g.purpose}</h3><p><b>{zh?'适用场景':'Best suited to'}</b>{g.use}</p></div><div className="ax-data-flow">{[[zh?'输入材料':'INPUT MATERIALS',g.input,'layers'],[zh?'交付内容':'DELIVERY PACKAGE',g.output,'grid'],[zh?'验收方法':'ACCEPTANCE',g.acceptance,'check']].map(([label,value,icon],i)=><article key={label}><div><span>{String(i+1).padStart(2,'0')}</span><Icon name={icon}/></div><h4>{label}</h4><p>{value}</p></article>)}</div><div className="ax-task-example"><span>{zh?'任务举例':'EXAMPLE TASK'}</span><p>{g.example}</p><small>{zh?'说明任务形态，实际样例按需求提供。':'An illustrative task shape. Actual samples are scoped on request.'}</small></div><div className="ax-difference"><div><span className="ax-kicker">HOW TO CHOOSE</span><h4>{zh?'与相近方向有什么区别？':'How does this differ from related directions?'}</h4><p>{g.difference}</p></div><div className="ax-related-products">{PRODUCT_GUIDES[product.id].related.map(id=><button key={id} onClick={()=>onOpen(id)}><span>{productText(byId(id),lang).name}<small>{productText(byId(id),lang).title}</small></span><Icon name="diagonal"/></button>)}</div></div></section>;
}
