import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {catalog} from './gallery/catalog.js'
import {labs} from './gallery/labs/routes.js'

const dir=process.env.EVIDENCE_DIR||'../ui-evidence'
const evidence=JSON.parse(readFileSync(join(dir,'parity.json'),'utf8'))
const pkg=JSON.parse(readFileSync('package.json','utf8'))
const expected=new Set(Object.keys(pkg.exports).filter(key=>key.endsWith('.svelte')).map(key=>key.slice(2,-7)))
assert.deepEqual(new Set(catalog.map(item=>item.name)),expected)
assert.equal(catalog.length,expected.size)
const totals=new Map()
const groups=new Map()
for(const {name,props,width,palette,changed,game,package:kit} of evidence){
  assert.ok(expected.has(name),name)
  assert.equal(changed,0,name)
  assert.match(game,/^[a-f0-9]{64}$/)
  assert.equal(game,kit,name)
  const key=JSON.stringify([name,props])
  if(!groups.has(key))groups.set(key,new Map())
  const variants=groups.get(key)
  const variant=palette+'-'+width
  variants.set(variant,(variants.get(variant)||0)+1)
  totals.set(name,(totals.get(name)||0)+1)
}
assert.ok(groups.size>0)
for(const [key,variants] of groups){
  assert.equal(variants.size,6,key)
  for(const palette of ['orc-dark','crimson','lagoon'])for(const width of [360,880]){
    assert.equal(variants.get(palette+'-'+width),variants.get('orc-dark-360'),key)
  }
}
for(const palette of ['orc-dark','crimson','lagoon'])for(const width of [360,880]){
  const rows=evidence.filter(item=>item.palette===palette && item.width===width)
  for(const side of ['game','package']){
    const png=PNG.sync.read(readFileSync(join(dir,side+'-'+palette+'-'+width+'.png')))
    assert.equal(png.width,width)
    let offset=0
    assert.equal(png.height,rows.reduce((sum,row)=>sum+row.height,0))
    rows.forEach(row=>{
      assert.ok([144,288,432].includes(row.height))
      const end=offset+row.height*width*4
      const pixels=png.data.subarray(offset,end)
      offset=end
      const hash=createHash('sha256').update(pixels).digest('hex')
      assert.equal(hash,row[side],side+' screenshot mismatch for '+row.name)
    })
  }
}
const existing=readFileSync('COVERAGE.md','utf8')
const mapped=new Set()
const updated=existing.replace(/^\| ([^|]+) \| (\w+) \| #(\w+) \| ([^|]+) \|/gm,(row,source,name,route,count)=>{
  assert.ok(expected.has(name),name)
  assert.equal(name,route)
  mapped.add(name)
  if(!/^\d+$/.test(count))return row
  return '| '+source+' | '+name+' | #'+route+' | '+(totals.get(name)||0)+' |'
}).replace(/includes \d+ Labs routes and \d+ preview examples/,'includes '+Object.keys(labs).length+' Labs routes and '+catalog.length+' preview examples')
.replace(/compare \d+ isolated cases/,'compare '+evidence.length/6+' isolated cases')
.replace(/cover \d+ directly rendered exports/,'cover '+totals.size+' directly rendered exports')
assert.deepEqual(mapped,expected)
if(process.argv.includes('--write'))writeFileSync('COVERAGE.md',updated)
else assert.ok(existing===updated,'Coverage differs from the current evidence. Review before writing.')
console.log(totals.size,'directly compared exports,',expected.size-totals.size,'pending,',evidence.length,'matched samples')
