import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {labs} from './gallery/labs/routes.js'
import {mkdirSync} from 'node:fs'
const root=process.env.GALLERY_URL
const server=root?null:await preview({root:'gallery',preview:{host:'127.0.0.1'}})
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'chrome'}:{}),args:['--enable-unsafe-swiftshader']})
const errors=[],failed=new Set()
try{
const p=await browser.newPage({viewport:{width:1440,height:960}})
p.setDefaultTimeout(8000)
let id='Button'
p.on('pageerror',e=>{errors.push(id+' '+e.message);console.log('error',errors.at(-1))})
p.on('response',r=>{if(r.status()>=400)failed.add(r.url())})
p.on('requestfailed',r=>{if(!['net::ERR_ABORTED','net::ERR_FAILED'].includes(r.failure()?.errorText))failed.add(r.url()+' '+r.failure()?.errorText)})
const snap=async name=>{if(!process.env.EVIDENCE_DIR)return;mkdirSync(process.env.EVIDENCE_DIR,{recursive:true});await p.screenshot({path:process.env.EVIDENCE_DIR+'/'+name+'.png'})}
await p.goto((root||server.resolvedUrls.local[0])+'#UIButton',{waitUntil:'domcontentloaded'})
await p.locator('.comparison ui-button').first().waitFor()
assert.equal(await p.locator('.comparison ui-button').count(),36)
await p.evaluate(async()=>{await document.fonts.load('20px "Modesto Condensed"');await document.fonts.ready})
await snap('button')
const settings=p.locator('.settings')
const primary=p.locator('.stage ui-button > button')
await settings.getByLabel('Icon',{exact:true}).check()
await primary.locator('ui-icon').waitFor({state:'attached'})
assert.equal(await primary.getAttribute('aria-label'),'Start adventure')
assert.ok((await p.locator('code').innerText()).includes('<Icon name={EUiIconName.Search}/>'))
await settings.getByLabel('Pressed',{exact:true}).selectOption({label:'On'})
assert.equal(await primary.getAttribute('aria-pressed'),'true')
await settings.getByLabel('Submit',{exact:true}).check()
await primary.evaluate(button=>{
 const form=document.createElement('form')
 form.id='activation-test'
 form.dataset.count='0'
 form.onsubmit=e=>{e.preventDefault();form.dataset.count=String(Number(form.dataset.count)+1)}
 document.body.append(form)
 button.setAttribute('form',form.id)
})
const form=p.locator('#activation-test')
await primary.press('Enter')
assert.equal(await form.getAttribute('data-count'),'1')
await settings.getByLabel('focusableWhenDisabled',{exact:true}).check()
await settings.getByLabel('disabled',{exact:true}).check()
await primary.focus()
assert.ok(await primary.evaluate(el=>el===document.activeElement))
await p.keyboard.press('Enter')
await p.keyboard.press('Space')
await primary.evaluate(el=>el.click())
assert.equal(await form.getAttribute('data-count'),'1')
await form.evaluate(el=>el.remove())
await settings.getByRole('button',{name:'Reset'}).click()
for(const name of ['UIQuickMenu','UIInput','Icon','UIBadge','UIWindow','UITabWindow','ORCard','ORCardCreature','ORCardBlend']){
 await p.locator('.library nav').getByRole('button',{name,exact:true}).click()
 await p.locator('.stage[data-component='+name+']').waitFor()
 await p.evaluate(()=>Promise.all([...document.querySelectorAll('.stage img')].map(img=>img.decode().catch(()=>null))))
 if(name==='Icon'){
   await settings.getByLabel('name',{exact:true}).selectOption({label:'Chevron'})
   await settings.getByLabel('appearance',{exact:true}).selectOption({label:'Plain'})
   await settings.getByLabel('rotate',{exact:true}).selectOption({label:'90°'})
   const icon=p.locator('.stage ui-icon')
   assert.equal(await icon.evaluate(el=>getComputedStyle(el).rotate),'90deg')
   assert.equal(await icon.getAttribute('data-source'),'glyph')
 }
 if(name==='UIBadge'){
   const badge=p.locator('.stage ui-badge')
   await settings.getByLabel('rarity',{exact:true}).selectOption({label:'Legendary'})
   assert.equal(await badge.getAttribute('data-rarity'),'legendary')
   await settings.getByLabel('obscured',{exact:true}).selectOption({label:'On'})
   assert.equal(await badge.getAttribute('data-rarity'),'')
   await settings.getByLabel('ornament',{exact:true}).selectOption({label:'Moon'})
   assert.equal(await badge.getAttribute('data-ornament'),'8')
   await settings.getByLabel('Breathe',{exact:true}).check()
   assert.equal(await badge.getAttribute('data-breathe'),'1')
 }
 if(name==='UIWindow'){
   await settings.getByLabel('Motion',{exact:true}).selectOption({label:'Rise'})
   await settings.getByLabel('Parchment',{exact:true}).check()
   await p.locator('.stage ui-window.parchment').waitFor()
   await p.locator('.stage').getByRole('button',{name:'Continue'}).click()
   await p.locator('.stage ui-window').waitFor({state:'detached'})
   await p.locator('.stage').getByRole('button',{name:'Reopen window'}).click()
   await p.locator('.stage ui-window.parchment').waitFor()
   await p.keyboard.press('Escape')
   await p.locator('.stage ui-window').waitFor({state:'detached'})
   await p.locator('.stage').getByRole('button',{name:'Reopen window'}).click()
 }
 if(name==='UITabWindow'){
   await settings.getByLabel('Tab placement').selectOption({label:'Vertical'})
   await p.locator('.stage ui-window.strip-vertical').waitFor()
   const details=p.locator('.stage').getByRole('button',{name:'Details'})
   await details.press('Enter')
   await p.locator('.stage').getByRole('button',{name:'Details',pressed:true}).waitFor()
 }
 if(name==='ORCardCreature'){
   const stage=p.locator('.stage')
   await stage.getByRole('img',{name:'Defense 12',exact:true}).waitFor()
   assert.equal(await stage.locator('orc-creature-attributes orc-creature-stat').count(),6)
   assert.ok(await stage.evaluate(el=>el.scrollHeight<=el.clientHeight+1 && el.scrollWidth<=el.clientWidth+1))
   await p.waitForFunction(()=>{const icons=[...document.querySelectorAll('.stage orc-creature-stat ui-icon')];return icons.length===9 && icons.every(el=>el.dataset.atlasReady==='1')})
 }
 if(name==='ORCardBlend'){
   const select=p.getByLabel('Paper',{exact:true})
   const options=await select.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value))
   assert.equal(options.length,21)
   await p.evaluate(async()=>{
     for(const weight of [400,600]){
       const fonts=await document.fonts.load(weight+' 16px "ORC Creature Serif"')
       if(!fonts.length)throw Error('Missing Spectral '+weight)
     }
   })
   for(const id of options){
     await select.selectOption(id)
     const sheet=p.locator('.stage orc-blend-sheet')
     const [mask,texture]=await sheet.evaluate(el=>[getComputedStyle(el).maskImage,getComputedStyle(el).backgroundImage])
     if(!['parchment','vellum'].includes(id))assert.ok(mask.includes('mask-'+id+'-'),id+' mask '+mask)
     assert.notEqual(texture,'none')
   }
   await select.selectOption('l-02')
   await p.waitForFunction(()=>[...document.querySelectorAll('.stage orc-blend-card img')].some(img=>img.naturalWidth>0))
 }
 if(name==='UIInput'){
   const fields=p.locator('.settings')
   const control=p.locator('.stage input')
   await fields.getByLabel('Kind',{exact:true}).selectOption({label:'Search'})
   await fields.getByLabel('Clearable',{exact:true}).check()
   await p.locator('.stage').getByRole('button',{name:'Clear'}).click()
   assert.equal(await control.inputValue(),'')
   await fields.getByLabel('Invalid',{exact:true}).check()
   assert.equal(await control.getAttribute('aria-invalid'),'true')
   await fields.getByLabel('Disabled',{exact:true}).check()
   assert.ok(await control.isDisabled())
   await fields.getByRole('button',{name:'Reset'}).click()
   await p.locator('.input-kinds').getByRole('button',{name:'Code'}).click()
   assert.equal(await control.inputValue(),'1d20 + 3')
   assert.ok((await p.locator('code').innerText()).includes('1d20 + 3'))
 }
 if(name==='UIQuickMenu')await p.locator('.stage ui-icon[data-atlas-ready="1"]').first().waitFor({state:'attached',timeout:2000})
 await snap(name)
}
for(id of Object.keys(labs)){
 try{
 const details=p.locator('.lab-list')
 if(await details.getAttribute('open')===null)await details.locator('summary').click()
 await details.getByRole('button',{name:labs[id].title,exact:true}).click()
 const lab=p.locator('[data-lab="'+id+'"]')
 await lab.locator('ui-lab-page').waitFor({state:'attached'})
 if(id==='windows'){
   const ledger=lab.locator('#surface-motion')
   const open=ledger.getByRole('button',{name:'Open ledger',exact:true})
   const close=ledger.getByRole('button',{name:'Close ledger',exact:true})
   await open.click()
   const draft=ledger.locator('ui-input input')
   await draft.fill('Keep my note')
   await close.click()
   await ledger.locator('ui-presence[aria-hidden=true][inert]').waitFor({state:'attached'})
   await open.click()
   await draft.waitFor()
   assert.equal(await draft.inputValue(),'Keep my note')
   const modal=lab.locator('#modal')
   const reopen=modal.getByRole('button',{name:'Reopen the modal'})
   await modal.locator('ui-window').waitFor()
   await p.keyboard.press('Escape')
   await reopen.waitFor()
   const titled=lab.locator('#titled')
   await titled.getByText(/Dismissed 0 times/).waitFor()
   await p.keyboard.press('Escape')
   await titled.getByText(/Dismissed 1 time/).waitFor()
   await reopen.click()
   await modal.locator('ui-window-actions button').click()
   await reopen.waitFor()
   await reopen.click()
   await modal.getByRole('button',{name:'Dismiss',exact:true}).click({position:{x:8,y:8}})
   await reopen.waitFor()
   await snap('windows')
 }
 if(id==='rarity'){
   const roles=await lab.locator('orc-rarity').evaluateAll(items=>items.map(el=>el.dataset.rarity))
   assert.deepEqual(roles,['common','uncommon','rare','veryrare','legendary','artifact','legendary','artifact',''])
 }
 if(id==='loot'){
   await lab.getByRole('button',{name:'Open',exact:true}).click()
   await lab.locator('orc-loot-card').nth(3).waitFor()
   await lab.getByRole('button',{name:'Continue',exact:true}).click()
   await lab.getByText('done echoes: 1').waitFor()
   await lab.locator('orc-loot-card').first().waitFor({state:'detached'})
   await lab.getByText('done echoes: 1').waitFor()
 }
 if(id==='roster'){
   await lab.getByRole('button',{name:'Rowan'}).press('Enter')
   await lab.getByText('picked: a').waitFor()
 }
 if(id==='status'){
   assert.equal(await lab.locator('orc-status').count(),2)
   assert.equal(await lab.locator('orc-status ui-icon').count(),4)
   const guard=lab.getByRole('img',{name:'Guarded'})
   await guard.focus()
   await p.getByText('Holding a defensive stance — the next hit is softened.',{exact:true}).first().waitFor()
   await p.keyboard.press('Tab')
   assert.ok(await lab.getByRole('img',{name:'Acting'}).evaluate(el=>el===document.activeElement))
   await lab.getByRole('img',{name:'Strength'}).hover()
   await p.getByText('Physical power used to lift, push and carry.',{exact:true}).first().waitFor()
 }
 if(id==='deck'){
   const primary=lab.getByRole('button',{name:/^Athletics, Skill/})
   const result=lab.locator('output').first()
   await primary.press('Enter')
   assert.equal(await primary.getAttribute('aria-pressed'),'true')
   await primary.click({button:'right'})
   assert.equal(await result.innerText(),'Inspect Athletics')
   const add=lab.getByRole('button',{name:'Add to deck: Athletics'})
   await add.click()
   assert.equal(await result.innerText(),'Added Athletics')
   assert.equal(await add.count(),0)
   assert.match(await primary.getAttribute('aria-label'),/Held/)
   assert.equal(await lab.getByRole('button',{name:/Add to deck: Eldritch Knight/}).count(),0)
 }
 if(id==='menus'){
   const menu=lab.getByRole('menu')
   const result=lab.locator('ui-lab-readout')
   for(const name of ['Top','Bottom','Left','Right']){
     const trigger=lab.getByRole('button',{name,exact:true})
     await trigger.click()
     await menu.waitFor()
     assert.ok(await menu.getByRole('menuitem',{name:'Sell'}).isDisabled())
     if(name==='Right')await menu.getByRole('menuitem',{name:'Take'}).click()
     else await p.keyboard.press('Escape')
     await menu.waitFor({state:'hidden'})
   }
   assert.equal(await result.innerText(),'take')
   await lab.locator('ui-lab-tile').click({button:'right'})
   await menu.getByRole('menuitem',{name:'Inspect'}).click()
   assert.equal(await result.innerText(),'inspect')
 }
 if(id==='radial'){

   for(const [name,count] of [['Three',3],['Eight',8],['Six',6]]){
     await lab.getByRole('button',{name:name+' axes'}).click()
     await p.waitForFunction(n=>document.querySelectorAll('[data-lab=radial] input[type=range]').length===n,count)
   }
   const axis=lab.locator('input[type=range]').first()
   const before=await axis.evaluate(el=>el.valueAsNumber)
   const delta=await axis.evaluate(el=>Number(el.step)*(el.valueAsNumber===Number(el.max)?-1:1))
   await axis.focus()
   await p.keyboard.press(delta>0?'ArrowRight':'ArrowLeft')
   assert.equal(await axis.evaluate(el=>el.valueAsNumber),before+delta)
   assert.ok((await axis.getAttribute('aria-valuetext')).startsWith(String(before+delta)))
   await lab.getByRole('button',{name:'Toggle read only'}).click()
   await lab.locator('[data-readonly="1"]').first().waitFor({state:'attached'})
   assert.equal(await lab.locator('input[type=range]:enabled').count(),0)
   await snap('radial')
 }
 if(id==='world'){
 await lab.locator('canvas').waitFor()
 await lab.locator('img').first().waitFor({state:'attached'})
 await lab.evaluate(el=>Promise.all([...el.querySelectorAll('img')].map(i=>i.decode().catch(()=>null))))
 const box=await lab.locator('canvas').boundingBox()
 await p.waitForFunction(()=>[...document.querySelectorAll('.world-stage img')].filter(i=>i.naturalWidth>0).length>=6)
 await lab.evaluate(async el=>{await Promise.all(el.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished.catch(()=>{})))})
 await snap('world')
 const coords=()=>lab.locator('[data-card-drag-face]').first().boundingBox()
 const before=await coords()
 await p.mouse.move(box.x+70,box.y+150);await p.mouse.down();await p.mouse.move(box.x+185,box.y+180,{steps:12});await p.mouse.up()
 await p.waitForFunction(x=>Math.abs(document.querySelector('[data-lab=world] [data-card-drag-face]').getBoundingClientRect().x-x)>1,before.x)
 }
 if(id==='buttons'){await lab.locator('.comparison').first().waitFor();await lab.locator('ui-button-study').first().waitFor();await snap('button-lab')}
 if(id==='input-prompts')await lab.locator('[data-ready="1"]').first().waitFor({state:'attached'})
 const size=await lab.locator('ui-lab-page').evaluate(el=>el.children.length)
 if(!size)errors.push('empty '+id)
 console.log(id,size)
 }catch(e){errors.push(id+' '+e.message.slice(0,155));console.log('failure',errors.at(-1))}
}
console.log('failed assets',failed.size,[...failed].slice(0,15))
assert.deepEqual(errors,[])
assert.deepEqual([...failed],[])
}finally{await browser.close();await server?.close()}
