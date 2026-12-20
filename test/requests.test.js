import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Readable} from 'node:stream'
import {DatabaseSync} from 'node:sqlite'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {courses,quiz,validate,phoneDigits,money} from '../src/model.js'
import {openInbox} from '../server/requests.js'

const valid={id:'sample-record-100',name:'परीक्षण नाम',phone:'+91 00000 00000',kind:'admission',course:'truck',batch:0,language:'hi'}
test('All fees and class counts match the catalogue',()=>{
 assert.deepEqual(courses.map(c=>[c.id,c.fee,c.practical,c.theory]),[
 ['car',6000,21,8],['truck',10000,22,16],['rickshaw',6000,2,8],['engine',1000,8,4],
 ['safety',5000,3,3],['fire',5000,2,2],['suv',1000,6,4]])
 assert.equal(money(10000),'₹10,000')
 for(const c of courses)assert.ok(c.name[1].length>0)
})
test('Both languages include quiz answers and feedback',()=>{
 for(const q of quiz)for(const i of [0,1])assert.ok(q.q[i]&&q.options[q.correct][i]&&q.reason[i])
})
test('Personal details accept Hindi and optional India country code',()=>{
 assert.deepEqual(validate(valid),{})
 assert.equal(phoneDigits('+91 00000-00000'),'0000000000')
 for(const [key,value] of [['phone','123'],['name',' '],['name','12'],['course','invalid'],['batch',null],['batch',4],['batch',-1],['batch','2']])
  assert.ok(validate({...valid,[key]:value})[key][1])
})
test('General enquiries require a question and no batch',()=>{
 const enquiry={...valid,kind:'enquiry',course:'',batch:null,message:'How many classes?'}
 assert.deepEqual(validate(enquiry),{})
 assert.ok(validate({...enquiry,message:'  '}).message)
})
async function request(handler,value,method='POST',headers={}){
 const req=Readable.from([Buffer.from(typeof value==='string'?value:JSON.stringify(value))])
 Object.assign(req,{method,headers:{'content-type':'application/json',...headers}})
 let status,body
 await handler(req,{writeHead:n=>{status=n},end:text=>{body=JSON.parse(text)}})
 return [status,body.accepted]
}
test('Admission and enquiry are stored once across retries and restarts',async()=>{
 const folder=mkdtempSync(join(tmpdir(),'adtc-'))
 try{
  const path=join(folder,'db.sqlite')
  const inbox=openInbox(path)
  for(const value of [valid,valid,{...valid,id:'sample-record-101',kind:'enquiry',message:'Course enquiry'}])
    assert.deepEqual(await request(inbox.handler,value),[201,true])
  inbox.close()
  const db=new DatabaseSync(path,{readOnly:true})
  assert.equal(db.prepare('select count(*) as n from requests').get().n,2)
  const row=db.prepare('select * from requests where id=?').get(valid.id)
  assert.equal(row.name,valid.name);assert.equal(row.preference,0)
  assert.equal(row.phone,'0000000000');assert.equal(row.message,null)
  db.close()
 }finally{rmSync(folder,{recursive:true,force:true})}
})
test('Inbox does not expose submissions and rejects invalid input',async()=>{
 const inbox=openInbox(':memory:')
 const send=(...args)=>request(inbox.handler,...args)
 assert.deepEqual(await send({},'GET'),[405,false])
 assert.deepEqual(await send('bad json'),[400,false])
 assert.deepEqual(await send({...valid,course:'xyz'}),[422,false])
 assert.deepEqual(await send('a'.repeat(13000)),[413,false])
 assert.deepEqual(await send(valid,'POST',{'content-type':'text/plain'}),[415,false])
 assert.deepEqual(await send(valid,'POST',{'sec-fetch-site':'cross-site'}),[403,false])
 inbox.close()
})
