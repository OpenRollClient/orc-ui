import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const root=process.env.ORC_ROOT
assert.ok(root,'Set ORC_ROOT to a dedicated game build checkout')
const run=(cmd,...args)=>execFileSync(cmd,args,{cwd:root,stdio:'inherit'})
const [mode,...extra]=process.argv.slice(2)
assert.ok(!extra.length && ['--preview','--generate'].includes(mode),'Use --preview or --generate')
const ogt=resolve(root,'tools/bin/ogt')
run('make','build:static:thumbnails')
if(mode==='--generate'){
  run(ogt,'build','game-icon-atlases','--root','.')
  run(ogt,'build','input-atlases','--root','.')
  run('make','build:static:thumbnails:write')
}
run('make','validate:static:thumbnails')
run('make','validate:static:integrity')
execFileSync(process.execPath,['assets.mjs',...(mode==='--generate'?['--sync']:[])],{
  cwd:fileURLToPath(new URL('.',import.meta.url)),stdio:'inherit',
  env:{...process.env,ORC_FRONT:resolve(root,'front')}
})
