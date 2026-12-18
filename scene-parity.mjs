import {compile} from 'tailwindcss'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {scenes,stardust} from './gallery/backgrounds.js'

export async function captureScenes(browser,url,root,base,css){
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 let timer
 const frames=new Map()
 try{
   const time=new Date('2026-01-01T00:00:00Z')
   await page.clock.install({time})
   await page.clock.pauseAt(new Date(+time+10000))
   await page.goto(url+'?scenes',{waitUntil:'domcontentloaded'})
   assert.deepEqual(errors,[])
   if(base){
     const source=readFileSync(join(root,'lib/orc/components/ui/BackgroundSlideshow.svelte'),'utf8')
     const token=source.match(/bg-\[url\(.*?\)\]/)[0]
     const generator=await compile('@tailwind utilities;')
     await page.addStyleTag({content:generator.build([token])})
   }
   await page.addStyleTag({content:css})
   const deadline=new Promise((_,reject)=>{
     timer=setTimeout(()=>reject(Error('Scene decoding exceeded 30 seconds')),30000)
   })
   await Promise.race([deadline,page.evaluate(async({scenes,stardust})=>{
     const videos=[...document.querySelectorAll('video')]
     if(videos.length!==4)throw Error('Expected four videos, found '+videos.length)
     const texture=videos[0].parentElement.parentElement.lastElementChild
     if(!getComputedStyle(texture).backgroundImage.includes(stardust))throw Error('Missing overlay')
     const image=new Image()
     image.src=stardust
     await Promise.all([image.decode(),...videos.map(async(v,i)=>{
       v.pause()
       if(v.querySelector('source').src!==scenes[i])throw Error('Unexpected scene')
       v.preload='auto'
       if(v.readyState<1)await new Promise((ok,fail)=>{v.onloadedmetadata=ok;v.onerror=()=>fail(Error('Video unavailable'))})
       await new Promise((ok,fail)=>{v.onseeked=ok;v.onerror=()=>fail(Error('Seek failed'));v.currentTime=1})
       if(!v.videoWidth||v.currentTime!==1)throw Error('Missing video frame')
     })])
   },{scenes,stardust})])
   clearTimeout(timer)
   for(let i=0;i<scenes.length;i++){
     if(i)await page.clock.fastForward(8000)
     assert.deepEqual(await page.locator('video').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n.parentElement).opacity)),scenes.map((_,j)=>i===j?'1':'0'))
     for(const width of [360,880])for(const palette of ['orc-dark','crimson','lagoon']){
       await page.setViewportSize({width,height:432})
       await page.evaluate(value=>document.documentElement.dataset.uiPalette=value,palette)
       frames.set([width,palette,i].join(),PNG.sync.read(await page.screenshot()))
     }
   }
   assert.deepEqual(errors,[])
   for(let i=0;i<scenes.length;i++)for(let j=0;j<i;j++){
     const frame=n=>frames.get([360,'orc-dark',n].join()).data
     assert.ok(!frame(i).equals(frame(j)),'Duplicate scene frames')
   }
   return frames
 }finally{clearTimeout(timer);await page.close()}
}
