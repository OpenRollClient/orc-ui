import {exerciseTree,exerciseTalentTree} from './tree-test.mjs'
let originalTree
import {verifyRadial} from './radial-parity.mjs'
import {PNG} from 'pngjs'
import assert from 'node:assert/strict'

// The isolated game host routes the real pointer driver through core's channel,
// gesture machine, resolution defaults and secondary action predicate.
export const gameInputHost = `
import {InputChannel} from '@openrollclient/core/input/service/channel'
import {observeInputDrag} from '@openrollclient/core/input/service/drag-observer'
import {inputIsPrimaryAction,inputIsInstant,inputDeviceOfPointerType} from '@openrollclient/core/input/resolve'
import {EInputAxis,INPUT_RESOLUTION_DEFAULTS} from '@openrollclient/core/input/types'
import {inputIsSecondaryAction} from '@openrollclient/core/input/resolve'
const axes=new Set(),listeners=new Set(), channels=new Map()
if(location.search==='?deck')globalThis.orc={localization:{translate:(words,params,locale)=>words[locale]},assets:{local:()=>false},time:{now:()=>performance.now()},input:{
  driver:{verticalScrollAxis:()=>EInputAxis.ScrollY},
  can:{drive:axis=>Number(axis===EInputAxis.ScrollY)},
  observeDrag(observer){return observeInputDrag(this.onIntent,observer)},
  isPrimaryAction:inputIsPrimaryAction,isInstant:inputIsInstant,pointerDevice:inputDeviceOfPointerType,
  onAxis:{subscribe(fn){axes.add(fn);return ()=>axes.delete(fn)}},
  axis(event){for(const notify of axes)notify(event)},
  openChannel(id){
    if(channels.has(id))throw Error('Duplicate input channel')
    const channel=new InputChannel(id,()=>INPUT_RESOLUTION_DEFAULTS,
      event=>{for(const notify of listeners)notify(event)},
      closed=>channels.delete(closed))
    channels.set(id,channel)
    return channel
  },
  pointerActivity(device,atMs){this.lastPointer={device,atMs}},
  onIntent:{subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)}},
  isSecondaryAction:inputIsSecondaryAction
}}
`

export function deckCases(entry){
 return ['Held','Granted','Available','Locked'].flatMap((stateLabel,state)=>
   [0,1].map(selected=>({
     ...entry,
     props:{...entry.props,state,stateLabel,selected,isNew:selected,canAdd:Number(state===2)},
     extra:'onSelect={()=>window.actions.push("select")} onSecondary={()=>window.actions.push("inspect")} onAdd={()=>window.actions.push("add")}'
   })))
}

async function verifyDeck(page){
 await page.evaluate(()=>{window.actions=[]})
 const tiles=page.locator('ui-deck-tile')
 assert.equal(await tiles.count(),8)
 for(let i=0;i<8;i++){
   const tile=tiles.nth(i)
   const button=tile.locator(':scope > button')
   assert.equal(await button.getAttribute('aria-pressed'),String(i%2===1))
   const label=await button.getAttribute('aria-label')
   assert.equal(label.includes('Needs Fighter level 3'),i>=6)
   assert.equal(label.includes('New'),i%2===1)
   const add=tile.getByRole('button',{name:'Add to deck'})
   const available=i===4||i===5
   assert.equal(await add.count(),Number(available))
   await button.press('Enter')
   await button.click({button:'right'})
   if(available)await add.press('Space')
   assert.deepEqual(await page.evaluate(()=>window.actions.splice(0)),available?['select','inspect','add']:['select','inspect'])
 }
 await page.mouse.move(0,0)
 await page.evaluate(()=>document.activeElement.blur())
}

export async function captureDeck(browser,url,css,height){
 const page=await browser.newPage()
 const errors=[],frames=new Map()
 page.on('pageerror',e=>errors.push(e.message))
 try{
   await page.goto(url+'?deck')
   await page.addStyleTag({content:css})
   assert.deepEqual(errors,[])
   await verifyDeck(page)
   await page.locator('.card-talent-tree ui-media[data-image="1"]').waitFor({state:'attached',timeout:15000})
   for(const width of [360,880])for(const palette of ['orc-dark','crimson','lagoon']){
     await page.setViewportSize({width,height})
     await page.evaluate(async value=>{
       document.documentElement.dataset.uiPalette=value
       window.scrollTo(0,0)
       document.body.getBoundingClientRect()
       await document.fonts.ready
     },palette)
     await page.waitForFunction(()=>[...document.querySelectorAll('ui-icon[data-atlas]')].every(n=>n.dataset.atlasReady==='1'),null,{timeout:8000})
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))))
     frames.set([width,palette].join(),PNG.sync.read(await page.screenshot({animations:'disabled'})))
   }
   assert.deepEqual(errors,[])
   await verifyRadial(page)
   const camera=await exerciseTree(page,page.locator('body'))
   await exerciseTalentTree(page.locator('body'))
   if(originalTree)assert.deepEqual(camera,originalTree)
   else originalTree=camera
   assert.deepEqual(errors,[])
   return frames
 }finally{await page.close()}
}
