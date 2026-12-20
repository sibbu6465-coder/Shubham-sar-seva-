import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {Readable} from 'node:stream'
import {readFileSync} from 'node:fs'
import {openStudy} from '../server/study.js'
import {centre} from '../src/config.js'

test('Business contacts and owner-provided map match the structured data',()=>{
 const doc=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const data=JSON.parse(doc.split('type="application/ld+json">')[1].split('</script>')[0])
 assert.deepEqual(centre.numbers,['+918931014594','+919839367071','+918299473497'])
 assert.deepEqual(data.telephone,centre.numbers)
 assert.equal(centre.phone,centre.numbers[0])
 assert.equal(centre.whatsapp,centre.numbers[0])
 assert.equal(data.email,centre.email)
 assert.equal(data.email,'shubhamsarvaseva@gmail.com')
 assert.equal(data.address.postalCode,'232120')
 assert.equal(centre.mapQuery,'25.264868,83.173302')
 assert.equal(data.hasMap,'https://maps.google.com/?q='+centre.mapQuery)
 assert.equal([data.geo.latitude,data.geo.longitude].join(','),centre.mapQuery)
 assert.deepEqual(centre.leadership.map(p=>[p.name[0],p.role[0]]),[
  ['Mr. Arvind Kumar Singh','Director'],['Mr. Pradeep Kumar Singh','Centre Manager']
 ])
 for(const person of centre.leadership){
  const content=readFileSync(new URL('../public/images/'+person.portrait+'.webp',import.meta.url))
  assert.equal(content.toString('ascii',8,12),'WEBP')
  assert.ok(!content.includes('EXIF')&&!content.includes('XMP '))
  assert.match(person.name[1],/\p{Script=Devanagari}/u)
  assert.match(person.role[1],/\p{Script=Devanagari}/u)
 }
})

test('Saved courses can be restored by code and reject unknown courses and codes',async t=>{
 const service=openStudy(':memory:')
 t.after(service.close)
 const key=randomUUID()
 async function request(action,ids=[],code=key){
  const req=Readable.from([JSON.stringify({action,code,ids})])
  req.method='POST'
  req.headers={'content-type':'application/json'}
  let status,body
  await service.handler(req,{writeHead(s){status=s},end(b){body=JSON.parse(b)}})
  return [status,body.ids]
 }
 assert.equal((await request('login'))[0],404)
 assert.deepEqual(await request('create',['car']),[200,['car']])
 assert.equal((await request('create'))[0],409)
 assert.deepEqual(await request('save',['truck','suv']),[200,['truck','suv']])
 assert.equal((await request('save',['other']))[0],400)
 assert.equal((await request('login',[],randomUUID()))[0],404)
 assert.deepEqual(await request('login'),[200,['truck','suv']])
})
