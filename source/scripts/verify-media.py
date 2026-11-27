"""Decode every shipped image/video; verify both deployment roots and deep routes."""
from pathlib import Path
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
import subprocess,json,hashlib,re,struct,sys
from urllib.parse import urlsplit,unquote
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
images=[];videos=[]
for p in sorted((root/'public').rglob('*')):
 if p.suffix.lower() in ['.png','.jpg','.jpeg','.webp']:
  with Image.open(p) as im: im.load();images.append({'file':str(p.relative_to(root/'public')),'format':im.format,'size':list(im.size)})
 if p.suffix=='.mp4': videos.append(p)
def check_video(p):
 probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
 v=next(s for s in probe['streams'] if s['codec_type']=='video')
 assert v['codec_name']=='h264' and v['pix_fmt']=='yuv420p',str(p)
 check=subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','null','-'],capture_output=True,text=True)
 assert check.returncode==0 and not check.stderr,check.stderr
 boxes=[]
 with p.open('rb') as f:
  offset=0
  while offset<p.stat().st_size:
   f.seek(offset);header=f.read(8)
   if len(header)<8:break
   size,name=struct.unpack('>I4s',header)
   if size==1:size=struct.unpack('>Q',f.read(8))[0]
   if size==0:size=p.stat().st_size-offset
   assert size>=8
   boxes.append(name.decode('ascii'));offset+=size
 assert boxes.index('moov')<boxes.index('mdat'),'Missing faststart '+str(p)
 return {'file':str(p.relative_to(root/'public')),'codec':v['codec_name'],'pixel_format':v['pix_fmt'],'width':v['width'],'height':v['height'],'duration':float(probe['format']['duration']),'faststart':True,'full_decode':'passed'}
if '--build-only' not in sys.argv:
 with ThreadPoolExecutor(max_workers=4) as pool: video_results=list(pool.map(check_video,videos))
 report={'images':len(images),'videos':len(videos),'image_decode':'passed','video_decode':'passed','files':video_results,'browser_playback':'Automated media decode; interactive browser checks documented separately.'}
 (root/'MEDIA-VALIDATION.json').write_text(json.dumps(report,indent=2)+'\n')
 print(json.dumps({k:v for k,v in report.items() if k!='files'}),flush=True)
class References(HTMLParser):
 def __init__(self):super().__init__();self.refs=[]
 def handle_starttag(self,tag,attrs):
  for name,value in attrs:
   if name in ['src','poster','href','data-src'] and value:self.refs.append(value)
checks=[]
for dirname,base in [('dist',''),('dist-custom','/ai/data')]:
 directory=root/dirname
 assert directory.is_dir(),dirname+' missing'
 count=0
 for p in directory.rglob('*.html'):
  parser=References();parser.feed(p.read_text())
  for ref in parser.refs:
   parsed=urlsplit(ref)
   if parsed.scheme or parsed.netloc or not parsed.path:continue
   path=unquote(parsed.path)
   if path.startswith('/'):
    assert not base or path.startswith(base+'/'),(str(p),path)
    local=directory/path[len(base):].lstrip('/')
   else:local=p.parent/path
   assert local.exists() or local.with_suffix('.html').exists(),(str(p),ref)
   count+=1
 for p in (root/'public').rglob('*'):
  if p.is_file() and p.name not in ['robots.txt','sitemap.xml']:
   q=directory/p.relative_to(root/'public')
   assert q.exists(),str(q)
   if str(p.relative_to(root/'public')) not in ['acquisition/shared-header.js']:
    assert hashlib.sha256(p.read_bytes()).digest()==hashlib.sha256(q.read_bytes()).digest(),str(q)
 for p in (directory/'assets').glob('*.css'):
  for ref in re.findall(r'url\([\s\'\"]*([^\)\'\"]+)',p.read_text()):
   if ref.startswith('data:'):continue
   if ref.startswith('/'):
    assert ref.startswith(base+'/');q=directory/ref[len(base):].lstrip('/')
   else:q=p.parent/ref
   assert q.exists(),str(q)
 checks.append({'build':dirname,'html':len(list(directory.rglob('*.html'))),'references_checked':count,'public_files':len([p for p in (root/'public').rglob('*') if p.is_file()]),'missing':0})
(root/'BUILD-VALIDATION.json').write_text(json.dumps(checks,indent=2)+'\n');print(json.dumps(checks),flush=True)
