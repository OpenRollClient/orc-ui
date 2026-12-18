import assert from 'node:assert/strict'
import {PNG} from 'pngjs'

export async function capturePopovers(browser,url,css,count){
 const page=await browser.newPage()
 const errors=[],frames=new Map()
 page.on('pageerror',error=>errors.push(error.message))
 try{
   for(let i=0;i<count;i++){
     const section=page.locator('section[data-case]').nth(i)
     const trigger=section.locator('[popovertarget]')
     for(const width of [360,880]){
       await page.setViewportSize({width,height:432})
       await page.goto(url+'?actions')
       await page.addStyleTag({content:css})
       // Exercise the same skin switch for the first capture as for later ones.
       await page.evaluate(async()=>{
         document.documentElement.dataset.uiPalette='lagoon'
         document.body.getBoundingClientRect()
         await document.fonts.ready
         await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
       })
       await section.evaluate(node=>node.scrollIntoView({block:'start'}))
       await trigger.press('Enter')
       const pop=section.locator(':popover-open')
       await pop.waitFor()
       await page.mouse.move(1,1)
       await page.waitForFunction(()=>{
         const icons=[...document.querySelectorAll(':popover-open ui-icon[data-atlas]')]
         return icons.length>0&&icons.every(el=>el.dataset.atlasReady==='1')
       },null,{timeout:12000})
       for(const palette of ['orc-dark','crimson','lagoon']){
         await page.evaluate(async value=>{
           document.documentElement.dataset.uiPalette=value
           document.body.getBoundingClientRect()
           await document.fonts.ready
           await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
         },palette)
         // Require three identical paints before comparing independent builds.
         let previous, stable=0
         for(let attempt=0;attempt<12&&stable<2;attempt++){
           const current=PNG.sync.read(await page.screenshot({animations:'disabled'}))
           stable=previous?.data.equals(current.data)?stable+1:0
           previous=current
         }
         assert.equal(stable,2,`Popover failed to settle at ${width} in ${palette}`)
         frames.set([width,palette,i].join(),previous)
       }
       const button=name=>pop.getByRole('button',{name,exact:true})
       if(i===0)assert.ok(await button('Move').isDisabled())
       await page.evaluate(()=>window.lastCardAction='')
       await button(i===0?'Pin':'Cancel').press('Enter')
       await pop.waitFor({state:'detached'})
       assert.equal(await page.evaluate(()=>window.lastCardAction),i===0?'pin':'')
       assert.ok(await trigger.evaluate(el=>document.activeElement===el))
     }
   }
   assert.deepEqual(errors,[])
   return frames
 }finally{await page.close()}
}
