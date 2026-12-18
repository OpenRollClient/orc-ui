import assert from 'node:assert/strict'

const controls={
 UIDial:'onchange={v=>window.actions.push([v])}',
 UIPolarInput:'onselect={()=>{}} onposition={(i,a,e)=>window.actions.push([i,a,e])}',
 UITintWheel:'onchange={(h,s)=>window.actions.push([h,s])}',
 UIColorRail:'onselect={()=>{}} onchange={(i,v)=>window.actions.push([i,v])}'
}

export function radialCases(catalog){
 return Object.entries(controls).map(([name,extra])=>({
   ...catalog.find(c=>c.name===name),extra
 }))
}

let original
export async function verifyRadial(page){
 const results={}
 const read=async key=>{
   const events=await page.evaluate(()=>window.actions.splice(0))
   assert.ok(events.length,key+' produced no changes')
   assert.ok(events.flat().every(Number.isFinite))
   results[key]=events.at(-1)
 }
 for(const control of ['.dial input','.compass-face button','.color-rail button']){
   await page.locator(control).press('ArrowRight')
   await read(control+' key')
 }
 assert.deepEqual(results['.dial input key'],[45])
 assert.deepEqual(results['.color-rail button key'],[0,0.775])
 for(const control of ['.dial-face','.polar-disc','.compass-face','.color-rail-track']){
   const rect=await page.locator(control).boundingBox()
   const x=Math.round(rect.x+rect.width/2),y=Math.round(rect.y+rect.height/2)
   await page.mouse.move(x,y)
   await page.mouse.down()
   await page.mouse.move(x+32,y+6,{steps:4})
   await page.mouse.up()
   await read(control+' drag')
 }
 if(original)assert.deepEqual(results,original)
 else original=results
}
