import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {CASES} from '../src/content.js';
import {CASE_WORKBENCHES} from '../src/workbenches.js';
const root=resolve('.'),temp=join(root,'.video-v23');mkdirSync(temp,{recursive:true});
const fontDir=join(root,'scripts/assets');writeFileSync(join(temp,'fonts.conf'),`<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${fontDir}</dir><cachedir>${temp}/font-cache</cachedir></fontconfig>`);
const env={...process.env,FONTCONFIG_FILE:join(temp,'fonts.conf')};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,s,size=18,color='#425d80',weight=400)=>`<text x="${x}" y="${y}" font-family="Noto Sans SC,Arial,sans-serif" font-size="${size}" fill="${color}" font-weight="${weight}">${esc(s)}</text>`;
const box=(x,y,w,h,fill='#fff',stroke='#dce5f0',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const tasks={
finance:[['确认报表期间与材料版本','选择来源段落并核对口径','组织财务证据与判断依据','复核结论并记录修改意见'],['Confirm reporting period and version','Inspect sources and reporting basis','Organize evidence for each finding','Review conclusions and revision notes']],
legal:[['载入合同与相关补充材料','定位条款与对应来源','比较解释并整理争议事项','按约定量规复核结论'],['Load contracts and supporting material','Locate clauses and source passages','Compare interpretations and issues','Review findings against the rubric']],
medical:[['确认研究问题与证据材料','提取人群、干预与结局','检查适用范围与证据一致性','形成可追踪的复核记录'],['Define the question and source pack','Extract population and outcomes','Check applicability and consistency','Record a traceable evidence review']],
stem:[['明确问题条件与目标能力','编写可复核的参考推导','检查假设与边界情况','记录独立复算与审阅结果'],['Define assumptions and target skills','Write a reviewable derivation','Check assumptions and edge cases','Record independent solution review']],
trajectory:[['查看任务目标与运行记录','关联工具调用及环境观察','定位异常、重试与恢复节点','复核最终状态与任务完成条件'],['Inspect goals and execution records','Link tool calls with observations','Locate failures, retries and recovery','Review final state and completion']],
mle:[['确认数据划分与实验配置','检查运行产物与指标定义','比较基线与实验结果','记录复跑与验收依据'],['Confirm splits and run configuration','Inspect artifacts and metric definitions','Compare baselines and run results','Record reproduction and acceptance']],
program:[['读取输入输出与行为约定','查看实现与测试样例','检查边界输入与行为一致性','记录验证结果与失败原因'],['Read input/output behavior contracts','Inspect implementation and tests','Check edge-case behavior consistency','Record verification and failures']],
swe:[['定位仓库任务与复现条件','检查代码变更与依赖影响','运行测试并查看回归结果','整理补丁与复核记录'],['Locate the task and reproduction steps','Inspect changes and dependencies','Run tests and review regressions','Package patches and review records']],
geology:[['对齐资料来源与空间区间','比较图像、曲线与解释材料','记录证据与解释分歧','复核区间匹配及不确定性'],['Align sources and spatial intervals','Compare imagery, logs and context','Record evidence and interpretations','Review alignment and uncertainty']],
education:[['明确测评目标与技能分类','检查题目、参考与评分依据','标记歧义和常见错误模式','完成量规校准与独立复核'],['Define skills and assessment goals','Inspect items, references and scoring','Identify ambiguity and misconceptions','Calibrate rubrics and review items']]
};
const short={zh:['任务材料','证据定位','参考结果','专业复核'],en:['Task materials','Source evidence','Reference output','Expert review']};
const output=join(root,'public/meridian/v23');mkdirSync(output,{recursive:true});
for(const lang of ['zh','en'])for(const [n,c] of CASES.entries()){
 const module=CASE_WORKBENCHES[c.slug],dir=join(temp,module+'-'+lang);mkdirSync(dir,{recursive:true});
 const png=readFileSync(join(root,'public/meridian/screens',module+'-v20.png')).toString('base64');
 for(let step=0;step<4;step++){
  const label=short[lang][step],desc=tasks[module][lang==='zh'?0:1][step];
  const focus=[[125,190,310,390],[450,190,420,390],[890,190,360,390],[890,560,360,190]][step];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="900"><rect width="1600" height="900" fill="#f3f6fb"/>${box(0,0,1600,58,'#fff','#dce5f0',0)}${text(24,37,'MERIDIAN',22,'#112643',600)}${text(210,36,lang==='zh'?'子午台 · 工作流范例':'Workspace walkthrough',16)}${text(1340,36,lang==='zh'?'AXISX / 界面范例':'AXISX / UI EXAMPLE',14,'#6480a3')}${box(14,74,1280,720,'#fff','#d4e0ef',8)}<image x="14" y="74" width="1280" height="720" xlink:href="data:image/png;base64,${png}"/>${box(...focus,'#2368ef06','#2b6beb',9)}${box(1310,74,276,720,'#fff','#dce5f0',10)}${text(1334,111,lang==='zh'?'任务流程':'TASK WORKFLOW',15,'#637c9d')}${text(1334,151,'MRD-'+String(n+1).padStart(3,'0'),24,'#153861',500)}${short[lang].map((s,i)=>`${box(1326,184+i*94,244,78,i===step?'#edf4ff':'#fff',i===step?'#9fbeee':'#e4ebf5',8)}${text(1342,214+i*94,String(i+1).padStart(2,'0'),14,i<=step?'#2864db':'#8ca0bb')}${text(1342,242+i*94,s,17,i===step?'#174a99':'#516986',i===step?500:400)}`).join('')}${text(1334,626,lang==='zh'?'材料 · 参考 · 复核':'Sources · Output · Review',14)}${text(1334,659,lang==='zh'?'保持在同一任务记录中':'One connected task record',14)}${box(14,812,1572,74,'#fff','#dce5f0',10)}${text(34,842,`${String(step+1).padStart(2,'0')}  /  ${label}`,15,'#2a66ce',500)}${text(34,869,desc,19,'#193959',500)}<rect x="14" y="895" width="${1572*(step+1)/4}" height="5" fill="#2864df"/></svg>`;
  writeFileSync(join(dir,step+'.svg'),svg);
  execFileSync('ffmpeg',['-y','-loglevel','error','-i',join(dir,step+'.svg'),'-frames:v','1',join(dir,step+'.png')],{env});
 }
 const list=[0,1,2,3].map(i=>`file '${join(dir,i+'.png')}'\nduration 3`).join('\n')+`\nfile '${join(dir,'3.png')}'\n`;writeFileSync(join(dir,'frames.txt'),list);
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',join(dir,'frames.txt'),'-vf','fps=24,fade=t=in:st=0:d=0.25,fade=t=out:st=11.7:d=0.3,format=yuv420p','-t','12','-an','-c:v','libx264','-preset','fast','-crf','21','-threads','2','-movflags','+faststart',join(output,module+'-'+lang+'.mp4')]);
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',join(dir,'1.png'),'-frames:v','1','-q:v','2',join(output,module+'-'+lang+'.jpg')]);
 console.log('Rendered',module,lang);
}
// All background sequences and reels use the new interface style as well.
const pairs={home:['finance','swe'],services:['stem','legal'],work:['medical','mle'],meridian:['trajectory','program'],future:['mle','geology']};
for(const lang of ['zh','en']){
 for(const [name,modules] of Object.entries({...pairs,reel:Object.values(CASE_WORKBENCHES)})){
  const paths=modules.map(m=>join(output,m+'-'+lang+'.mp4'));const args=paths.flatMap(p=>['-i',p]);const filters=paths.map((_,i)=>`[${i}:v]trim=start=0.3:end=${name==='reel'?2.3:5.8},setpts=PTS-STARTPTS[v${i}]`).join(';')+';'+paths.map((_,i)=>`[v${i}]`).join('')+`concat=n=${paths.length}:v=1:a=0[out]`;
  const target=name==='reel'?join(root,'public/meridian/clips',`reel-${lang}.mp4`):join(root,'public/meridian/backgrounds',`${name}-${lang}.mp4`);
  execFileSync('ffmpeg',['-y','-loglevel','error',...args,'-filter_complex',filters,'-map','[out]','-an','-c:v','libx264','-preset','fast','-crf','24','-threads','2','-pix_fmt','yuv420p','-movflags','+faststart',target]);
 }
 console.log('Rendered backgrounds and reel',lang);
}
console.log('V23 videos complete: 20 walkthroughs, 2 reels, 10 background films.');
