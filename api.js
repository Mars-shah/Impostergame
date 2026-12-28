const reply=data=>Response.json(data,{headers:{'Cache-Control':'no-store'}})
async function api(db,a){
 const now=Date.now()
 if(a.action==='create'){
  await db.prepare('CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,data TEXT,rev INTEGER,expires INTEGER)').run()
  await db.prepare('DELETE FROM rooms WHERE expires<?').bind(now).run()
  const g=lobby(),p=add(g,a.name)
  g.mafia=!!a.mafia
  if(a.names){check(Array.isArray(a.names));for(const n of a.names)add(g,n);g.local=true}
  for(let i=0;i<5;i++){
   const code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[draw(32)]).join('')
   if((await db.prepare('INSERT OR IGNORE INTO rooms VALUES(?,?,0,?)').bind(code,JSON.stringify(g),now+21600000).run()).meta.changes)return reply({code,token:p.token,...view(g,p)})
  }
 }
 const code=String(a.code)
 check(/^[A-Z2-9]{5}$/.test(code),'Enter a 5-character room code.')
 for(let i=0;i<24;i++){
  const row=await db.prepare('SELECT data FROM rooms WHERE code=? AND expires>?').bind(code,now).first()
  check(row,'Room not found or expired.')
  let g=JSON.parse(row.data),p=g.players.find(x=>x.token===a.token)
  if(a.action==='join'){
   check(!g.local&&g.phase==='lobby','Round in progress. Join in the next lobby.')
   p=add(g,a.name)
  }else{
   check(p,'You are no longer in this room.')
   if(g.local&&a.rev!==g.rev)return reply(view(g,p))
   if(g.local&&p===g.players[0]&&['pick','ready'].includes(a.action)){const idx=a.action==='pick'?Object.keys(g.votes).length:g.ready.length;act(g,g.players[idx],a)}
   else if(a.action==='sync')return reply(view(g,p))
   else if(a.action==='leave'&&g.phase==='lobby'&&p!==g.players[0])g.players.splice(g.players.indexOf(p),1)
   else act(g,p,a)
  }
  const old=g.rev++
  if((await db.prepare('UPDATE rooms SET data=?,rev=?,expires=? WHERE code=? AND rev=?').bind(JSON.stringify(g),g.rev,now+21600000,code,old).run()).meta.changes)return reply({code,token:p.token,...view(g,p)})
 }
 throw Error('Room busy. Try again.')
}
export default {async fetch(req,env){
 if(new URL(req.url).pathname!=='/api')return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer'}})
 try{
  check(req.method==='POST'&&req.headers.get('content-type')==='application/json')
  return await api(env.DB,await req.json())
 }catch(e){return reply({error:/D1|SQL|undefined|JSON/i.test(e.message)?'Room unavailable. Check the code and try again.':e.message})}
}}
