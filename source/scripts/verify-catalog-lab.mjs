import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import '../src/catalog/catalog.js';
const temp=mkdtempSync(join(process.cwd(),'.demo-check-'));
try {
 await build({entryPoints:['src/catalog/demo-models.js'],outfile:join(temp,'models.mjs'),bundle:true,platform:'node',format:'esm',logLevel:'silent'});
 const {DEMO_MODELS,initialDemo,evaluateDemo}=await import(pathToFileURL(join(temp,'models.mjs')));
 assert.deepEqual(Object.keys(DEMO_MODELS).sort(),globalThis.AxisXCatalog.datasets.map(d=>d.id).sort());
 const run=(id,patch={})=>evaluateDemo(id,{...initialDemo(id),...patch});
 for(const [id,model] of Object.entries(DEMO_MODELS)){
  const states=[initialDemo(id),{...initialDemo(id),...model.edge}];
  for(const control of model.controls)if(control.type==='range')for(const endpoint of [control.min,control.max])states.push({...initialDemo(id),[control.key]:endpoint});
  for(const state of states){const r=evaluateDemo(id,state);assert(r.metrics.length&&r.checks.length,id);assert(!/NaN|Infinity|undefined/.test(JSON.stringify(r)),id);for(const m of r.metrics)if(typeof m.value==='number')assert(Number.isFinite(m.value),id);for(const s of r.series)for(const p of s.points)assert(p.every(Number.isFinite),id);}
  assert.notEqual(JSON.stringify(run(id)),JSON.stringify(run(id,model.edge)),id+' edge fixture must change output');
 }
 assert.equal(run('deepswe',{fixed:false}).metrics[0].value,'user_detail');
 assert.equal(run('programbench',{newline:false}).checks[0].pass,false);
 assert.equal(run('swe-marathon',{once:false}).checks[0].pass,false);
 assert.equal(run('swe-marathon',{input:'BAD'}).metrics[0].value,'MISSING_SEPARATOR');
 assert.equal(run('frontierswe',{input:'3,4'}).metrics[0].value,25);
 assert.equal(run('frontierswe',{input:'x'}).checks[0].pass,false);
 assert.equal(run('terminal-3').metrics[1].value,1);
 assert.equal(run('terminal-4',{links:false}).metrics[1].value,1);
 assert.equal(run('terminal-science').metrics[0].value,2);
 assert.equal(run('ale',{revenue:200,refresh:false}).checks[0].pass,false);
 assert.equal(run('posttrainbench',{leak:true}).checks[0].pass,false);
 assert.equal(run('automationbench',{repeats:5,idempotent:false}).metrics[0].value,5);
 assert.equal(run('automationbench',{approved:false}).metrics[0].value,0);
 assert.equal(run('hle',{a:1}).checks[0].pass,false);
 assert.equal(run('briefcase',{causal:true}).checks[0].pass,false);
 assert.equal(run('gdpval').metrics[0].value,115);
 assert(run('scicode',{steps:40}).metrics[1].value<run('scicode',{steps:2}).metrics[1].value);
 assert.equal(run('omniscience',{answer:'yes'}).checks[0].pass,false);
 assert.equal(run('gdppdf').metrics[1].value,50);
 assert.equal(run('lcr').metrics[0].value,15);
 assert.equal(run('critpt',{damping:0}).series[0].points[0][1],1);
 assert.equal(run('chartography',{error:.3}).checks[0].pass,false);
 assert.equal(run('frontiermath').metrics[0].value,12);
 assert.equal(run('finance').metrics[1].value,-5);
 assert.equal(run('stem').metrics[1].value,12.5);
 assert.equal(run('vertical',{exception:true,priority:false}).checks[0].pass,false);
 assert.equal(run('lifelong',{future:true}).checks[0].pass,false);
 assert.equal(run('rsi',{budget:80}).metrics[1].value,41);
 assert.equal(run('embodied-trajectories').metrics[1].value,0);
 assert.equal(run('world-model',{speed:0}).metrics[0].value,.25);
 assert.equal(run('mechanical-sim').metrics[0].value,8.036);
 assert.equal(run('sim-to-real').matrix.length,63);
 console.log('29 models: complete coverage, edge changes, bounded inputs, golden calculations and fixture semantics passed.');
}finally{rmSync(temp,{recursive:true,force:true})}
