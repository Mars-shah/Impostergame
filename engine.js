const decks={
'Food & drinks':'Pizza/Lasagna/Slice,Sushi/Dumplings/Roll,Burger/Sandwich/Stack,Poutine/Nachos/Loaded,Tacos/Burrito/Fold,Pancakes/Waffles/Stack,Ice cream/Yogurt/Scoop,Bubble tea/Milkshake/Straw,Lemonade/Iced tea/Porch,Coffee/Hot chocolate/Deadline,Chocolate/Caramel/Wrapper,Croissant/Bagel/Layers',
'Sports':'Cricket/Baseball/Boundary,Soccer/Rugby/Grass,Hockey/Lacrosse/Boards,Basketball/Netball/Bounce,Volleyball/Badminton/Dive,Tennis/Squash/Serve,Golf/Bowling/Precision,Swimming/Rowing/Lanes,Boxing/Wrestling/Bell,Formula One/Karting/Pit,Skiing/Snowboarding/Lift,Gymnastics/Dance/Balance',
'Animals':'Elephant/Rhino/Memory,Shark/Dolphin/Fin,Lion/Tiger/Pride,Panda/Koala/Leaves,Cat/Rabbit/Whiskers,Dog/Wolf/Loyalty,Octopus/Squid/Ink,Horse/Zebra/Sprint,Penguin/Seal/Colony,Snake/Lizard/Shedding,Owl/Eagle/Silence,Monkey/Gorilla/Branch',
'Jobs':'Doctor/Nurse/Rounds,Pilot/Astronaut/Altitude,Teacher/Professor/Patience,Chef/Baker/Heat,Lawyer/Judge/Argument,Firefighter/Paramedic/Alarm,Detective/Journalist/Evidence,Software engineer/Architect/Design,Dentist/Surgeon/Chair,Actor/Model/Audition,Photographer/Director/Focus,Mechanic/Electrician/Tools',
'At the mall':'Sneakers/Boots/Laces,Escalator/Elevator/Level,Food court/Café/Tray,Receipt/Coupon/Proof,Mannequin/Statue/Still,Perfume/Cologne/Sample,Fitting room/Washroom/Curtain,Wallet/Purse/Pocket,Sale/Clearance/Rush,Gift card/Credit card/Balance,Shopping cart/Basket/Wheels,Parking lot/Garage/Space',
'Technology':'Smartphone/Tablet/Pocket,Charger/Battery/Outlet,Headphones/Earbuds/Privacy,Laptop/Desktop/Hinge,Wi-Fi/Bluetooth/Range,Camera/Webcam/Focus,Drone/Helicopter/Remote,Password/PIN/Memory,Smartwatch/Tracker/Wrist,Projector/Television/Wall,Robot/Computer/Automation,Microchip/Hard drive/Tiny',
'Music':'Guitar/Bass/Strings,Piano/Keyboard/Pedal,Drums/Cymbals/Pulse,Concert/Festival/Crowd,DJ/Producer/Transition,Playlist/Album/Shuffle,Violin/Cello/Bow,Chorus/Verse/Repeat,Rapper/Singer/Flow,Karaoke/Talent show/Courage,Trumpet/Saxophone/Breath,Record/CD/Spin',
'Space':'Moon/Sun/Phase,Mars/Venus/Rust,Saturn/Jupiter/Jewellery,Earth/Mars/Home,Comet/Asteroid/Tail,Rocket/Shuttle/Countdown,Black hole/Star/Gravity,Astronaut/Pilot/Suit,Galaxy/Solar system/Spiral,Telescope/Binoculars/Distance,Satellite/Space station/Signal,Eclipse/Sunset/Shadow',
'Places':'Canada/Finland/Rink,United States/Canada/Interstate,Mexico/Spain/Fiesta,Brazil/Argentina/Carnival,Argentina/Uruguay/Tango,United Kingdom/Ireland/Tea,France/Italy/Fashion,Italy/Greece/Scooter,Spain/Portugal/Siesta,Greece/Croatia/Islands,Egypt/Morocco/River,India/Pakistan/Cricket,Japan/South Korea/Arcade,China/Japan/Dragon,Australia/New Zealand/Reef,Toronto/Chicago/Streetcar,New York City/Chicago/Broadway,Los Angeles/Miami/Audition,Las Vegas/Atlantic City/Neon,Vancouver/Seattle/Mountains,Paris/Milan/Runway,London/Edinburgh/Underground,Rome/Athens/Ruins,Venice/Amsterdam/Canals,Barcelona/Madrid/Mosaic,Dubai/Abu Dhabi/Luxury,Mumbai/Delhi/Cinema,Tokyo/Osaka/Crossing,Seoul/Tokyo/Choreography,Sydney/Auckland/Harbour,Eiffel Tower/CN Tower/Sparkle,Statue of Liberty/Christ the Redeemer/Welcome,Great Wall of China/Great Pyramid of Giza/Defence,Taj Mahal/Buckingham Palace/Devotion,Pyramids of Giza/Stonehenge/Geometry,Niagara Falls/Victoria Falls/Mist,Mount Everest/Mount Kilimanjaro/Oxygen,Grand Canyon/Rocky Mountains/Layers,Big Ben/London Eye/Chime,Golden Gate Bridge/Brooklyn Bridge/Fog,Colosseum/Parthenon/Arena,Leaning Tower of Pisa/Eiffel Tower/Pose,Burj Khalifa/Empire State Building/Elevator,Sydney Opera House/Louvre Museum/Sails,Times Square/Las Vegas Strip/Countdown',
'Celebrities':'Taylor Swift/Ariana Grande/Bracelet,Ariana Grande/Selena Gomez/Ponytail,Billie Eilish/Olivia Rodrigo/Whisper,Sabrina Carpenter/Ariana Grande/Brew,Olivia Rodrigo/Taylor Swift/Traffic,Chappell Roan/Lady Gaga/Pink,Dua Lipa/Miley Cyrus/Disco,Rihanna/Beyoncé/Beauty,Beyoncé/Rihanna/Hive,Lady Gaga/Katy Perry/Costume,Selena Gomez/Demi Lovato/Rare,Justin Bieber/Shawn Mendes/Canada,Harry Styles/Zayn Malik/Direction,The Weeknd/Bruno Mars/Midnight,Drake/Kendrick Lamar/Courtside,Kendrick Lamar/Drake/Poetry,Travis Scott/Post Malone/Rollercoaster,Bad Bunny/Drake/Wrestling,Bruno Mars/The Weeknd/Silk,Ed Sheeran/Shawn Mendes/Loop,Eminem/Drake/Detroit,SZA/Billie Eilish/Control,Shakira/Jennifer Lopez/Rhythm,Zendaya/Jenna Ortega/Runway,Jenna Ortega/Zendaya/Deadpan,Tom Holland/Andrew Garfield/Acrobatics,Timothée Chalamet/Tom Holland/Desert,Margot Robbie/Emma Stone/Doll,Ryan Gosling/Ryan Reynolds/Piano,Ryan Reynolds/Chris Pratt/Sarcasm,Dwayne Johnson/John Cena/Eyebrow,Leonardo DiCaprio/Brad Pitt/Fortune,Tom Cruise/Brad Pitt/Stunts,Will Smith/Kevin Hart/Prince,Kevin Hart/Chris Rock/Height,Robert Downey Jr./Chris Evans/Armour,Kim Kardashian/Kylie Jenner/Reality,Kylie Jenner/Hailey Bieber/Lips,MrBeast/Kai Cenat/Giveaway,IShowSpeed/Kai Cenat/Volume,Cristiano Ronaldo/Lionel Messi/Celebration,Lionel Messi/Cristiano Ronaldo/Left,LeBron James/Stephen Curry/Crown,Stephen Curry/LeBron James/Range,Serena Williams/Naomi Osaka/Serve,Michael Jordan/Kobe Bryant/Flight,Michael Jackson/Prince/Gravity,Elvis Presley/Frank Sinatra/Vegas,Marilyn Monroe/Audrey Hepburn/Blonde,JFK/Barack Obama/Space',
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
function lobby(){return {players:[],phase:'lobby',round:0,used:[],rev:0,mode:'Blank',topic:'Any'}}
function act(g,p,a){
 const host=p===g.players[0], ids=g.players.map(x=>x.id)
 if(a.action==='reset'&&host){g.phase='lobby';return}
 if(a.action==='game'&&host&&g.phase==='lobby'){g.mafia=!!a.mafia;return}
 if(a.action==='kick'&&host&&g.phase==='lobby'){
  g.players=g.players.filter(x=>x===p||x.id!==a.id);return
 }
 if(g.mafia&&g.phase!=='lobby')return mafiaAction(g,p,a)
 if(a.action==='start'&&host&&g.phase==='lobby'){
  if(a.mafia)return beginMafia(g)
  g.mafia=false
  setSpeech(g,a)
  check(ids.length>=3,'You need at least 3 players.')
  check(['Blank','Hint','Decoy'].includes(a.mode)&&['Any',...topics].includes(a.topic))
  g.mode=a.mode;g.topic=a.topic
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
 let {phase,round,mode,topic,rev}=g
 let v={phase,round,mode,topic,rev,me:p.id,host:g.players[0]===p,players:g.players.map(({id,name})=>({id,name}))}
 v.local=!!g.local
 v.mafia=!!g.mafia
 if(g.mafia&&phase!=='lobby')return mafiaView(g,p,v)
 if(!g.mafia){v.speech=g.speech;v.letter=g.letter;v.selectedSpeech=g.selectedSpeech;v.selectedLetter=g.selectedLetter}
 if(phase==='lobby')return v
 if(topic!=='Any')v.category=g.category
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

const speechRules=['Free choice','Starts with…','Locations only','People only','Objects only','Actions only','Food only','One syllable','Exactly 5 letters','No letter E','Two-word phrase','Surprise me']
function setSpeech(g,a){
 const rule=a.speech||speechRules[0]
 check(speechRules.includes(rule)||topics.some(t=>rule==='Theme · '+t))
 g.selectedSpeech=rule
 g.selectedLetter=typeof a.letter==='string'&&/^[A-Z]$/.test(a.letter)?a.letter:''
 g.speech=rule==='Surprise me'?speechRules[1+draw(speechRules.length-2)]:rule
 const letters='ABCFGLMPRST'
 g.letter=g.speech===speechRules[1]?(g.selectedLetter||letters[draw(letters.length)]):''
}
function beginMafia(g){
 check(g.players.length>=4,'Mafia needs at least 4 players.')
 const pool=g.players.map(x=>x.id)
 g.roles={}
 function deal(role){g.roles[pool.splice(draw(pool.length),1)[0]]=role}
 for(let i=0;i<Math.floor(g.players.length/4);i++)deal('Mafia')
 deal('Doctor');deal('Detective')
 for(const id of pool)g.roles[id]='Villager'
 Object.assign(g,{mafia:true,round:g.round+1,night:0,dead:[],log:[],lastSave:null})
 beginNight(g)
}
const living=g=>g.players.filter(x=>!g.dead.includes(x.id))
const gang=g=>living(g).filter(x=>g.roles[x.id]==='Mafia')
function beginNight(g){
 g.night++;g.phase='night';g.moves={};g.done=[];g.votes={}
 g.lead=gang(g)[(g.night-1)%gang(g).length].id
}
function resolveMafia(g,night){
 let out,story
 const alive=living(g)
 if(night){
  const doc=alive.find(x=>g.roles[x.id]==='Doctor')
  g.lastSave=doc?g.moves[doc.id]:null
  const victim=g.moves[g.lead]
  out=alive.find(x=>x.id===victim&&victim!==g.lastSave)
  story=out?out.name+' vanished overnight.':'The doctor saved a life.'
 }else{
  const tally=alive.map(p=>Object.values(g.votes).filter(id=>id===p.id).length)
  const top=alive.filter((p,i)=>tally[i]===Math.max(...tally))
  if(top.length===1)out=top[0]
  story=out?out.name+' was voted out.':'Tie. Nobody was voted out.'
 }
 if(out)g.dead.push(out.id)
 g.log.push((night?'Night ':'Day ')+g.night+' · '+story)
 const n=gang(g).length
 if(!n||2*n>=living(g).length){
  g.phase='result';g.winner=n?'Mafia wins':'Town wins'
 }else if(night){
  g.phase='day';g.first=living(g)[draw(living(g).length)].id
 }else g.phase='dusk'
}
function targets(g,p){
 return living(g).filter(x=>{
  if(g.phase==='ballot')return x.id!==p.id
  if(p.id===g.lead)return g.roles[x.id]!=='Mafia'
  if(g.roles[p.id]==='Doctor')return x.id!==g.lastSave
  return x.id!==p.id
 })
}
function mafiaAction(g,p,a){
 check(a.round===g.round&&a.night===g.night)
 if(a.action==='advance'&&p===g.players[0]){
  if(g.phase==='day')g.phase='ballot'
  else if(g.phase==='dusk')beginNight(g)
  else check(false)
  return
 }
 const alive=living(g)
 if(g.local)p=alive.find(x=>g.phase==='night'?!g.done.includes(x.id):!g.votes[x.id])
 check(alive.includes(p))
 if(g.phase==='night'&&!g.done.includes(p.id)){
  if(a.action==='move'&&!g.moves[p.id]){
   check(targets(g,p).some(x=>x.id===a.id))
   g.moves[p.id]=a.id
  }else{
   check(a.action==='seal'&&g.moves[p.id])
   g.done.push(p.id)
   if(g.done.length===alive.length)resolveMafia(g,true)
  }
 }else{
  check(g.phase==='ballot'&&a.action==='ballot'&&!g.votes[p.id]&&targets(g,p).some(x=>x.id===a.id))
  g.votes[p.id]=a.id
  if(Object.keys(g.votes).length===alive.length)resolveMafia(g,false)
 }
}
function mafiaView(g,p,v){
 Object.assign(v,{night:g.night,dead:g.dead,log:g.log})
 if(g.phase==='result')return {...v,winner:g.winner,roles:g.roles}
 if(g.phase==='day')return {...v,first:g.first}
 if(g.phase==='dusk')return v
 const night=g.phase==='night'
 v.finished=night?g.done:Object.keys(g.votes)
 if(g.local)p=living(g).find(x=>!v.finished.includes(x.id))
 if(g.dead.includes(p.id)||v.finished.includes(p.id))return v
 v.actor=p.id
 v.targets=targets(g,p).map(x=>x.id)
 if(!night)return v
 v.role=g.roles[p.id]
 if(v.role==='Mafia'){
  v.allies=gang(g).map(x=>x.id)
  v.lead=g.lead
 }
 const target=g.moves[p.id]
 if(target){
  v.receipt='Choice locked. Keep your role secret.'
  if(v.role==='Detective')v.receipt=g.players.find(x=>x.id===target).name+' is '+(g.roles[target]==='Mafia'?'Mafia.':'with the town.')
 }
 return v
}
