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
 const start={topic:'School',challenge:true,mode}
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
for(const [topic,size] of [['Places',45],['Celebrities',50]]){
 for(const mode of ['Blank','Hint','Decoy']){
  const g=game.lobby(),players=['A','B','C'].map(n=>game.add(g,n))
  const seen=new Set()
  for(let n=0;n<=size;n++){
   const previous=g.word
   game.act(g,players[0],{action:'start',mode,topic,challenge:true})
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
