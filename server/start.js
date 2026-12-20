import {openStudy} from './study.js'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
import {openInbox} from './requests.js'

const root=resolve('dist')
const inbox=openInbox()
const study=openStudy()
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'}
const server=createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
 try{
  const url=new URL(req.url,'http://localhost')
  if(url.pathname==='/api/study')return await study.handler(req,res)
  if(url.pathname==='/api/requests')return await inbox.handler(req,res)
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const path=resolve(root,url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1)))
  if(!path.startsWith(root+sep)||!mime[extname(path)])throw new Error('Missing file')
  const bytes=await readFile(path)
  res.writeHead(200,{'Content-Type':mime[extname(path)],'Content-Length':bytes.length})
  res.end(req.method==='GET'?bytes:undefined)
 }catch{res.writeHead(404);res.end('Not found')}
})
server.on('close',()=>{inbox.close();study.close()})
server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>{
 console.log('ADTC Barhuli at http://'+server.address().address+':'+server.address().port)
})
