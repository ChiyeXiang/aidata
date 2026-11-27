import assert from 'node:assert/strict';
import {STUDIES,normalizeStudy,studyMetrics,studyUrl} from '../src/study-config.js';
for(const [kind,c] of Object.entries(STUDIES)){
 for(const p of c.presets){const url=new URL(studyUrl(kind,p,'zh','https://example.test','/ai/data'));assert.equal(url.pathname,'/ai/data/zh/embodied/'+kind);assert.deepEqual(normalizeStudy(kind,Object.fromEntries([...url.searchParams].map(([k,v])=>[k.slice(2),v]))),p);assert(studyMetrics(kind,p).every(m=>Number.isFinite(m.value)));}
 const invalid=normalizeStudy(kind,Object.fromEntries(Object.keys(c.bounds).map(k=>[k,'NaN'])));assert.deepEqual(invalid,c.defaults);
}
assert.deepEqual(normalizeStudy('simulation',{force:999,thickness:-1,young:Infinity}),{force:160,thickness:8,young:70});
assert.equal(normalizeStudy('trajectories',{offset:83,correction:''}).offset,80);
console.log('Validated all scenario presets, URL/subpath roundtrips, parameter clamping and finite comparison metrics.');
