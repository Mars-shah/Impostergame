import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
const choose=new Function(readFileSync('engine.js','utf8')+';return choose')()
for(let streak of [0,1,2,3]){
 const counts=[0,0,0,0]
 for(let i=0;i<24000;i++)counts[choose([0,1,2,3],0,streak)]++
 console.log('streak',streak,counts)
 counts.forEach((n,i)=>assert(Math.abs(n/24000-(streak<2?.25:i?4/13:1/13))<.02))
}
const s=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:3219,DB_PATH:':memory:'},stdio:'inherit'})
const req=async(action,p={},data={})=>(await fetch('http://localhost:3219/api',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,code:p.code,token:p.token,rev:p.rev,round:1,...data})})).json()
try{
 for(let i=0;i<50;i++){try{await fetch('http://localhost:3219');break}catch{await new Promise(r=>setTimeout(r,50))}}
 for(let mode of ['Blank','Hint','Decoy']){
 const h=await req('create',{}, {name:'Host'})
 const all=[h,...await Promise.all(Array.from({length:19},(_,i)=>req('join',{code:h.code},{name:'P'+i})))]
 assert(all.every(x=>x.token))
 const start={topic:'School',mode}
 assert((await req('start',all[1],start)).error)
 assert.equal((await req('start',h,start)).phase,'deal')
 const cards=await Promise.all(all.map(p=>req('sync',p)))
 assert(cards.every(x=>x.category==='School'&&!x.imp&&!x.word&&!x.first&&!x.players.some(p=>p.token)))
 assert.equal(new Set(cards.map(x=>x.card[1])).size,2)
 assert.equal(cards.filter(x=>x.card[0]==='Your word').length,mode==='Decoy'?20:19)
 await Promise.all(all.map(p=>req('ready',p)))
 const talk=await req('sync',h)
 assert(all.some(p=>p.me===talk.first))
 await req('vote',h)
 assert((await req('pick',h,{id:h.me})).error)
 await Promise.all(all.map((p,i)=>req('pick',p,{id:all[(i+1)%20].me})))
 assert.match((await req('sync',h)).winner,/Tie/)
 assert.equal((await req('reset',h)).phase,'lobby')
 }
 for(const count of [4,5])for(const local of [false,true]){
  const guests=['B','C','D','E'].slice(0,count-1)
  const h=await req('create',{}, {name:'Host',mafia:true,names:local?guests:undefined})
  const people=[h]
  if(!local)for(const name of guests)people.push(await req('join',{code:h.code},{name}))
  let state=await req('start',h,{mafia:true})
  const ids=state.players.map(x=>x.id)
  const call=async(action,user,more={})=>{
   state=await req(action,local?{...h,rev:state.rev}:user,{night:1,...more})
   assert(!state.error,state.error)
   return state
  }
  const roles={}
  for(let i=0;i<count;i++){
   const u=local?h:people[i]
   const card=await call('sync',u)
   assert.equal(card.actor,ids[i])
   assert(!card.roles&&!card.moves)
   roles[card.role]=card.actor
   const id=card.targets[0]
   const receipt=await call('move',u,{id})
   assert(receipt.receipt)
   await call('seal',u)
   if(!local)assert(!state.role&&!state.receipt)
  }
  assert.equal(state.phase,'day')
  assert(roles.Mafia&&roles.Doctor&&roles.Detective&&roles.Villager)
  const alive=ids.filter(x=>!state.dead.includes(x))
  await call('advance',h)
  for(const actor of alive){
   const u=local?h:people.find(x=>x.me===actor)
   const id=actor===roles.Mafia?alive.find(x=>x!==actor):roles.Mafia
   await call('ballot',u,{id})
  }
  assert.equal(state.winner,'Town wins')
  await call('reset',h)
  await call('game',h,{mafia:false})
  await call('start',h,{topic:'Sports',mode:'Hint',speech:'Starts with…',letter:'M'})
  assert.equal(state.letter,'M')
  assert.equal(state.category,'Sports')
  assert(!state.roles&&!state.mafia)
 }
 let p=await req('create',{}, {name:'A',names:['B','C']})
 p=await req('start',p,{topic:'Any',mode:'Decoy'})
 for(let i=0;i<3;i++){p=await req('ready',p)}
 assert.equal(p.phase,'talk')
 p=await req('vote',p)
 for(let i of [1,0,0])p=await req('pick',p,{id:p.players[i].id})
 assert.equal(p.phase,'result')
 console.log('Passed')
}finally{s.kill()}

