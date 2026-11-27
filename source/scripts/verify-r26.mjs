import assert from 'node:assert/strict';
import {rankSearch} from '../src/search-engine.js';
import {evidenceFixtures,checkEvidence} from '../src/evidence-checks.js';
const records=[{name:'Financial review',desc:'A case',kind:'case',url:'/case'},{name:'Finance',desc:'Data',kind:'product',url:'/product'},{name:'Docs',desc:'Documents',kind:'page',url:'/docs'}];
assert.deepEqual(rankSearch(records,'finance').map(r=>r.url),['/product','/case']);
assert.deepEqual(rankSearch(records,'金融','case').map(r=>r.url),['/case']);
assert.equal(rankSearch(records,'ＦＩＮＡＮＣＥ')[0].url,'/product');
assert.equal(rankSearch(records,'unmatched').length,0);
assert.equal(rankSearch(records,'finance document').length,0);
for(const f of evidenceFixtures){
 const good={value:String(f.expected),version:f.version,linked:true};
 assert.equal(checkEvidence(f,good).accepted,true);
 for(const patch of [{value:''},{value:'NaN'},{value:String(f.expected+1)},{version:'previous'},{linked:false}])assert.equal(checkEvidence(f,{...good,...patch}).accepted,false);
 assert.equal(checkEvidence(f,{value:'',version:'previous',linked:false}).checks.filter(c=>c.ok).length,0);
 assert.equal(JSON.parse(JSON.stringify(checkEvidence(f,good))).illustrative,true);
}
console.log('R26: bilingual synonyms, ranked/filter searches, fullwidth input, empty and multi-term searches; three evidence fixtures reject missing, invalid, wrong-version and wrong-result data.');

assert.equal(rankSearch([{name:'Versions',desc:'updated versions',kind:'page'}],'RSI').length,0);
