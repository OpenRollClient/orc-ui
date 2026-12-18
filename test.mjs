import {verifyMedia} from './media-test.mjs'
import {preview} from 'vite'
import {chromium} from 'playwright'
import {compile} from 'svelte/compiler'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {catalog} from './gallery/catalog.js'
const pkg=JSON.parse(readFileSync('gallery/node_modules/@openrollclient/ui/package.json'))
assert.deepEqual(catalog.map(c=>c.name).sort(),Object.keys(pkg.exports).filter(f=>f.endsWith('.svelte')).map(f=>f.slice(2,-7)).sort())
const server=process.env.GALLERY_URL?null:await preview({root:'gallery',preview:{host:'127.0.0.1'}})
const browser=await chromium.launch(process.platform==='win32'?{channel:'chrome'}:{})
try{
await verifyMedia(browser,process.env.GALLERY_URL||server.resolvedUrls.local[0])
const p=await browser.newPage({permissions:['clipboard-read','clipboard-write']})
p.setDefaultTimeout(3400)
const errors=[]
let active=''
p.on('pageerror',e=>{errors.push(active+': '+e.message);console.log('error',errors.at(-1))})
await p.goto(process.env.GALLERY_URL||server.resolvedUrls.local[0])
assert.equal(await p.locator('html').getAttribute('data-ui-version'),pkg.version)
const stage=p.locator('.stage')
const pick=async name=>{active=name;await p.locator('.library nav').getByRole('button',{name,exact:true}).first().click();await p.locator('h1').getByText(name,{exact:true}).waitFor()}
for(const c of catalog){
await pick(c.name)
if(!await stage.locator('*').count())errors.push('empty '+c.name)
const code=await p.locator('code').innerText()
try{compile(code,{filename:'Usage.svelte'})}catch(err){errors.push(c.name+': '+err.message)}
assert.ok(code.includes('<'+c.name))
}
await pick('UIItemGroup')
await stage.getByRole('button',{name:'Guide'}).press('Space')
await stage.getByRole('button',{name:'Guide',pressed:true}).waitFor()
await stage.getByRole('button',{name:'Scout',pressed:false}).press('Enter')
await stage.getByRole('button',{name:'Scout',pressed:true}).waitFor()
await pick('UITabGroup')
const details=stage.getByRole('button',{name:'Details'})
await details.press('Enter')
await stage.getByRole('button',{name:'Details',pressed:true}).waitFor()
await pick('UICardHandSlideshow')
const forward=stage.getByRole('button',{name:'Next card',exact:true})
await forward.press('Space')
await stage.getByRole('tab',{name:'Second',selected:true}).waitFor()
const deals=await stage.evaluate(async container=>{
 await new Promise(resolve=>requestAnimationFrame(resolve))
 const animations=Array.from(container.querySelectorAll('ui-card-hand-slot')).flatMap(slot=>slot.getAnimations()).filter(a=>a.effect.getTiming().duration===460 && !(a instanceof CSSTransition))
 const frames=animations.map(a=>a.effect.getKeyframes().map(f=>f.computedOffset))
 await Promise.all(animations.map(a=>a.finished))
 return frames
})
assert.deepEqual(deals,[[0,0.36,1],[0,0.56,1]])
await stage.getByRole('button',{name:'Previous card'}).press('Enter')
await stage.getByRole('tab',{name:catalog.find(c=>c.name==='UICardHandSlideshow').props.name,selected:true}).waitFor()
await pick('ORCard')
await p.getByLabel('variant',{exact:true}).selectOption('tiny')
const tiny=stage.locator('.orc-tiny-face')
await tiny.focus()
await p.locator('.orc-tiny-preview').first().waitFor({state:'visible'})
assert.ok(await tiny.getAttribute('aria-describedby'))
await p.getByLabel('masked',{exact:true}).check()
await tiny.focus()
await p.locator('.orc-tiny-preview').first().waitFor({state:'visible'})
await pick('UIKbd')
assert.deepEqual(await stage.locator('kbd').allTextContents(),['Ctrl','K'])
for(const sample of ['UIInputIcon','UIInputButton']){
  await pick(sample)
  for(const [device,input] of [['0','face-a'],['1','face-a'],['2','face-a'],['3','face-cross'],['4','enter']]){
    await p.getByRole('combobox',{name:'Device',exact:true}).selectOption(device)
    await stage.locator('ui-input-icon[data-device="'+device+'"][data-input="'+input+'"][data-ready="1"]').waitFor()
    const mask=await stage.locator('ui-input-glyph').evaluate(el=>getComputedStyle(el).maskImage)
    if(new URL(p.url()).origin==="https://openrollclient.github.io")assert.match(mask,/blob:https:\/\/openrollclient\.github\.io\//)
    else assert.match(mask,/input-masks\/[a-z0-9-]+-[a-f0-9]{16}\.png/)
  }
  await p.getByRole('combobox',{name:'Input',exact:true}).selectOption('esc')
  await p.getByRole('checkbox',{name:'Monochrome',exact:true}).check()
  await stage.locator('ui-input-icon[data-input="esc"][data-ready="1"][data-monochrome="1"]').waitFor()
}
for(const [name,file] of [['Logo','logonat.webp'],['ORCardBrand','logonat.png']]){
  await pick(name)
  const image=stage.locator('img').first()
  await image.evaluate(el=>el.decode())
  assert.equal(await image.getAttribute('src'),'https://static.openrollclient.com/'+file)
}
await pick('ORCardSmall')
await stage.getByText('Main Hand',{exact:true}).waitFor()
assert.equal(await stage.locator('orc-card-flavor').count(),0)
await p.getByRole('checkbox',{name:'large',exact:true}).check()
await stage.getByText('From the old watchtower.',{exact:true}).waitFor()
assert.ok((await p.locator('code').innerText()).includes('large={props.large}'))
await pick('ORCardHorizontal')
await stage.getByText('15g',{exact:true}).waitFor()
await p.getByRole('checkbox',{name:'compact',exact:true}).check()
await stage.locator('.horizontal-card[data-compact]').waitFor()
await pick('ORCardTrait')
const borders=new Set()
for(const domain of ['background','race','trait']){
  await p.getByRole('combobox',{name:'domain',exact:true}).selectOption(domain)
  const label=stage.getByText(new RegExp('^'+domain+'$','i'))
  await label.waitFor()
  const color=await label.evaluate(el=>getComputedStyle(el).borderTopColor)
  borders.add(color)
}
assert.equal(borders.size,3,'Trait domains require three distinct border colors')
for(const flag of ['prestige','requirements']){
  const checkbox=p.getByRole('checkbox',{name:flag,exact:true})
  await checkbox.check()
  await stage.getByText(new RegExp('^'+flag+'$','i')).waitFor()
  assert.ok((await p.locator('code').innerText()).includes('"'+flag+'":true'))
  await checkbox.uncheck()
  assert.equal(await stage.getByText(new RegExp('^'+flag+'$','i')).count(),0)
}
await pick('ORCardIllustration')
for(const variant of ['tiny','horizontal','tooltip','card']){
  await p.getByRole('combobox',{name:'variant',exact:true}).selectOption(variant)
  const art=stage.locator('orc-card-illustration[data-variant="'+variant+'"]')
  await art.locator('img[alt="Longsword"]').evaluate(el=>el.decode())
  const box=await art.boundingBox()
  const ratio=variant==='tiny'?1:variant==='horizontal'?25/12:variant==='tooltip'?6/1.9:3/4
  assert.ok(Math.abs(box.width/box.height-ratio)<0.01,JSON.stringify({variant,box,ratio}))
  assert.equal(await art.locator('orc-tiny-corners').count(),variant==='tiny'?1:0)
}
await pick('ORCardCreatureBadges')
await stage.locator('orc-creature-threat strong[aria-label="Threat 1"]').waitFor()
await p.getByRole('combobox',{name:'Badge',exact:true}).selectOption('class')
await stage.getByRole('img',{name:'Wizard'}).locator('img').evaluate(el=>el.decode())
assert.equal(await stage.locator('orc-creature-threat').count(),0)
await p.getByRole('combobox',{name:'Badge',exact:true}).selectOption('threat')
assert.equal(await stage.locator('orc-creature-classes').count(),0)
await pick('ORCardGlossary')
assert.equal(await stage.locator('orc-card-reference dt').count(),2)
assert.equal(await stage.locator('orc-card-reference ui-icon img[src*="/d6-"]').count(),2)
await pick('ORCardThumb')
for(const kind of ['spell','creature','item','class','race','background','trait']){
  await p.getByRole('combobox',{name:'kind',exact:true}).selectOption(kind)
  const thumb=stage.locator('[data-card-drag-face]')
  const box=await thumb.boundingBox()
  assert.equal(box.width,240)
  assert.ok(Math.abs(box.height/box.width-(['class','background','trait'].includes(kind)?4/3:1.5))<0.01)
}
await p.getByRole('checkbox',{name:'horizontal',exact:true}).check()
const wide=await stage.locator('[data-card-drag-face]').boundingBox()
assert.ok(Math.abs(wide.height/wide.width-12/25)<0.01)
await pick('ORCardNotation')
assert.equal(await stage.locator('orc-card-notation').getAttribute('aria-label'),'2d6')
await stage.locator('orc-notation-term ui-icon').waitFor()
assert.equal(await stage.locator('.die-text').count(),0)
for(const sides of [4,6,8,10,12,20]){
  await p.getByRole('combobox',{name:'Die',exact:true}).selectOption(String(sides))
  const die=stage.locator('orc-notation-term ui-icon img[src*="/d'+sides+'-"]')
  await die.waitFor()
  await die.evaluate(image=>image.decode())
  assert.equal(await stage.locator('orc-card-notation').getAttribute('aria-label'),'2d'+sides)
}
await p.getByRole('spinbutton',{name:'Count'}).fill('3')
await p.getByRole('spinbutton',{name:'Count'}).press('Tab')
for(const mode of ['description','cut','counter','inline']){
  await p.getByRole('combobox',{name:'Notation mode'}).selectOption(mode)
  await stage.locator('orc-card-notation[data-mode="'+mode+'"][aria-label="3d20"]').waitFor()
  assert.equal(await stage.locator('orc-notation-term span').first().isVisible(),mode!=='cut')
}
assert.ok((await p.locator('code').innerText()).includes('"sides":20'))
await pick('UIMeter')
assert.equal(await stage.locator('ui-meter-cell').count(),10)
await p.getByLabel('value',{exact:true}).fill('25')
assert.equal(await stage.getByRole('meter').getAttribute('aria-valuenow'),'25')
await pick('UICheck')
await stage.getByText('Remember me').click()
assert.ok(await stage.getByRole('checkbox').isChecked())
await p.keyboard.press('Space')
assert.equal(await stage.getByRole('checkbox').isChecked(),false)
await pick('UIButton')
await p.getByLabel('Skin').selectOption('crimson')
await p.getByLabel('Content',{exact:true}).fill('Example')
await p.getByRole('button',{name:'Copy code'}).click()
const code=await p.evaluate(()=>navigator.clipboard.readText())
assert.ok(code.includes('Example')&&code.includes('crimson'))
await p.getByLabel('disabled',{exact:true}).check()
assert.ok(await stage.getByRole('button').isDisabled())
await p.getByRole('searchbox').fill('Kbd')
assert.equal(await p.locator('nav button').count(),1)
await p.setViewportSize({width:360,height:780})
await p.getByRole('searchbox').fill('')
for(const c of catalog){await pick(c.name);if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))errors.push('overflow '+c.name)}
assert.deepEqual(errors,[])
console.log(catalog.length,'previews, compiled examples, tab activation, card deal motion, tiny card focus, mobile width, search, copy, palette, keyboard chord, checkbox, meter and disabled passed')
}finally{await browser.close();await server?.close()}
