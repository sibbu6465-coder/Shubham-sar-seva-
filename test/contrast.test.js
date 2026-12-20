import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8')
function palette(selector){
 const body=css.slice(css.indexOf(selector)+selector.length).split('}')[0]
 return Object.fromEntries([...body.matchAll(/--([a-z]+):#([0-9a-f]{6})/g)].map(m=>[m[1],m[2]]))
}
function luminance(hex){
 const [r,g,b]=hex.match(/../g).map(pair=>{
   const c=parseInt(pair,16)/255
   return c<=.04045?c/12.92:((c+.055)/1.055)**2.4
 })
 return .2126*r+.7152*g+.0722*b
}
function check(text,background,label){
 const values=[luminance(text),luminance(background)]
 const ratio=(Math.max(...values)+.05)/(Math.min(...values)+.05)
 assert.ok(ratio>=4.5,label+' contrast is '+ratio)
 return ratio
}
for(const selector of [':root {',':root.dark{',':root:not(.light){']){
 test('Headings, body copy and benefits are readable in '+selector,t=>{
  const vars=palette(selector)
  const ratios=['primary','ink','muted','accent'].map(key=>check(vars[key],vars.paper,key))
  t.diagnostic('Minimum text contrast '+Math.min(...ratios).toFixed(2)+' to 1')
  check(vars.accent,vars.soft,'Benefit icons and WhatsApp buttons')
  for(const key of ['ink','muted','accent'])check(vars[key],vars.surface,'Leadership '+key)
 })
}
test('About, gallery and footer paint foreground and background together',()=>{
 assert.match(css,/body,#root,main,#about,#facilities,footer,\.about-grid\{\s*background-color:var\(--paper\);\s*color:var\(--ink\);/)
 assert.deepEqual(palette(':root.dark{'),palette(':root:not(.light){'))
})
