import {verifyMotion} from './verify-motion.mjs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,existsSync,realpathSync,mkdtempSync,readdirSync,lstatSync,writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {catalog} from './gallery/catalog.js'
const json=path=>JSON.parse(readFileSync(path,'utf8'))
const pkg=json('package.json'), name=pkg.name,version=pkg.version
const metadata=await fetch('https://registry.npmjs.org/'+name+'/'+version)
assert.ok(metadata.ok,'Registry '+name+'@'+version+' returned '+metadata.status)
const published=await metadata.json()
assert.equal(published.version,version)
const {tarball,integrity}=published.dist
assert.equal(new URL(tarball).origin,'https://registry.npmjs.org')
const response=await fetch(tarball)
assert.ok(response.ok)
const archive=Buffer.from(await response.arrayBuffer())
assert.equal('sha512-'+createHash('sha512').update(archive).digest('base64'),integrity)
console.log(name,version,integrity)
const tmp=mkdtempSync(join(tmpdir(),'orc-registry-'))
writeFileSync(join(tmp,'registry.tgz'),archive)
const packed=JSON.parse(execFileSync(process.execPath,[process.env.npm_execpath,'pack','--ignore-scripts','--json','--pack-destination',tmp],{encoding:'utf8'}))[0]
assert.equal(packed.integrity,integrity,'Source pack differs from registry bytes')
execFileSync('tar',['xf','registry.tgz'],{cwd:tmp})
function files(base,prefix=''){
return readdirSync(join(base,prefix)).flatMap(f=>{
const rel=prefix+f, info=lstatSync(join(base,rel))
assert.ok(!info.isSymbolicLink())
return info.isDirectory()?files(base,rel+'/'):[rel]
})}
const matched=files(join(tmp,'package'))
function check(dir){
assert.equal(json(join(dir,'package.json')).dependencies[name],version,dir+' must pin '+version)
const resolved=createRequire(resolve(dir,'package.json')).resolve(name+'/package.json')
const location=realpathSync(join(resolved,'..'))
assert.ok(location.split(/[\\/]/).includes('node_modules'),dir+' resolves a workspace copy')
for(const f of matched)assert.ok(readFileSync(join(tmp,'package',f)).equals(readFileSync(join(location,f))),dir+' differs at '+f)
console.log(dir,'matches registry')
}
check('gallery')
await verifyMotion('.', 'gallery')
const lock=json('gallery/package-lock.json').packages['node_modules/'+name]
assert.equal(lock.resolved,tarball)
assert.equal(lock.integrity,integrity)
assert.equal(lock.version,version)
assert.deepEqual(catalog.map(c=>c.name).sort(),Object.keys(published.exports).filter(k=>k.endsWith('.svelte')).map(k=>k.slice(2,-7)).sort())
const galleryOnly=process.argv.includes('--gallery-only')
if(galleryOnly){
 const config=readFileSync('gallery/vite.config.js','utf8')
 assert.ok(!config.includes(name)&&!config.includes('alias'),'Gallery must resolve through npm')
 assert.ok(readFileSync('gallery/Preview.svelte','utf8').includes("from '@openrollclient/ui'"))
 console.log('Gallery verified. Game integration requires the full verify:release command.')
 process.exit(0)
}
assert.ok(process.env.ORC_ROOT,'Provide ORC_ROOT for the game checkout')
const front=join(process.env.ORC_ROOT,'front')
check(front)
const bun=readFileSync(join(process.env.ORC_ROOT,'bun.lock'),'utf8')
assert.ok(bun.split('\n').some(line=>line.includes('"'+name+'@'+version+'"')&&line.includes(integrity)),'Game bun.lock differs')
const imports=[]
for(const dir of [front,resolve('gallery')]){
const vite=join(dir,existsSync(join(dir,'vite.config.ts'))?'vite.config.ts':'vite.config.js')
assert.ok(!readFileSync(vite,'utf8').includes(name),'Check for UI aliases in '+vite)
}
const scan=dir=>{for(const ent of readdirSync(dir,{withFileTypes:true})){
const path=join(dir,ent.name)
if(ent.isDirectory())scan(path)
else if(/\.(svelte|ts|js)$/.test(path)&&!/(fixture|\.spec\.|\.test\.)/i.test(path)&&/from\s+['"]@openrollclient\/ui(?:['"]|\/)/.test(readFileSync(path,'utf8')))imports.push(path)
}}
scan(join(front,'src'))
assert.ok(imports.length,'No game consumers')
console.log(imports.length,'game consumers')
