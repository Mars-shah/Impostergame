const decks={
'Stadium items':'Jersey/Scarf/Loyalty,Whistle/Horn/Authority,Scoreboard/Stopwatch/Pressure,Ticket/Wristband/Access,Popcorn/Nachos/Break,Flag/Banner/Pride,Helmet/Pads/Impact,Bleachers/Bench/Rows,Floodlights/Spotlight/Evening,Microphone/Speaker/Announcement',
'Office supplies':'Stapler/Paper clip/Commitment,Highlighter/Marker/Priority,Envelope/Folder/Privacy,Printer/Scanner/Queue,Tape/Glue/Repair,Calendar/Planner/Deadline,Notebook/Sticky note/Reminder,Shredder/Trash can/Evidence,Stamp/Signature/Approval,Keyboard/Mouse/Shortcut',
'School':'Chalk/Marker/Dust,Backpack/Lunchbox/Weight,Locker/Desk/Storage,Recess/Gym/Freedom,Exam/Quiz/Silence,Principal/Teacher/Authority,Bus/Carpool/Route,Pencil/Pen/Pressure,Report card/Certificate/Reaction,Textbook/Workbook/Chapter',
'University':'Dorm/Apartment/Independence,Tuition/Scholarship/Investment,Professor/Tutor/Guidance,Library/Study hall/Focus,Lecture/Seminar/Attendance,Midterm/Final/Cramming,Campus tour/Orientation/Map,Graduation/Prom/Family,Internship/Research/Experience,Thesis/Essay/Defence',
'Kitchen':'Toaster/Oven/Morning,Fridge/Freezer/Midnight,Blender/Mixer/Noise,Spatula/Tongs/Turn,Kettle/Coffee pot/Steam,Fork/Spoon/Setting,Sink/Dishwasher/Chores,Pan/Pot/Heat,Apron/Oven mitt/Protection,Plate/Bowl/Portion',
'Beach':'Sunscreen/Umbrella/Layer,Towel/Blanket/Shake,Surfboard/Paddleboard/Balance,Sandcastle/Sculpture/Temporary,Seashell/Pebble/Collection,Tide/Wave/Cycle,Sunglasses/Hat/Glare,Crab/Lobster/Sideways,Bucket/Shovel/Handle,Flip-flops/Sandals/Footprint',
'Airport':'Passport/Boarding pass/Identity,Runway/Highway/Speed,Suitcase/Backpack/Limit,Pilot/Captain/Trust,Gate/Terminal/Number,Security/Customs/Delay,Window/Aisle/Preference,Seatbelt/Buckle/Signal,Takeoff/Landing/Pressure,Lounge/Café/Waiting',
'Haunted house':'Ghost/Shadow/Memory,Coffin/Tombstone/Rest,Attic/Basement/Storage,Spider/Bat/Corner,Candle/Lantern/Breath,Mirror/Portrait/Vanity,Skull/Skeleton/Grin,Witch/Wizard/Recipe,Werewolf/Vampire/Change,Scream/Whisper/Warning',
'Movie night':'Trailer/Poster/Promise,Director/Producer/Vision,Popcorn/Chips/Crunch,Cinema/Theatre/Rows,Credits/Subtitles/Names,Sequel/Remake/Return,Villain/Hero/Motive,Stunt/Trick/Risk,Comedy/Drama/Timing,Costume/Makeup/Transformation',
'Camping':'Tent/Cabin/Shelter,Flashlight/Lantern/Battery,Compass/Map/Direction,Campfire/Barbecue/Circle,Marshmallow/Chocolate/Sticky,Hiking/Climbing/Blisters,Lake/River/Reflection,Mosquito/Bee/Itch,Sleeping bag/Blanket/Zip,Canoe/Kayak/Rhythm'
}
const topics=Object.keys(decks)
function draw(n){
 let x
 do{x=crypto.getRandomValues(new Uint32Array(1))[0]}while(x>=2**32-2**32%n)
 return x%n
}
function choose(ids,last,streak){
 const tickets=ids.flatMap(id=>Array(id===last&&streak>=2?1:4).fill(id))
 return tickets[draw(tickets.length)]
}
function check(ok,msg='That action is unavailable. Refresh and try again.'){if(!ok)throw Error(msg)}
function add(g,name){
 name=String(name||'').trim().replace(/\s+/g,' ')
 check(name&&name.length<=18,'Use a name of 1–18 characters.')
 check(!g.players.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Choose a different name.')
 check(g.players.length<20,'Room full.')
 const p={name,id:crypto.randomUUID(),token:crypto.randomUUID()}
 g.players.push(p)
 return p
}
function lobby(){return {players:[],phase:'lobby',round:0,used:[],rev:0,mode:'Blank',topic:'Any',challenge:false}}
function act(g,p,a){
 const host=p===g.players[0], ids=g.players.map(x=>x.id)
 if(a.action==='reset'&&host){g.phase='lobby';return}
 if(a.action==='kick'&&host&&g.phase==='lobby'){
  g.players=g.players.filter(x=>x===p||x.id!==a.id);return
 }
 if(a.action==='start'&&host&&g.phase==='lobby'){
  check(ids.length>=3,'You need at least 3 players.')
  check(['Blank','Hint','Decoy'].includes(a.mode)&&['Any',...topics].includes(a.topic))
  g.mode=a.mode;g.topic=a.topic;g.challenge=!!a.challenge
  let options=topics.filter(t=>a.topic==='Any'||t===a.topic).flatMap(t=>decks[t].split(',').map(w=>[t,...w.split('/')]))
  let fresh=options.filter(o=>!g.used.includes(o[1]))
  if(!fresh.length){g.used=g.used.filter(w=>!options.some(o=>o[1]===w));fresh=options.filter(o=>o[1]!==g.word)}
  ;[g.category,g.word,g.decoy,g.hint]=fresh[draw(fresh.length)]
  g.used.push(g.word)
  let imp=choose(ids,g.imp,g.streak)
  g.streak=g.imp===imp?g.streak+1:1;g.imp=imp
  g.first=ids[draw(ids.length)]
  g.ready=[];g.votes={};g.phase='deal';g.round++;return
 }
 check(a.round===g.round)
 if(a.action==='ready'&&g.phase==='deal'){
  if(!g.ready.includes(p.id))g.ready.push(p.id)
  if(g.ready.length===ids.length)g.phase='talk'
 }else if(a.action==='vote'&&host&&g.phase==='talk')g.phase='vote'
 else if(a.action==='pick'&&g.phase==='vote'){
  check(ids.includes(a.id)&&a.id!==p.id&&!g.votes[p.id])
  g.votes[p.id]=a.id
  if(Object.keys(g.votes).length===ids.length)g.phase='result'
 }else check(false)
}
function view(g,p){
 let {phase,round,mode,topic,challenge,rev}=g
 let v={phase,round,mode,topic,challenge,rev,me:p.id,host:g.players[0]===p,players:g.players.map(({id,name})=>({id,name}))}
 v.local=!!g.local
 if(phase==='lobby')return v
 if(challenge)v.category=g.category
 if(phase==='deal'||phase==='talk'){
  v.ready=g.ready
  if(g.local){if(phase==='talk')return {...v,first:g.first};p=g.players[g.ready.length]}
  v.card=p.id===g.imp?mode==='Blank'?['Impostor','No word']:mode==='Hint'?['Impostor · hint',g.hint]:['Your word',g.decoy]:['Your word',g.word]
 }
 if(phase==='talk')v.first=g.first
 if(phase==='vote')v.voted=Object.keys(g.votes)
 if(phase==='result'){
  v.imp=g.imp;v.word=g.word;v.extra=mode==='Hint'?g.hint:mode==='Decoy'?g.decoy:''
  v.players.forEach(x=>x.count=Object.values(g.votes).filter(id=>x.id===id).length)
  let top=v.players.filter(x=>x.count===Math.max(...v.players.map(y=>y.count)))
  v.winner=top.length>1?'Tie! Impostor escapes':top[0].id===g.imp?'Impostor caught!':'Impostor escapes!'
 }
 return v
}
