import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join,basename,extname} from 'node:path'
import {createHash} from 'node:crypto'

// Only approved card surfaces, never the surrounding board or model directory.
export function cardMedia(front,pages,writes){
 const files=new Map()
 const declarations=[]
 function stage(relative,mime){
   const data=readFileSync(join(front,relative))
   const digest=createHash('sha256').update(data).digest('hex').slice(0,16)
   const ext=extname(relative)
   const key='card-media/'+basename(relative,ext)+'-'+digest+ext
   writes.set('gallery/public/'+key,data)
   files.set(key,{data,mime})
   return pages+key
 }
 function art(name,source){
   const url=stage(source,source.endsWith('.svg')?'image/svg+xml':'image/webp')
   declarations.push('  --orc-'+name+": url('"+url+"');")
 }
 art('ability-paper-texture-asset','static/board/book/paper-y.webp')
 art('paper-paper-y','static/board/book/paper-y.webp')
 art('ability-paper-tear-asset','static/board/book/mask-l-02.webp')
 for(const id of ['b','w2','y'])art('paper-'+id,'static/board/book/collection/'+id+'.webp')
 const cuts=readFileSync('lib/orcard/blend-papers.ts','utf8').matchAll(/^  \['([a-z]+-\d+)',/gm)
 for(const [,id] of cuts)art('mask-'+id,'static/board/book/mask-'+id+'.webp')
 art('creature-material-asset','src/lib/orc/ui/media/orcard/creatures/printed-edge-v2.webp')
 art('creature-name-accent-asset','static/ui/orcard/creatures/name-accent.svg')
 art('creature-underline-asset','static/ui/orcard/creatures/threat-underline.svg')
 const fonts='static/ui/orcard/creatures/fonts/'
 const license=readFileSync(join(front,fonts,'OFL.txt'))
 assert.match(license.toString(),/Spectral Project Authors/)
 writes.set('gallery/public/card-media/OFL.txt',license)
 const faces=[['Regular',400],['SemiBold',600]].map(([name,weight])=>{
   const font=stage(fonts+'Spectral-'+name+'.ttf','font/ttf')
   return "@font-face { font-family: 'ORC Creature Serif'; src: url('"+font+"') format('truetype'); font-weight: "+weight+"; font-display: swap; }"
 })
 for(const sides of [4,6,8,10,12,20])stage('src/lib/orc/ui/media/orcard/dice/d'+sides+'.webp','image/webp')
 const css=[...faces,':root {',...declarations,'}',''].join('\n')
 writes.set('lib/card-media.css',css)
 return files
}
