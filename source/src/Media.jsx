import React,{useEffect,useRef,useState} from 'react';
import {observeFilm} from '../public/acquisition/playback.js';
import {assetUrl} from './asset-path';
export function useVisibleFilm(ref,src,attempt=0){
 useEffect(()=>{if(ref.current)return observeFilm(ref.current);},[ref,src,attempt]);
}
export function ReliableVideo({src,poster,lang='en',label=''}){
 const ref=useRef(null),[attempt,setAttempt]=useState(0),[ready,setReady]=useState(false),[error,setError]=useState(false),zh=lang==='zh';
 useVisibleFilm(ref,src,attempt);
 useEffect(()=>{setReady(!!ref.current&&ref.current.readyState>=2);setError(false);},[src,attempt]);
 return <div className={`ax-media-player ${ready?'is-ready':''} ${error?'has-error':''}`}><video key={src+attempt} ref={ref} loop muted playsInline disablePictureInPicture preload="none" src={assetUrl(src)} poster={assetUrl(poster)} aria-label={label} onLoadedData={()=>{setReady(true);setError(false);}} onPlaying={()=>setReady(true)} onError={()=>{setError(true);setReady(false);}}/>{poster&&<img className="ax-film-poster" src={assetUrl(poster)} alt="" aria-hidden="true" loading="lazy" decoding="async"/>}{error&&<div className="ax-media-recovery" role="status"><p>{zh?'视频未能载入，请重试或直接打开文件。':'The video could not load. Retry or open the file directly.'}</p><button onClick={()=>setAttempt(n=>n+1)}>{zh?'重新加载':'Retry video'}</button><a href={assetUrl(src)} target="_blank" rel="noreferrer">{zh?'打开视频':'Open video'}</a></div>}</div>;
}
