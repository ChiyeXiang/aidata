// The regular Vite build remains usable on the existing Nginx host.
import {mkdir, rename, copyFile, readdir} from 'node:fs/promises';
const entries=await readdir('dist');
await mkdir('dist/client');
for(const name of entries)await rename('dist/'+name,'dist/client/'+name);
await mkdir('dist/server');
await copyFile('worker/index.js','dist/server/index.js');
