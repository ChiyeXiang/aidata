import React,{useRef,useState} from 'react';
import {assetUrl} from './asset-path';
export function BuyerIntake({lang,brief,ready}){
  const zh=lang==='zh',prev=useRef({}),[contact,setContact]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[saved,setSaved]=useState('');
  async function send(e){
    e.preventDefault();if(busy)return;
    if(!ready){setError(zh?'请先选择一个数据方向，或填写项目目标。':'Select a data direction or enter a project goal.');return}
    const payload=JSON.stringify({contact:contact.trim(),category:'采购与样例',summary:brief,consent:true});
    if(payload!==prev.current.payload)prev.current={payload,key:crypto.randomUUID()};
    setBusy(true);setError('');
    try{
      const r=await fetch(assetUrl('/api/procurement'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...JSON.parse(payload),key:prev.current.key}),signal:AbortSignal.timeout(18000)});
      const x=await r.json();if(!r.ok||!x.id)throw Error();setSaved(x.id);
    }catch{setError(zh?'暂未确认收件。可重试，也可使用下方邮件或下载清单。':'Receipt unconfirmed. Retry, email or download the brief below.')}
    finally{setBusy(false)}
  }
  if(import.meta.env?.VITE_STATIC_EXPORT==='true')return <p className="sx-static-intake">{zh?'请使用下方邮件草稿、复制或下载功能，将需求发送至 Kevin@ziwuxx.com。':'Use the email draft, copy or download controls below to send your brief to Kevin@ziwuxx.com.'}</p>;
  if(saved && prev.current.payload===JSON.stringify({contact:contact.trim(),category:'采购与样例',summary:brief,consent:true}))return <div className="sx-buyer-sent" role="status"><b>{zh?'采购需求已收到':'Request received'}</b><p>{saved}</p></div>;
  return <form className="sx-buyer-send" onSubmit={send}><label>{zh?'业务邮箱':'Work email'}<input type="email" required maxLength="254" value={contact} placeholder="name@company.com" onChange={e=>setContact(e.target.value)}/></label>
    <label className="sx-consent"><input type="checkbox" required/>{zh?'同意 AxisX 就本次需求联系我。':'AxisX may contact me about this request.'}</label><button className="ax-primary" disabled={busy}>{busy?(zh?'提交中…':'Submitting…'):(zh?'提交采购需求':'Submit purchase request')}</button>{error&&<p role="alert">{error}</p>}</form>;
}
