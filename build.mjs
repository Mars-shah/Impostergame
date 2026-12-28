import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
const engine=read('engine.js')
const html=read('index.html').replace('TOPICS',JSON.stringify(Array.from(engine.matchAll(/^'([^']+)':/gm),m=>m[1])))
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',engine+'\nconst html='+JSON.stringify(html)+'\n'+read('api.js'))
if(fs.existsSync('.openai'))fs.cpSync('.openai','dist/.openai',{recursive:true})
