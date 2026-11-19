const reply = (body, status) => Response.json(body, {status, headers:{'Cache-Control':'no-store'}});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const buyer = url.pathname === '/api/procurement';
    if (!buyer && url.pathname !== '/api/acquisition') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply({error:'Method not allowed'},405);
    if (request.headers.get('Origin') !== url.origin || !request.headers.get('Content-Type')?.startsWith('application/json')) return reply({error:'Invalid request'},403);
    if (Number(request.headers.get('Content-Length')) > 70000) return reply({error:'Too large'},413);
    let input;
    try {const raw=await request.text();if(raw.length>50000)return reply({error:'Too large'},413);input=JSON.parse(raw)} catch {return reply({error:'Invalid JSON'},400)}
    const {key,contact,category,summary,consent}=input || {};
    if(typeof key!=='string'|| !/^[0-9a-f-]{36}$/i.test(key)||consent!==true||
      ![contact,category,summary].every(v=>typeof v==='string'&&v.trim())||
      contact.length>600||category.length>50||summary.length>24000) return reply({error:'Invalid fields'},400);
    const id=(buyer?'AX-B-':'AX-')+crypto.randomUUID().slice(0,13).toUpperCase();
    try {
      const result=await env.DB.batch([
        env.DB.prepare(buyer ? 'INSERT INTO procurement_requests(id,request_key,contact,category,summary) VALUES(?,?,?,?,?) ON CONFLICT(request_key) DO NOTHING' : 'INSERT INTO acquisition_requests(id,request_key,contact,category,summary) VALUES(?,?,?,?,?) ON CONFLICT(request_key) DO NOTHING').bind(id,key,contact.trim(),category,summary),
        env.DB.prepare(buyer ? 'SELECT id FROM procurement_requests WHERE request_key=?' : 'SELECT id FROM acquisition_requests WHERE request_key=?').bind(key)
      ]);
      return reply({id:result[1].results[0].id},201);
    } catch {return reply({error:'暂未确认保存，请重试'},503)}
  }
};
