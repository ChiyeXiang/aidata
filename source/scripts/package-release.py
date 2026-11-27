"""Package two already validated static exports and the portable source tree."""
from pathlib import Path
import shutil,json,hashlib,zipfile,sys
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve()
if '--finish' in sys.argv:
 assert out.is_dir()
 source=out/'source';source.mkdir()
 for name in ['src','public','scripts','worker','drizzle','docs']:
  shutil.copytree(root/name,source/name)
 for file in root.iterdir():
  if file.is_file() and (file.suffix in ['.md','.json','.js','.mjs','.ts','.html','.txt','.conf'] or file.name=='.gitignore'):
   shutil.copy2(file,source/file.name)
 report={'release':'R32','static_builds':json.loads((out/'BUILD-VALIDATION.json').read_text()),'media':json.loads((out/'MEDIA-VALIDATION.json').read_text()),'routes':72,'datasets':29,'mode':'static email drafts; no API required','source_included':True,'credentials_included':False}
 report['source_commit']=__import__('subprocess').check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip()
 files=sorted(p for p in out.rglob('*') if p.is_file())
 report['files_before_manifest']=len(files)
 (out/'PACKAGE-VALIDATION.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
 files=sorted(p for p in out.rglob('*') if p.is_file())
 (out/'SHA256SUMS.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.relative_to(out).as_posix()+'\n' for p in files))
 archive=out.with_suffix('.zip')
 with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for p in sorted(out.rglob('*')):
   if p.is_file():z.write(p,out.name+'/'+p.relative_to(out).as_posix())
 with zipfile.ZipFile(archive) as z:
  assert z.testzip() is None
  assert len(z.namelist())==len(files)+1
 print(json.dumps({'archive':str(archive),'bytes':archive.stat().st_size,'files':len(files)+1,'sha256':hashlib.sha256(archive.read_bytes()).hexdigest(),'zip_crc':'passed'}),flush=True)
 sys.exit(0)
assert not out.exists(), 'Use a new package directory'
out.mkdir(parents=True)
for src,dst in [('dist','deploy-root'),('dist-custom','deploy-ai-data')]:
 assert (root/src/'index.html').is_file(),src+' must be a static build, not the hosted Worker layout'
 config=(root/src/'acquisition/deployment-config.js').read_text()
 assert '\"staticExport\":true' in config,src+' must use static export mode'
 shutil.copytree(root/src,out/dst)
for name in ['DEPLOYMENT.md','README.md','RELEASE-R32.md','nginx.example.conf','nginx-root.example.conf','上线.txt','VALIDATION.json','BUILD-VALIDATION.json','MEDIA-VALIDATION.json']:
 shutil.copy2(root/name,out/name)
print('Staged both static builds. Run with --finish after the final hosted build to include current portable source.',flush=True)
