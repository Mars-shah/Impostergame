import './build.mjs'
import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
const db=new DatabaseSync(process.env.DB_PATH||'rooms.sqlite')
const DB={prepare(sql){const s=db.prepare(sql);return {args:[],bind(...args){this.args=args;return this},first(){return s.get(...this.args)},run(){return {meta:s.run(...this.args)}}}}}
const app=(await import('./dist/server/index.js')).default
http.createServer(async(req,res)=>{
 try{
 let body=''
 for await(const chunk of req){body+=chunk;if(body.length>8192)throw Error()}
 const r=await app.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,body:body||undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text())
 }catch{res.writeHead(400);res.end()}
}).listen(process.env.PORT||3000,'0.0.0.0')
