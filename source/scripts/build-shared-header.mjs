import {writeFileSync} from 'node:fs';
import {build} from 'esbuild';
const base=process.env.AXISX_BASE_PATH||'/';
await build({entryPoints:['src/acquisition-header.jsx'],outfile:'public/acquisition/shared-header.js',bundle:true,format:'esm',target:'es2022',minify:true,define:{'import.meta.env.BASE_URL':JSON.stringify(base),'process.env.NODE_ENV':'"production"'},logLevel:'warning'});
console.log('Built the shared React navigation and search for data assessment.');

writeFileSync('public/acquisition/deployment-config.js','window.AxisXDeployment='+JSON.stringify({staticExport:process.env.VITE_STATIC_EXPORT==='true'})+';\n');
