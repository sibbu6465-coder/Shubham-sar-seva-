import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {centre} from '../src/config.js'

test('The website and structured data use the same bilingual centre name and operator',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 assert.equal(data.name,centre.name[0])
 assert.ok(data.alternateName.includes(centre.name[1]))
 assert.equal(data.parentOrganization.name,centre.operator[0])
})

test('All 14 campus photos have unique names and Hindi and English captions',()=>{
 assert.equal(centre.gallery.length,14)
 for(let k=0;k<3;k++)assert.equal(new Set(centre.gallery.map(row=>row[k])).size,centre.gallery.length)
 for(const [id,en,hi] of centre.gallery){
   assert.match(id,/^[a-z-]+$/)
   assert.match(en,/[a-z]/i)
   assert.match(hi,/\p{Script=Devanagari}/u)
 }
})

test('Campus images are WebP files without EXIF or XMP metadata',()=>{
 for(const [id] of centre.gallery){
   const img=readFileSync(new URL('../public/images/'+id+'.webp',import.meta.url))
   assert.equal(img.toString('ascii',0,4),'RIFF')
   assert.equal(img.toString('ascii',8,12),'WEBP')
   assert.equal(img.readUInt32LE(4)+8,img.length)
   for(let pos=12;pos<img.length;){
     assert.ok(!['EXIF','XMP '].includes(img.toString('ascii',pos,pos+4)),id)
     const size=img.readUInt32LE(pos+4)
     pos+=8+size+(size%2)
     assert.ok(pos<=img.length)
   }
 }
})
