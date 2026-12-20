import { DatabaseSync } from 'node:sqlite'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { courseFor } from '../src/model.js'

export function openStudy(path=resolve(process.env.ADTC_DATA_DIR||'data','study.sqlite')){
 const db=new DatabaseSync(path)
 db.exec('CREATE TABLE IF NOT EXISTS lists (key TEXT PRIMARY KEY, courses TEXT NOT NULL)')
 const find=db.prepare('SELECT courses FROM lists WHERE key=?')
 const create=db.prepare('INSERT OR IGNORE INTO lists VALUES (?,?)')
 const update=db.prepare('UPDATE lists SET courses=? WHERE key=?')
 async function handler(req,res){
  const reply=(status,ids)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({ids}))}
  if(req.method!=='POST')return reply(405)
  if(req.headers['sec-fetch-site']==='cross-site')return reply(403)
  if(req.headers['content-type']?.split(';')[0]!=='application/json')return reply(415)
  try{
   let data=''
   for await(const chunk of req){data+=chunk;if(data.length>1200)return reply(413)}
   const {action,code,ids}=JSON.parse(data)
   if(typeof code!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(code))return reply(400)
   if(!['create','save','login'].includes(action)||!Array.isArray(ids)||ids.length>7||ids.some(id=>!courseFor(id)))return reply(400)
   const key=createHash('sha256').update(code).digest('hex')
   if(action==='create'&&!create.run(key,JSON.stringify(ids)).changes)return reply(409)
   if(action==='save')update.run(JSON.stringify(ids),key)
   const row=find.get(key)
   if(!row)return reply(404)
   reply(200,JSON.parse(row.courses))
  }catch{reply(400)}
 }
 return {handler,close:()=>db.close()}
}
