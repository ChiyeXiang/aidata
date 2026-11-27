import {writeFileSync} from 'node:fs';
import {NAV_SECTIONS,navInfo} from '../src/navigation-model.js';
import '../src/catalog/catalog.js';
const {groups,datasets}=globalThis.AxisXCatalog;
const sections=NAV_SECTIONS.map(s=>({...s,links:s.id==='products'?groups.map(g=>({title:g.name,links:datasets.filter(d=>d.group===g.id).map(d=>({title:d.name,description:d.brief,path:'/products?dataset='+d.id}))})):s.paths.map(path=>({title:navInfo(path,'zh').title,links:[{...navInfo(path,'zh'),path}]}))}));
writeFileSync('public/acquisition/navigation-data.js','// Generated from the shared navigation and catalogue.\nwindow.AxisXNavigation='+JSON.stringify(sections)+';\n');
