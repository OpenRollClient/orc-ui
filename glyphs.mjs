import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'

export function glyphMasks({input,sync,pages,writes,staged,asset,prior}){
 const urls={}
 for(const slug of ['steam','steam-2015','xbox','playstation','keyboard']){
   const origin='input-prompts/painted-obsidian/'+slug+'/glyphs.png'
   const bytes=sync?readFileSync(join(input,'static',origin)):null
   const digest=sync?createHash('sha256').update(bytes).digest('hex'):prior.assets[origin].sha256
   const key='input-masks/'+slug+'-'+digest.slice(0,16)+'.png'
   urls[slug]=pages+key
   if(sync){
     writes.set('gallery/public/'+key,bytes)
     staged.set(key,{data:bytes})
   }else assert.equal(prior.assets[key].sha256,digest)
   asset(key,urls[slug])
 }
 const adapter=`import {configureInputAtlas, INPUT_DEVICES, loadInputBundle} from '@openrollclient/ui'
import {configureOrcAssets} from '@openrollclient/ui/orc'
configureOrcAssets()
const masks=${JSON.stringify(urls,null,2)}
const bundles=new Map(INPUT_DEVICES.map(({id})=>[id,loadInputBundle(id)]))
configureInputAtlas({
  load:device=>bundles.get(device),
  url:(bundle,atlas)=>atlas===bundle.glyphs?masks[bundle.device]:
    'https://openrollclient.com/input-prompts/painted-obsidian/'+bundle.device+'/'+atlas.meta.image
})
`
 const path='gallery/input-masks.js'
 if(sync)writes.set(path,adapter)
 else assert.equal(readFileSync(path,'utf8').replaceAll('\r',''),adapter)
}
