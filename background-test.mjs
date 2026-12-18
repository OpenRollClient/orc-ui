import assert from 'node:assert/strict'
import {scenes,stardust} from './gallery/backgrounds.js'

export async function verifyBackground(page,stage,pick){
  await pick('BackgroundSlideshow')
  const videos=stage.locator('video')
  assert.deepEqual(await videos.evaluateAll(nodes=>nodes.map(v=>v.querySelector('source').src)),scenes)
  const first=videos.first()
  const supported=await first.evaluate(v=>!!v.canPlayType('video/mp4; codecs="avc1.42E01E"'))
  if(supported)await page.waitForFunction(()=>document.querySelector('.stage video')?.currentTime>0,null,{timeout:15000})
  const state=()=>videos.evaluateAll(nodes=>nodes.map(v=>{
    const style=getComputedStyle(v.parentElement)
    return [style.opacity,style.transitionDuration,v.muted&&v.loop&&v.autoplay&&v.playsInline,getComputedStyle(v).objectFit]
  }))
  assert.deepEqual(await state(),scenes.map((_,i)=>[i?'0':'1','2s',true,'cover']))
  assert.ok(await first.evaluate((v,url)=>getComputedStyle(v.parentElement.parentElement.lastElementChild).backgroundImage.includes(url),stardust))
  await page.waitForFunction(()=>[...document.querySelectorAll('.stage video')].every((video,i)=>getComputedStyle(video.parentElement).opacity===(i===1?'1':'0')),null,{timeout:12000})
  assert.deepEqual((await state()).map(s=>s[0]),['0','1','0','0'])
  if(supported)assert.ok(await videos.nth(1).evaluate(v=>v.videoWidth>0&&!v.paused))
}
