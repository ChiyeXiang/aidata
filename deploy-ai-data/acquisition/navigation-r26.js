(()=>{
 const root=document.getElementById('aq-site-navigation'),sections=window.AxisXNavigation||[];
 if(!root)return;
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 const toggle=make('button','aq-mobile-toggle','全部业务导航');toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','aq-navigation-bar');root.append(toggle);
 const nav=make('nav','aq-navigation-bar');nav.id='aq-navigation-bar';nav.setAttribute('aria-label','主导航');root.append(nav);
 const panel=make('div','aq-navigation-panel');panel.id='aq-navigation-panel';panel.hidden=true;root.append(panel);
 let active=null,trigger=null;
 const close=()=>{active=null;panel.hidden=true;nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded','false'));};
 sections.forEach(s=>{const b=make('button','',s.zh);b.type='button';b.dataset.section=s.id;b.setAttribute('aria-controls',panel.id);b.setAttribute('aria-expanded','false');b.addEventListener('click',()=>{
  if(active===s.id){close();return;}close();active=s.id;trigger=b;b.setAttribute('aria-expanded','true');panel.replaceChildren();panel.hidden=false;
  const heading=make('div','aq-panel-heading');const title=make('h2','',s.intro[0]);heading.append(title);const exit=make('button','','×');exit.type='button';exit.setAttribute('aria-label','关闭业务导航');exit.addEventListener('click',()=>{close();b.focus()});heading.append(exit);panel.append(heading);
  const columns=make('div','aq-panel-columns'+(s.id==='products'?' aq-products':''));
  s.links.forEach(g=>{const col=make('div');if(s.id==='products')col.append(make('h3','',g.title));g.links.forEach(item=>{const a=make('a');a.href='../zh'+item.path;a.append(make('strong','',item.title));if(s.id!=='products')a.append(make('span','',item.description));col.append(a)});columns.append(col)});panel.append(columns);
 });nav.append(b)});
 const sourcing=make('a','aq-current','数据求购');sourcing.href='#form';sourcing.setAttribute('aria-current','page');nav.append(sourcing);
 toggle.addEventListener('click',()=>{const value=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(value));root.classList.toggle('aq-open',value);if(!value)close();});
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()});document.addEventListener('focusin',e=>{if(!root.contains(e.target))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();trigger?.focus()}});
 const entry=document.getElementById('aq-brand-entry');setTimeout(()=>entry?.remove(),760);
 // Restore the transition when a history entry is restored from the browser cache.
 window.addEventListener('pageshow',e=>{if(e.persisted&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const el=make('div');el.id='aq-brand-entry';el.setAttribute('aria-hidden','true');el.append(make('strong','','AxisX'),make('span','','专业数据 · 探索下一代能力'));document.body.prepend(el);setTimeout(()=>el.remove(),760);}});
})();
