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
const p=await browser.newPage({permissions:['clipboard-read','clipboard-write']})
p.setDefaultTimeout(3400)
const errors=[]
let active=''
p.on('pageerror',e=>{errors.push(active+': '+e.message);console.log('error',errors.at(-1))})
await p.goto(process.env.GALLERY_URL||server.resolvedUrls.local[0])
const stage=p.locator('.stage')
const pick=async name=>{active=name;await p.locator('.library nav').getByRole('button',{name,exact:true}).first().click();await p.locator('h1').getByText(name,{exact:true}).waitFor()}
for(const c of catalog){
await pick(c.name)
if(!await stage.locator('*').count())errors.push('empty '+c.name)
const code=await p.locator('code').innerText()
try{compile(code,{filename:'Usage.svelte'})}catch(err){errors.push(c.name+': '+err.message)}
assert.ok(code.includes('<'+c.name))
}
await pick('ORCard')
await p.getByLabel('variant',{exact:true}).fill('tiny')
const tiny=stage.locator('.orc-tiny-face')
await tiny.focus()
await p.locator('.orc-tiny-preview').first().waitFor({state:'visible'})
assert.ok(await tiny.getAttribute('aria-describedby'))
await p.getByLabel('masked',{exact:true}).check()
await tiny.focus()
await p.locator('.orc-tiny-preview').first().waitFor({state:'visible'})
await pick('UIKbd')
assert.deepEqual(await stage.locator('kbd').allTextContents(),['Ctrl','K'])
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
console.log(catalog.length,'previews, compiled examples, mobile width, search, copy, palette, keyboard chord, checkbox, meter and disabled passed')
}finally{await browser.close();await server?.close()}
