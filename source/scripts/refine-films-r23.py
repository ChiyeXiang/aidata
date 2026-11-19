"""Re-cut the existing Meridian walkthroughs into quiet, continuous loops.

Run after render-meridian-v23.mjs to regenerate from its original 12s masters.
An untouched copy is retained in the ignored .video-r23 directory per local run.
No new product capabilities are represented: the same four original UI frames
are retained, with shorter holds, optical dissolves and no baked progress bar.
"""
from pathlib import Path
import subprocess, shutil, json
from concurrent.futures import ThreadPoolExecutor

root=Path(__file__).resolve().parent.parent
temp=root/'.video-r23';temp.mkdir(exist_ok=True)
out=root/'public/meridian/v23'
def ff(args):
 subprocess.run(['ffmpeg','-y','-v','error',*map(str,args)],check=True)
def encode(inputs, target, hold=2.15, dissolve=.65):
 # Repeat the first frame at the end, finishing the dissolve exactly at the
 # file boundary. That makes the loop return to its starting frame, not black.
 frames=[*inputs,inputs[0]];args=[]
 for p in frames:args+=['-loop','1','-framerate','24','-t',str(hold+.1),'-i',str(p)]
 graph=';'.join(f'[{i}:v]format=yuv420p,setpts=PTS-STARTPTS,fps=24[v{i}]' for i in range(len(frames)))
 previous='v0'
 for i in range(1,len(frames)):
  result=f'x{i}';graph+=f';[{previous}][v{i}]xfade=transition=fade:duration={dissolve}:offset={(hold-dissolve)*i},fps=24[{result}]';previous=result
 duration=(hold-dissolve)*len(inputs)+dissolve
 staged=temp/('encoded-'+target.name)
 ff([*args,'-filter_complex_threads','1','-filter_complex',graph,'-map',f'[{previous}]','-t',str(duration),'-an','-c:v','libx264','-preset','fast','-crf','23','-threads','2','-pix_fmt','yuv420p','-movflags','+faststart',staged])
 staged.replace(target)
def refine(src):
 master=temp/src.name
 if not master.exists():shutil.copy2(src,master)
 folder=temp/src.stem;folder.mkdir(exist_ok=True)
 frames=[]
 for i,time in enumerate([.7,3.7,6.7,9.7]):
  frame=folder/f'{i}.png'
  ff(['-ss',time,'-i',master,'-frames:v','1','-vf','crop=1600:890:0:0,pad=1600:900:0:0:color=0xf3f6fb,scale=1280:720',frame])
  frames.append(frame)
 encode(frames,src)
 print('Refined',src.name,flush=True)
 return src.stem,frames
with ThreadPoolExecutor(max_workers=2) as pool:frames=dict(pool.map(refine,sorted(out.glob('*.mp4'))))
pairs={'home':['finance','swe'],'services':['stem','legal'],'work':['medical','mle'],'meridian':['trajectory','program'],'future':['mle','geology']}
for lang in ['zh','en']:
 for name,modules in pairs.items():
  encode([frames[m+'-'+lang][i] for m in modules for i in [0,2]],root/f'public/meridian/backgrounds/{name}-{lang}.mp4')
 encode([frames[m+'-'+lang][1] for m in ['finance','legal','medical','stem','trajectory','mle','program','swe','geology','education']],root/f'public/meridian/clips/reel-{lang}.mp4',2,.6)
 print('Refined backgrounds and reel',lang,flush=True)
print(json.dumps({'walkthroughs':20,'backgrounds':10,'reels':2,'resolution':'1280x720','fps':24,'audio':False,'baked_progress_bar':False,'walkthrough_seconds':6.65}),flush=True)
