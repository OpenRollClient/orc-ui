import assert from 'node:assert/strict'

export async function verifyMedia(browser,url){
 const page=await browser.newPage()
 page.setDefaultTimeout(15000)
 const art='https://static.openrollclient.com/creatures/ghoul/portrait.png'
 const thumb=art.replace('portrait.png','portrait-thumb.png')
 const seen=[]
 const stage=page.locator('.stage')
 const preview=stage.locator('img[aria-hidden=true]')
 const full=stage.locator('img[alt="OpenRollClient"]')
 let resume
 const gate=new Promise(resolve=>{resume=resolve})
 await page.route(art+'*',async route=>{
   const src=route.request().url()
   seen.push(src)
   if(src===art){
     await gate
     await route.continue()
   }else await route.abort()
 })
 page.on('request',req=>{if(req.url()===thumb)seen.push(thumb)})
 try{
   const target=new URL(url)
   target.hash='BlurUpImage'
   await page.goto(target.href,{waitUntil:'domcontentloaded'})
   await preview.waitFor()
   await preview.evaluate(img=>img.decode())
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.stage img[aria-hidden=true]')).opacity==='1')
   assert.deepEqual(seen,[thumb,art])
   assert.equal(await full.count(),0)
   assert.ok((await preview.boundingBox()).height>200)
   resume()
   await full.waitFor()
   await full.evaluate(img=>img.decode())
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.stage img[alt="OpenRollClient"]')).opacity==='1')
   const obscured=page.getByRole('checkbox',{name:'obscured',exact:true})
   await obscured.check()
   await stage.locator('[data-kind=secret]').waitFor()
   assert.equal(await stage.locator('img').count(),0)
   const src=page.getByLabel('src',{exact:true})
   await src.fill(art+'?missing')
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
   assert.deepEqual(seen,[thumb,art])
   const failed=page.waitForEvent('requestfailed',req=>req.url()===art+'?missing'&&req.resourceType()==='image')
   await obscured.uncheck()
   await failed
   await full.waitFor({state:'detached'})
   await preview.waitFor()
   await preview.evaluate(img=>img.decode())
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.stage img[aria-hidden=true]')).opacity==='1')
   assert.equal(seen.filter(src=>src===art+'?missing').length,2)
   assert.equal(await stage.locator('[data-kind=secret]').count(),0)
   await page.locator('.library nav').getByRole('button',{name:'MediaBackground',exact:true}).first().click()
   const image=stage.locator('ui-media[data-image="1"] img')
   await image.waitFor()
   assert.equal(await image.getAttribute('loading'),'lazy')
   await page.getByRole('checkbox',{name:'eager',exact:true}).check()
   assert.equal(await image.getAttribute('fetchpriority'),'high')
   await obscured.check()
   await stage.locator('ui-media-empty[data-kind=secret]').waitFor()
   assert.equal(await stage.locator('img,video').count(),0)
 }finally{resume();await page.close()}
}
