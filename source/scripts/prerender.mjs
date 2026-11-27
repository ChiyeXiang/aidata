import {DATA_TOPICS} from '../src/data-topics.js';
import {build} from 'esbuild';
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {CASES} from '../src/content.js';
import {SITE_PAGES} from '../src/site-navigation.js';
const root=process.cwd(),out=resolve(process.env.AXISX_OUT_DIR||'dist'),base=process.env.AXISX_BASE_PATH||'/',origin=(process.env.VITE_PUBLIC_SITE_URL||'https://www.ziwuxx.com/ai/data').replace(/\/$/,'');
const temp=mkdtempSync(join(root,'.prerender-'));
const routes=[...DATA_TOPICS.map(t=>'/data/'+t.id),'/embodied/trajectories','/embodied/world-models','/embodied/simulation','/embodied/transfer','/embodied','/','/products','/services','/methodology','/delivery','/work','/meridian','/quality','/future','/architect','/lab','/trust','/about','/experts','/edge','/contact',...CASES.map(x=>'/work/'+x.slug)];
const template=readFileSync(join(out,'index.html'),'utf8');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const meta={zh:{'/':['AxisX 子午象限｜专业数据与模型评测','29 个数据产品与定制方向，覆盖软件工程、Agent、知识工作、科学推理与长期时序。查看任务、样例、交付规格与验收方法。'],'/products':['数据产品目录 · AxisX','完整浏览 29 个数据方向，对比任务规格，查看结构示意与参考产物，构建采购需求。']},en:{'/':['AxisX — Expert Data & Model Evaluation','29 data and custom directions across software engineering, agents, knowledge work, science and longitudinal data. Explore tasks, examples and verification.'],'/products':['Data Product Catalogue · AxisX','Explore 29 data directions, compare specifications and build a data request.']}};
try{
 await build({entryPoints:['src/main.jsx'],outfile:join(temp,'site.mjs'),bundle:true,platform:'node',target:'node20',format:'esm',external:['react','react-dom','react-dom/client'],loader:{'.css':'empty','.woff':'empty'},define:{'import.meta.env.VITE_STATIC_EXPORT':JSON.stringify(process.env.VITE_STATIC_EXPORT||'false'),'import.meta.env.BASE_URL':JSON.stringify(base),'import.meta.env.VITE_ARCHITECT_API_URL':'""','import.meta.env.VITE_PUBLIC_SITE_URL':JSON.stringify(origin)},logLevel:'silent'});
 const {SiteView}=await import(pathToFileURL(join(temp,'site.mjs')).href);
 const urls=[];
 for(const lang of ['zh','en'])for(const path of routes){
  const html=renderToString(React.createElement(SiteView,{route:{lang,path,search:'',navigate(){}}}));
  const h1=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g,' ').trim();
  const [title,description]=SITE_PAGES[path] ? [SITE_PAGES[path][lang]+' · AxisX',SITE_PAGES[path][lang+'Description']] : (meta[lang][path]||[h1+' · AxisX',meta[lang]['/'][1]]);
  const routePath='/'+lang+(path==='/'?'':path),url=origin+routePath;
  let result=template.replace('<div id="root"></div>','<div id="root">'+html+'</div>').replace('<html lang="zh-CN">','<html lang="'+(lang==='zh'?'zh-CN':'en')+'">').replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>').replace(/<meta name="description" content="[^"]*"\s*\/>/,'<meta name="description" content="'+escape(description)+'" />').replace(/<link rel="canonical" href="[^"]*"\s*\/>/,'<link rel="canonical" href="'+escape(url)+'" />').replace(/<meta property="og:url" content="[^"]*"\s*\/>/,'<meta property="og:url" content="'+escape(url)+'" />').replace(/<meta property="og:title" content="[^"]*"\s*\/>/,'<meta property="og:title" content="'+escape(title)+'" />').replace(/<meta property="og:description" content="[^"]*"\s*\/>/,'<meta property="og:description" content="'+escape(description)+'" />');
  const localizedPath=path==='/'?'':path;
  for(const [name,value] of Object.entries({'og:locale':lang==='zh'?'zh_CN':'en_US','og:locale:alternate':lang==='zh'?'en_US':'zh_CN','og:image':origin+'/og.jpg','twitter:title':title,'twitter:description':description,'twitter:image':origin+'/og.jpg'})){
   result=result.replace(new RegExp('<meta (property|name)="'+name+'" content="[^"]*"\\s*/>'),'<meta '+(name.startsWith('og:')?'property':'name')+'="'+name+'" content="'+escape(value)+'" />');
  }
  for(const [language,target] of [['en','en'],['zh-CN','zh'],['x-default','zh']])result=result.replace(new RegExp('<link rel="alternate" hreflang="'+language+'" href="[^"]*"\\s*/>'),'<link rel="alternate" hreflang="'+language+'" href="'+escape(origin+'/'+target+localizedPath)+'" />');
  const file=join(out,routePath,'index.html');mkdirSync(dirname(file),{recursive:true});writeFileSync(file,result);urls.push(url);
  if(path==='/') {if(lang==='zh')writeFileSync(join(out,'index.html'),result);}
  else if(lang==='en'){const legacy=join(out,path,'index.html');mkdirSync(dirname(legacy),{recursive:true});writeFileSync(legacy,result);}
 }
 writeFileSync(join(out,'404.html'),template);
 writeFileSync(join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+escape(url)+'</loc></url>').join('')+'</urlset>');
 writeFileSync(join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
 console.log('Prerendered '+urls.length+' bilingual routes, root homepage and legacy route aliases.');
}finally{rmSync(temp,{recursive:true,force:true});}