// Draw a full deck in each mode, checking the role views and the refill.
const game=new Function(readFileSync('engine.js','utf8')+';return {lobby,add,act,view}')()
for(const [topic,size] of [['Places',45],['Celebrities',50],...['Food & drinks','Sports','Animals','Jobs','At the mall','Technology','Music','Space'].map(t=>[t,12])]){
 for(const mode of ['Blank','Hint','Decoy']){
  const g=game.lobby(),players=['A','B','C'].map(n=>game.add(g,n))
  const seen=new Set()
  for(let n=0;n<=size;n++){
   const previous=g.word
   game.act(g,players[0],{action:'start',mode,topic})
   assert.equal(g.category,topic)
   assert.notEqual(g.word,previous)
   assert(g.hint && g.decoy && g.word && g.decoy!==g.word)
   if(n<size)assert(!seen.has(g.word))
   seen.add(g.word)
   const cards=players.map(p=>game.view(g,p).card[1])
   assert.equal(cards.filter(w=>w===g.word).length,2)
   assert(cards.includes(mode==='Hint'?g.hint:mode==='Decoy'?g.decoy:'No word'))
   game.act(g,players[0],{action:'reset'})
  }
  assert.equal(seen.size,size)
 }
}
console.log('Places and Celebrities passed')
for(const count of [4,5,8,12,20]){
 const g=game.lobby()
 const players=Array.from({length:count},(_,i)=>game.add(g,'Player '+i))
 const host=players[0]
 const act=(p,action,id)=>game.act(g,p,{action,id,round:g.round,night:g.night})
 game.act(g,host,{action:'start',mafia:true})
 const team=players.filter(p=>g.roles[p.id]==='Mafia')
 assert.equal(team.length,Math.floor(count/4))
 const firstLead=g.lead
 const doctor=players.find(p=>g.roles[p.id]==='Doctor')
 for(let i=0;i<12&&g.phase!=='result';i++){
  const living=players.filter(p=>!g.dead.includes(p.id))
  const victim=i===0?doctor:living.find(p=>g.roles[p.id]!=='Mafia'&&p!==doctor)
  assert.throws(()=>act(players[1],'advance'))
  if(i===1&&count>=8)assert.notEqual(g.lead,firstLead)
  for(const p of living){
   const v=game.view(g,p)
   if(p===doctor&&i===1)assert(!v.targets.includes(doctor.id))
   if(p.id===g.lead)assert.throws(()=>act(p,'move',team[0].id))
   const id=p.id===g.lead?victim.id:p===doctor?(i===0?doctor.id:v.targets.find(x=>x!==victim.id)):v.targets[0]
   act(p,'move',id);act(p,'seal')
  }
  if(i===0)assert.equal(g.dead.length,0)
  if(g.phase==='result')break
  act(host,'advance')
  const alive=players.filter(p=>!g.dead.includes(p.id))
  alive.forEach((p,j)=>act(p,'ballot',alive[(j+1)%alive.length].id))
  assert.equal(g.phase,'dusk')
  act(host,'advance')
 }
 assert.equal(g.winner,'Mafia wins')
}
console.log('Mafia night rotation, saves, ties and both win conditions passed')

// Exercise the rendered controls with a minimal document stub.
const worker=(await import('./dist/server/index.js')).default
const page=await (await worker.fetch(new Request('https://example.org/'))).text()
const main={innerHTML:''}
const ui=new Function('document','location','sessionStorage','setInterval',page.split('<script>')[1].split('</script>')[0]+
 ';return state=>{session={code:"TESTS"};v=state;mafia=v.mafia;shown=false;render();const hidden=main.innerHTML;shown=true;render();return [hidden,main.innerHTML]}')(
 {querySelector:()=>main,getElementById:()=>({innerHTML:''}),body:{classList:{toggle(){}}},addEventListener(){}},{search:''},{},()=>{})
assert(main.innerHTML.includes('Mafia'))
const g=game.lobby(),host=game.add(g,'a')
for(const n of ['b','c','d','e'])game.add(g,n)
assert(ui(game.view(g,host))[0].includes('Speaking rule'))
assert.throws(()=>game.act({...g,players:g.players.slice(0,3)},host,{action:'start',mafia:true}),/at least 4/)
assert(ui(game.view({...g,mafia:true,players:g.players.slice(0,4)},host))[0].includes('4 minimum'))
game.act(g,host,{action:'start',topic:'Space',mode:'Blank',speech:'Starts with…',letter:'R'})
for(const p of g.players){
 const [hidden,shown]=ui(game.view(g,p))
 assert(hidden.includes('Start with R')&&shown.includes('Start with R'))
}
game.act(g,host,{action:'reset'})
game.act(g,host,{action:'start',mafia:true})
for(const p of g.players){
 const [hidden,shown]=ui(game.view(g,p))
 assert(hidden.includes('Reveal role')&&shown.includes(g.roles[p.id]))
 assert(!hidden.includes('<h2>'+g.roles[p.id]+'</h2>'))
}
console.log('Rendered controls passed')
const settings=ui(game.view({...g,mafia:false,phase:'lobby'},host))[0]
assert(settings.includes('id="deck"')&&settings.indexOf('id="deck"')<settings.indexOf('id="speech"'))
assert(!settings.includes('Topic mode'))
for(const topic of ['Celebrities','Any','Sports']){
 for(const speech of ['Free choice','Locations only','Theme · School','Starts with…']){
  game.act(g,host,{action:'reset'})
  game.act(g,host,{action:'start',topic,mode:'Hint',speech,letter:'S'})
  if(topic!=='Any')assert.equal(g.category,topic)
  for(const p of g.players){
   const state=game.view(g,p)
   assert.equal(state.speech,speech)
   assert.equal(state.letter,speech==='Starts with…'?'S':'')
   const screen=ui(state)[0]
   assert(screen.includes(state.letter?'Start with S':speech))
   game.act(g,p,{action:'ready',round:g.round})
  }
  const talk=ui(game.view(g,host))[0]
  assert(!talk.includes('Every clue must relate'))
  assert(talk.includes(topic==='Any'?'All decks':topic))
 }
}
console.log('Independent deck and speaking controls passed')
