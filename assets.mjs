import {verifyBackgroundSources} from './background-sources.mjs'
import {scenes,stardust} from './gallery/backgrounds.js'
import {glyphMasks} from './glyphs.mjs'
import {cardMedia} from './card-media.mjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
const app='https://openrollclient.com/',cdn='https://static.openrollclient.com/',pages='https://openrollclient.github.io/orc-ui/'
const sha=b=>createHash('sha256').update(b).digest('hex')
const read=p=>readFileSync(p,'utf8')
const input=process.env.ORC_FRONT
const sync=process.argv.includes('--sync')
const remote=process.argv.includes('--live')
assert.ok(!sync||input,'Set ORC_FRONT to the generated front directory')
const output='gallery/public/ui-assets.json'
if(sync)verifyBackgroundSources(join(input,'src'))
const prior=existsSync(output)?JSON.parse(read(output)):{}
const entries={},sources={},missing=[]
function index(relative,local){
 const bytes=readFileSync(sync?join(input,'src/lib/generated',relative):local)
 if(sync)writes.set(local,bytes)
 sources[local]=sha(bytes)
 return JSON.parse(bytes)
}
function bounds(rect,size){
 assert.ok(rect.w>0&&rect.h>0&&rect.x>=0&&rect.y>=0&&rect.x+rect.w<=size.w&&rect.y+rect.h<=size.h,'Out-of-bounds atlas frame')
}
const writes=new Map()
const staged=sync?cardMedia(input,pages,writes):new Map()
const cardCss=sync?writes.get('lib/card-media.css'):read('lib/card-media.css')
for(const [,url] of cardCss.matchAll(/url\('([^']+)'\)/g)){
 assert.ok(url.startsWith(pages+'card-media/'))
 const key=url.slice(pages.length)
 assert.match(key,/^card-media\/[a-zA-Z0-9-]+-[0-9a-f]{16}\.(webp|ttf|svg)$/)
 if(!sync)assert.equal(prior.assets[key]?.url,url)
}
const queue=[]
for(const [,url] of cardCss.matchAll(/url\('([^']+)'\)/g))asset(url.slice(pages.length),url)
if(!sync)assert.match(read('gallery/public/card-media/OFL.txt'),/Spectral Project Authors/)

function asset(key,url,options={}){
 if(!queue.some(e=>e.key===key))queue.push({key,url,...options})
}
const icons=index('game-icons/manifest.json','lib/icon/manifest.json')
const sprites=new Set(icons.atlases.flatMap(page=>Object.keys(page.frames)))
const painted=read('lib/icon/painted.ts').match(/[\w-]+\.png/g)
assert.ok(painted?.length)
for(const file of ['placeholder.png',...painted])assert.ok(sprites.has(file),'Missing sprite '+file)
const marks=read('lib/orcard/object-assets.ts')
const {objectMarkAsset,objectActionAsset}=await import('./lib/orcard/object-assets.ts')
const keys=[...marks.matchAll(/^  (?:'([^']+)'|(\w+)): '/gm)].map(m=>m[1]??m[2])
const shapes=marks.match(/const SHAPES = new Set\(\[(.+)\]\)/)?.[1].match(/\w+/g)
assert.ok(keys.length&&shapes?.length)
for(const path of [...[...keys,...shapes,'piercing','bludgeoning'].map(objectMarkAsset),...['free','passive','reaction','action'].map(objectActionAsset)]){
 if(path.startsWith('/game-icons/painted/')){
   assert.ok(sprites.has(path.split('/').at(-1)),'Missing mark '+path)
 }else{
   const url=new URL(path,app)
   asset(url.pathname.slice(1),url.href)
 }
}
const dice={}
for(const sides of [4,6,8,10,12,20]){
 const prefix='card-media/d'+sides+'-'
 const key=(sync?[...staged.keys()]:Object.keys(prior.assets)).find(k=>k.startsWith(prefix))
 assert.ok(key?.endsWith('.webp'),prefix)
 dice[sides]=pages+key
 asset(key,dice[sides])
}
const urls=(names,resolve)=>Object.fromEntries(names.map(name=>[name,new URL(resolve(name),app).href]))
const cards={dice,marks:urls([...keys,...shapes,'piercing','bludgeoning'],objectMarkAsset),actions:urls(['free','passive','reaction','action'],objectActionAsset)}
const cardSetup="import {configureCardAssets} from '@openrollclient/ui'\nconst art="+JSON.stringify(cards,null,2)+"\nexport function installCardArt(){configureCardAssets({\n  die:n=>art.dice[n]??'',\n  mark:k=>art.marks[k]??art.marks.hidden,\n  action:k=>art.actions[k]??art.actions.action\n})}\n"
if(sync)writes.set('gallery/card-assets.js',cardSetup)
else assert.equal(read('gallery/card-assets.js').replaceAll('\r',''),cardSetup)
for(const file of ['logonat.png','logonat.webp'])asset(file,cdn+file)
asset('ui/home-logo.webp',app+'ui/home-logo.webp')
for(const [,url] of read('lib/skins/slop/ornaments.css').matchAll(/url\('(https:[^']+)'\)/g))asset(new URL(url).pathname.slice(1),url)

for(const page of icons.atlases){
 for(const rect of Object.values(page.frames))bounds(rect,page.size)
 for(const v of page.variants){
  const scale=v.cell/icons.cell
  for(const rect of Object.values(page.frames)){
   const frame=Object.fromEntries(Object.entries(rect).map(([k,n])=>[k,n*scale]))
   bounds(frame,v.size)
  }
  assert.match(v.image,/^[a-z0-9-]+\.webp$/)
  const key='game-icons/atlases/'+v.image
  asset(key,app+key,{width:v.size.w,height:v.size.h,bytes:v.bytes,atlas:true})
 }
}
for(const device of ['steam','steam-2015','xbox','playstation','keyboard']){
 const d=index('input-prompts/'+device+'.json','lib/input-prompt/'+device+'.json')
 assert.equal(device,d.device)
 for(const layer of [d.containers,d.glyphs]){
  for(const {frame} of Object.values(layer.frames))bounds(frame,layer.meta.size)
  assert.match(layer.meta.image,/^(glyphs|containers)\.png$/)
  const key='input-prompts/painted-obsidian/'+device+'/'+layer.meta.image
  asset(key,app+key,{width:layer.meta.size.w,height:layer.meta.size.h,atlas:true})
 }
}
for(const [,url] of read('lib/orc.css').matchAll(/url\('([^']+)'\)/g))asset(new URL(url).pathname.slice(1),url)
for(const path of ['spells/fireball','spells/acid-arrow','spells/magic-missile','spells/shield','items/dagger','items/longsword','classes/wizard','creatures/ghoul']){
 for(const file of ['portrait-thumb.png','portrait.png'])asset(path+'/'+file,cdn+path+'/'+file)
}
for(const [,path] of read('gallery/labs/icons.svelte').matchAll(/orcPortrait\('([^']+)',true\)/g))asset(path+'/portrait-thumb.png',cdn+path+'/portrait-thumb.png')
for(const url of [...scenes,stardust]){assert.ok(url.startsWith(cdn));asset(url.slice(cdn.length),url)}
glyphMasks({input,sync,pages,writes,staged,asset,prior})
async function collect(){
 while(queue.length){
 const {key,url,bytes,width,height,atlas}=queue.shift()
 try{
 const local=sync&&atlas?readFileSync(join(input,'static',key)):null
 const old=prior.assets?.[key]
 let target=!sync&&old?old.url:url
 let data,mime
 if(!remote&&target.startsWith(pages)){data=staged.get(key)?.data??readFileSync('gallery/public/'+key);mime=key.endsWith('.png')?'image/png':key.endsWith('.ttf')?'font/ttf':key.endsWith('.svg')?'image/svg+xml':'image/webp'}
 else{
 const r=await fetch(target,{headers:{Origin:'https://openrollclient.github.io'},signal:AbortSignal.timeout(25000)})
 if(sync&&local&&key.startsWith('game-icons/atlases/')&&r.status===404){
   assert.ok(key.endsWith(sha(local).slice(0,12)+'.webp'))
   mkdirSync('gallery/public/game-icons/atlases',{recursive:true})
   writes.set('gallery/public/'+key,local)
   data=local;mime='image/webp';target=pages+key
 } else {
 assert.equal(r.status,200,target+' HTTP '+r.status)
 mime=r.headers.get('content-type')?.split(';')[0]
 data=Buffer.from(await r.arrayBuffer())
 if(key.startsWith('input-masks/')||key.endsWith('.otf')||key.startsWith('card-media/'))assert.ok(['*','https://openrollclient.github.io'].includes(r.headers.get('access-control-allow-origin')))
 }}
 if(key.endsWith('.mp4')){
   assert.equal(mime,'video/mp4')
   assert.equal(data.toString('ascii',4,8),'ftyp')
 }else assert.ok(/^(image\/|font\/|application\/vnd.ms-opentype)/.test(mime),mime)
 if(key.startsWith('card-media/')){
   assert.equal(key.split('-').at(-1).split('.')[0],sha(data).slice(0,16))
   if(key.endsWith('.ttf'))assert.equal(data.readUInt32BE(0),65536)
 }
 if(bytes)assert.equal(data.length,bytes)
 if(key.endsWith('portrait-thumb.png'))assert.ok(data.readUInt32BE(16)<=144 && data.readUInt32BE(20)>0,'Oversized thumbnail '+key)
 if(local)assert.equal(sha(data),sha(local),'Generator output differs from served atlas')
 if(key.endsWith('.png')){assert.equal(data.toString('ascii',1,4),'PNG');if(width){assert.equal(data.readUInt32BE(16),width);assert.equal(data.readUInt32BE(20),height)}}
 if(key.endsWith('.webp')){
  assert.equal(data.toString('ascii',8,12),'WEBP')
  if(atlas){
   assert.ok(key.endsWith(sha(data).slice(0,12)+'.webp'))
   const codec=data.toString('ascii',12,16)
   const packed=data.readUInt32LE(21)
   const dimensions=codec==='VP8L'?[(packed&16383)+1,((packed>>>14)&16383)+1]:
     codec==='VP8X'?[data.readUIntLE(24,3)+1,data.readUIntLE(27,3)+1]:
     codec==='VP8 '?[data.readUInt16LE(26)&16383,data.readUInt16LE(28)&16383]:[]
   assert.deepEqual(dimensions,[width,height],key+' decoded dimensions')
  }
 }
 if(key.endsWith('.svg'))assert.match(data.toString('utf8'),/<svg\b/)
 if(key.endsWith('.otf'))assert.equal(data.toString('ascii',0,4),'OTTO')
 const row={url:target,bytes:data.length,sha256:sha(data),mime,width,height}
 entries[key]=row
 if(!sync)assert.deepEqual(JSON.parse(JSON.stringify(row)),old,key+' changed')
 }catch(error){missing.push([key,error.message.slice(0,140)])}
 }
}
await Promise.all(Array.from({length:4},collect))
console.log(Object.keys(entries).length,'verified assets',missing)
assert.equal(missing.length,0)
const sorted=Object.fromEntries(Object.entries(entries).sort(([a],[b])=>a.localeCompare(b)))
if(sync){
 mkdirSync('gallery/public/input-masks',{recursive:true})
 mkdirSync('gallery/public/card-media',{recursive:true})
 for(const [path,data] of writes)writeFileSync(path,data)
 writeFileSync(output,JSON.stringify({schema:1,sources,assets:sorted},null,2)+'\n')
 writeFileSync('lib/icon/locations.json',JSON.stringify(Object.keys(sorted).filter(k=>k.startsWith('game-icons/')&&sorted[k].url.startsWith(pages)),null,2)+'\n')
}else{assert.deepEqual(prior.sources,sources);assert.equal(Object.keys(prior.assets).length,Object.keys(entries).length)}
