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
 const metadata=JSON.stringify(urls,null,2)+'\n'
 const path='lib/input-prompt/masks.json'
 if(sync)writes.set(path,metadata)
 else assert.equal(readFileSync(path,'utf8').replaceAll('\r',''),metadata)
}
