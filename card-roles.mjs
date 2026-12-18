import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs'
import assert from 'node:assert/strict'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {outlines} from './gallery/catalog.js'

export function renderRoles(roles){
 const file=resolve('.roles-'+process.pid+'.css')
 const classes=Object.values(roles).flatMap(role=>[role.border,role.text]).sort()
 assert.ok(classes.every(c=>/^(border|text)-[a-z]+-\d+(\/\d+)?$/.test(c)))
 try{
   writeFileSync(file,'@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css" source(none);\n@source inline("'+classes.join(' ')+'");\n')
   return execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i',file,'--minify'],{encoding:'utf8'}).replaceAll('\r','')
 }finally{unlinkSync(file)}
}
export function gameRoles(root){
 const source=readFileSync(join(root,'lib/orc/components/ui/orcard/meta.ts'),'utf8')
 const block=source.split('export const DOMAIN_OUTLINE:')[1].split('\n}')[0]
 const roles=Object.fromEntries([...block.matchAll(/(\w+): \{ border: '([^']+)', text: '([^']+)' \}/g)].map(([,key,border,text])=>[key,{border,text}]))
 assert.deepEqual(roles,outlines,'Projected card outlines changed')
 return renderRoles(roles)
}
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const css=renderRoles(outlines)
 if(process.argv.includes('--write'))writeFileSync('gallery/card-roles.css',css)
 else assert.equal(readFileSync('gallery/card-roles.css','utf8').replaceAll('\r',''),css)
}
