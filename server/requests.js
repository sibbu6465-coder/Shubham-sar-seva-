import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {validate, phoneDigits} from '../src/model.js'

export function openInbox(path=resolve(process.env.ADTC_DATA_DIR||'data','requests.sqlite')){
 if(path!==':memory:')mkdirSync(dirname(path),{recursive:true,mode:0o700})
 const db=new DatabaseSync(path)
 db.exec(`CREATE TABLE IF NOT EXISTS requests (
   id TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
   kind TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, course TEXT,
   preference INTEGER, message TEXT, language TEXT NOT NULL
 )`)
 const insert=db.prepare('INSERT INTO requests (id,kind,name,phone,course,preference,message,language) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING')
 function record(data){
   if(!data||typeof data!=='object'||typeof data.id!=='string'||!/^[a-zA-Z0-9-]{12,64}$/.test(data.id))return false
   if(Object.keys(validate(data)).length)return false
   insert.run(data.id,data.kind,data.name.trim(),phoneDigits(data.phone),data.course||null,
     data.kind==='admission'?data.batch:null,data.kind==='enquiry'?data.message.trim():null,data.language==='hi'?'hi':'en')
   return true
 }
 async function handler(req,res){
   const reply=(status,accepted=false)=>{
     res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'})
     res.end(JSON.stringify({accepted}))
   }
   if(req.method!=='POST')return reply(405)
   if(req.headers['sec-fetch-site']==='cross-site')return reply(403)
   if(req.headers['content-type']?.split(';')[0]!=='application/json')return reply(415)
   let length=0,parts=[]
   try{
    for await(const part of req){
      length+=part.length
      if(length>12288)return reply(413)
      parts.push(part)
    }
    const data=JSON.parse(Buffer.concat(parts).toString('utf8'))
    return record(data)?reply(201,true):reply(422)
   }catch(error){return reply(error instanceof SyntaxError?400:500)}
 }
 return {handler,close:()=>db.close()}
}
