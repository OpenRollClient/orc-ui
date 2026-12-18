import {chromium} from 'playwright'
import {createServer} from 'vite'
import assert from 'node:assert/strict'
import {measureCard} from './card-motion-test.mjs'

const server=await createServer({configFile:false,optimizeDeps:{entries:['lib/card3d.ts']},logLevel:'error',server:{host:'127.0.0.1',port:0,open:false}})
await server.listen()
let browser
try{
 browser=await chromium.launch(process.platform==='win32'?{channel:'chrome'}:{})
 const page=await browser.newPage({viewport:{width:960,height:720}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=server.resolvedUrls.local[0]
 await page.route(url,route=>route.fulfill({contentType:'text/html',body:'<button id="card" style="position:absolute;left:330px;top:120px;width:300px;height:450px">Inspect</button>'}))
 await page.goto(url)
 await page.evaluate(async()=>{
   const {card3d}=await import('/lib/card3d.ts')
   const card=document.getElementById('card')
   const action=card3d(card)
   window.destroyCard=()=>action.destroy()
 })
 const card=page.locator('#card')
 await card.dispatchEvent('pointerenter',{pointerType:'touch'})
 await page.waitForTimeout(100)
 assert.equal(await card.evaluate(node=>node.style.transform),'')
 const profile=process.env.CARD_PROFILE ? await (await import('./card-perf.mjs')).profileCard(page) : undefined
 const report=await measureCard(page,process.env.CARD_EVIDENCE_DIR)
 assert.deepEqual(errors,[])
 console.log(JSON.stringify({...report,profile}))
}finally{
 await browser?.close()
 await server.close()
}
