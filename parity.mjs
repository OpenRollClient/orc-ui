import {verifyQuickMenu} from './menu-check.mjs'
import {captureWheels,captureCases} from './wheel-parity.mjs'
import {capturePopovers} from './popover-parity.mjs'
import {radialCases} from './radial-parity.mjs'
import {gameInputHost,deckCases,captureDeck} from './deck-parity.mjs'
import {captureScenes} from './scene-parity.mjs'
import {verifyBackgroundSources} from './background-sources.mjs'
import {build,preview} from 'vite'
import {svelte} from '@sveltejs/vite-plugin-svelte'
import {chromium} from 'playwright'
import {PNG} from 'pngjs'
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync,cpSync,mkdtempSync,existsSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {createHash} from 'node:crypto'
import {gameRoles} from './card-roles.mjs'
import {catalog,presentation,cardIcons} from './gallery/catalog.js'
const root=process.env.ORC_FRONT_SRC
assert.ok(root,'Set ORC_FRONT_SRC to the original game front/src directory')
const output=resolve(process.env.EVIDENCE_DIR||'../ui-evidence')
mkdirSync(output,{recursive:true})
const pkg=JSON.parse(readFileSync('gallery/node_modules/@openrollclient/ui/package.json'))
const canonical='lib/orc/components/ui'
verifyBackgroundSources(root)
const sha=b=>createHash('sha256').update(b).digest('hex')
const skip=new Set('UIPanel UIDial UIPolarInput UITintWheel UIColorRail UIBranchTree UITreeNode Logo ORCardBrand UISecret UIQuickMenu UIItemShelf UIStepper UIListItem UITabButton UIItemTabButton UIDeckTile UIMicroSubmenu MediaBackground BlurUpImage UIWindow UIMenu UIContextMenu UIInput UIRadialInput CardTypeIcon'.split(' '))
const fixtures=catalog.filter(c=>(c.group!=='Composites'||['ORCLog','ORCVitals','ORCTurnOrder','ORCMinimap','ORCResourceCounter','ORCRarityFrame'].includes(c.name))&&c.group!=='Selection'&&c.group!=='Composition'&&!c.card&&!['ORCardThumb','ORCardGlossary','ORCardNotation','ORCGlossaryTip','ORCardCreatureBadges'].includes(c.name)&&!skip.has(c.name))
const seen=new Set()
for(const rarity of [0,1024,2048,8192,16384,32768,17408,40960])add('ORCRarityFrame',{rarity})
function add(name,props){fixtures.push({...catalog.find(c=>c.name===name),props})}
for(let appearance=0;appearance<3;appearance++)for(let intent=0;intent<4;intent++)for(let density=0;density<3;density++)add('UIButton',{appearance,intent,density})
for(let props of [{disabled:true},{disabled:true,focusableWhenDisabled:true},{loading:true},{flags:4}])add('UIButton',props)
for(const clip of [0,1,2,3,4,5])add('UIButton',{flags:4,clip})
for(const props of [{pressed:1},{flags:2},{flags:2,disabled:true,focusableWhenDisabled:true}])add('UIButton',props)
for(const density of [0,1]){
 for(const [kind,value] of [[0,'Rowan'],[1,'Wizard'],[3,'rowan@example.org'],[4,'Moonstone'],[5,'42'],[6,'1d20 + 3'],[7,'2026-12-18'],[8,'12:30'],[9,'#4b78aa']]){
  add('UIInput',{density,kind,value,label:'Character'})
 }
 for(const flags of [1,2,4,64])add('UIInput',{density,flags,value:'Rowan',label:'Name'})
}
for(let tone=0;tone<6;tone++)for(const segments of [0,8])add('UIMeter',{label:'Health',tone,value:22,max:100,segments})
for(let variant=0;variant<6;variant++)for(let value of [1,2])fixtures.push({name:'UIItemGroup',props:{variant,value},body:'<UIItem data="a" flag={1}>Scout</UIItem><UIItem data="b" flag={2}>Guide</UIItem>',extra:''})
for(const cut of [0,1,2])for(const density of [0,1])for(const tone of [0,1,2,3,4,5])add('UIBadge',{cut,density,tone})
for(const ornament of [0,1,2,3,4,5,6,7,8,9,10])add('UIBadge',{ornament,tone:5})
for(const rarity of [1024,2048,4096,8192,16384,32768])for(const obscured of [0,1])add('UIBadge',{rarity,obscured})
for(const layout of [0,1])add('UIField',{label:'Name',hint:'Character name',layout})
for(const appearance of [0,1])for(const rotate of [0,90,180,270])add('Icon',{name:1,appearance,rotate,label:'Search',size:48})
for(const holder of [0,1,2,3,4])add('UIIconHolder',{name:1,holder,size:64,label:'Search'})
add('ORCGlossaryTip',{term:'Guard',meaning:'Protection against a strike'})
for(const sides of [4,6,8,10,12,20])for(const mode of ['inline','description','cut','counter']){
 add('ORCardNotation',{parts:[{text:'2',sides},{text:'+',sides:0},{text:'3',sides:0}],mode})
}
for(const kind of ['spell','creature','item','class','race','background','trait']){
 for(const horizontal of [false,true])add('ORCardThumb',{kind,horizontal})
}
const glossary=catalog.find(c=>c.name==='ORCardGlossary').props.entries
for(const flags of [0,1])add('ORCardGlossary',{entries:glossary.map(entry=>({...entry,flags}))})
for(const size of [32,80])add('Logo',{size,source:'https://static.openrollclient.com/logonat.webp'})
for(const path of ['','journal'])add('ORCardBrand',{path,source:'https://static.openrollclient.com/logonat.png'})
const mediaNames=['BlurUpImage','MediaBackground']
for(const name of mediaNames){
 const {props}=catalog.find(c=>c.name===name)
 for(const obscured of [false,true])add(name,{...props,obscured})
 for(const kind of [0,1,2,3,4,5,6,7,8])add(name,name==='BlurUpImage'?{src:'',class:props.class,kind}:{image:null,kind})
}
const creature=catalog.find(c=>c.name==='ORCardCreatureBadges').props.card
add('ORCardCreatureBadges',{card:creature})
add('ORCardCreatureBadges',{card:{...creature,showsThreat:false,classes:[{slug:'wizard',label:'Wizard',image:{url:'https://static.openrollclient.com/classes/wizard/portrait-thumb.png'}}]}})
const faces=['ORCardSmall','ORCardHorizontal','ORCardTooltip','ORCardIllustration','ORCardTrait']
for(const name of faces){
 const entry=catalog.find(c=>c.name===name)
 const variants=name==='ORCardIllustration'?['card','tiny','horizontal','tooltip']:['base','alternate']
 for(const variant of variants){
   for(const domain of name==='ORCardTrait'?['trait','race','background']:[undefined]){
     const alternate=variant==='alternate'
     const props={...entry.props,variant,...(domain?{domain,prestige:alternate,requirements:alternate}:{})}
     fixtures.push({...entry,card:presentation(entry,props),props})
   }
 }
}
for(const name of cardIcons)add('CardTypeIcon',{name,size:48})
for(const script of [0,1,2,3])for(const revealed of [0,1])add('UISecret',{text:'Hidden passage',seed:1,script,revealed})
const portrait=catalog.find(c=>c.name==='ORCPortrait').props
for(const down of [0,1])add('ORCPortrait',{...portrait,down})
add('ORCPortrait',{alt:'Unknown',kind:8})
const roster=catalog.find(c=>c.name==='ORCRoster')
for(const expanded of [0,1])for(const selected of ['a','b']){
 add('ORCRoster',{expanded,rows:roster.props.rows.map(row=>({...row,selected:row.key===selected?1:0}))})
}
fixtures.push({...roster,props:{rows:roster.props.rows},extra:''})
add('ORCRoster',{rows:[],emptyLabel:'Party is empty'})
add('ORCStatusIcons',catalog.find(c=>c.name==='ORCStatusIcons').props)
const menus=['UIMenu','UIContextMenu','UIMicroSubmenu']
for(const name of menus){
 const entry=catalog.find(c=>c.name===name)
 fixtures.push({...entry,extra:name==='UIMicroSubmenu'?entry.extra.replace('picked=id;',''):''})
 if(name==='UIMicroSubmenu')fixtures.push({...entry,props:{...entry.props,id:'vertical-menu',vertical:true,open:true,pinned:true},extra:entry.extra.replace('picked=id;','')})
}
const prompts=['steam','steam-2015','xbox','playstation','keyboard']
for(const device of prompts.keys()){
  const input=device===4?'enter':device===3?'face-cross':'face-a'
  const base={device,input,label:'Confirm',size:48}
  for(const flags of [1,2,3,7,11,15])add('UIInputIcon',{...base,flags})
  for(const state of [{disabled:false},{disabled:true},{pressed:true,iconFlags:11}])add('UIInputButton',{...base,...state})
}
const instruments=new Set(['UIRadialInput'])
for(const entry of catalog.filter(c=>instruments.has(c.name))){
  fixtures.push(entry)
  if(entry.name==='UIRadialInput')add(entry.name,{...entry.props,editable:'base',readOnly:false})
}
for(const entry of catalog.filter(c=>['UIListItem','UITabButton','UIItemTabButton','UITreeNode'].includes(c.name))){
  fixtures.push(entry)
  add(entry.name,{...entry.props,selected:entry.name==='UIListItem'?true:entry.props.selected?0:1})
}
for(const selected of [false,true])add('UIListItem',{label:'Journal',selected,disabled:false,current:selected})
const panel=catalog.find(c=>c.name==='UIPanel')
fixtures.push(panel,{...panel,props:{...panel.props,kicker:'3',icon:1},body:'{#snippet action()}<button>Map</button>{/snippet}Travel notes'})
const wheelStart=fixtures.length
const wheel=catalog.find(c=>c.name==='UICardActions')
for(const shape of [6,8])for(const appearance of [0,1,2])fixtures.push({...wheel,props:{...wheel.props,shape,appearance},extra:'onaction={id=>window.lastCardAction=id}'})
const quickStart=fixtures.length
const quickMenu=catalog.find(c=>c.name==='UIQuickMenu')
for(const outside of [1,0])fixtures.push({...quickMenu,props:{...quickMenu.props,outside,focusOnOpen:true}})
const deckStart=fixtures.length
fixtures.push(...deckCases(catalog.find(c=>c.name==='UIDeckTile')))
const radialStart=fixtures.length
fixtures.push(...radialCases(catalog))
const treeStart=fixtures.length
fixtures.push({...catalog.find(c=>c.name==='UIBranchTree'),extra:''})
const talent=catalog.find(c=>c.name==='UICardTalentTree')
fixtures.push({...talent,extra:''})
const tabGroup=catalog.find(c=>c.name==='UITabGroup')
const tabHints=catalog.find(c=>c.name==='UIWindowTabHints')
fixtures.push({...tabGroup,extra:''},tabHints)
const plainWindow=catalog.find(c=>c.name==='UIWindow')
const tabWindow=catalog.find(c=>c.name==='UITabWindow')
for(const flags of [4,6,12,68])fixtures.push({...plainWindow,props:{...plainWindow.props,flags}})
for(const strip of [0,1])fixtures.push({...tabWindow,props:{...tabWindow.props,strip}})
const stepper=catalog.find(c=>c.name==='UIStepper')
for(const value of [0,4,10])fixtures.push({...stepper,props:{...stepper.props,value,step:3},extra:'onchange={value=>window.stepChange=value}'})
fixtures.push({...stepper,extra:'onrequest={value=>window.stepRequest=value}',body:'{#snippet beforeValue()}<span>×</span>{/snippet}{#snippet afterValue()}<span>units</span>{/snippet}'})
const popStart=fixtures.length
const popover=catalog.find(c=>c.name==='UICardActionPopover')
for(const actions of [popover.props.actions,popover.props.actions.slice(0,1)]){
 fixtures.push({...popover,props:{...popover.props,actions,id:'journal-'+actions.length},extra:'onaction={id=>window.lastCardAction=id}'})
}
const sceneStart=fixtures.length
const slideshow=catalog.find(c=>c.name==='BackgroundSlideshow')
for(const scene of slideshow.props.videos)fixtures.push({...slideshow,props:{...slideshow.props,scene}})
const heights=fixtures.map((c,index)=>(index>=radialStart||c.name==='UIQuickMenu'||c.name===slideshow.name||menus.includes(c.name)||faces.includes(c.name)||instruments.has(c.name)||mediaNames.includes(c.name)||['ORCardThumb','ORCardCreatureBadges'].includes(c.name))?432:['UIPanel','UICardActions','UIDeckTile','ORCRoster','ORCardGlossary'].includes(c.name)?288:c.name==='UITreeNode'?288:144)
const offsets=[0]
for(const height of heights)offsets.push(offsets.at(-1)+height)
const tags=fixtures.map((c,i)=>{
const {name,body,props}=c
const extra=name==='UIInput'?'':c.extra
const slot=name==='ORCRarityFrame'?'Moonstone':body||''
for(const tag of [name,...Array.from(slot.matchAll(/<([A-Z]\w*)/g),m=>m[1])])seen.add(tag)
let text='<'+name+' {...'+JSON.stringify(props)+'} '+extra+'>'+slot+'</'+name+'>'
if(name==='UICardTalentTree')text='<div style="width:min(100%,54rem);height:25rem;container-type:inline-size"><UICardTalentTree {...talentProps} bind:selected={talentProps.selected}>'+slot.replaceAll('props.','talentProps.')+'</UICardTalentTree></div>'
if(name==='UIBranchTree')text='<div style="width:min(100%,48rem);--tree-height:24rem">'+text+'</div>'
if(i>=radialStart&&i<treeStart)text='<div class="instrument">'+text+'</div>'
if(name==='UIDeckTile')text='<div style="width:min(100%,18rem)">'+text+'</div>'
if(name==='ORCardThumb')text='<div style="width:min(100%,'+(props.horizontal?420:240)+'px)">'+text+'</div>'
if(mediaNames.includes(name))text='<div style="position:relative;isolation:isolate;width:min(100%,240px);aspect-ratio:3/4;overflow:hidden">'+text+'</div>'
if(name==='ORCardCreatureBadges')text='<div style="width:min(100%,280px)"><orc-creature-card><orc-creature-face><orc-creature-art><MediaBackground image={{url:"https://static.openrollclient.com/creatures/ghoul/portrait.png"}} alt="Ghoul" kind={1}/></orc-creature-art><orc-creature-shade aria-hidden="true"></orc-creature-shade><orc-creature-vignette aria-hidden="true"><UINineSlice source="var(--orc-creature-material)" slice={128} width="1.55em"/></orc-creature-vignette>'+text+'</orc-creature-face></orc-creature-card></div>'
if(name==='ORCardBrand')text='<div style="position:relative;width:min(100%,420px);height:5em;font-size:clamp(12px,3.5cqw,16px);background:var(--orc-ability-paper-texture) center/cover">'+text+'</div>'
if(name==='ORCardGlossary')text='<div style="width:min(100%,600px);padding:1em;font-size:clamp(12px,3.5cqw,18px);background:var(--orc-ability-paper-texture) center/cover">'+text+'</div>'
if(name==='ORCardNotation')text='<div style="font-size:1px;width:280px">'+text+'</div>'
if(faces.includes(name)){
 const alternate=props.variant==='alternate'
 const width=props.variant==='horizontal'?420:c.width
 const attrs=name==='ORCardTrait'?'domain="'+props.domain+'"':name==='ORCardIllustration'?'kind="item" variant="'+props.variant+'"':'kind="item"'
 const size=name==='ORCardSmall'&&alternate?'large':name==='ORCardHorizontal'&&alternate?'compact':''
 const card={...c.card,prestige:alternate,requirements:alternate,view:{...props,artists:alternate?'Studio':''}}
 const entity=name==='ORCardIllustration'?'':'entity={face.entity}'
 text='{#each [present('+JSON.stringify(card)+')] as face}<div style="width:min(100%,'+width+'px)"><'+name+' '+entity+' view={face.view} '+attrs+' '+size+' /></div>{/each}'
}
if(name==='UIVeil')text='<span>Expedition journal</span>'+text
if(name.startsWith('UIWindow'))text='<ui-window class="embedded">'+text+'</ui-window>'
if(!faces.includes(name)&&(instruments.has(name)||extra.includes('props.'))){
  text='{#each ['+JSON.stringify(props)+'] as props}<div class="instrument"><'+name+' {...props} '+extra+' /></div>{/each}'
}
if(name==='UICardActionPopover')text='<button type="button" style="anchor-name:--card-actions-'+props.id+'" popovertarget="'+props.id+'">Actions</button>'+text
if(name==='UITabGroup')text='<div id="tab-group" style="width:min(100%,38rem)"><UITabGroup {...'+JSON.stringify(props)+'} selected={selectedTab} onSelect={id=>selectedTab=id}/></div>'
if(name==='UIWindowTabHints')text='<div id="tab-hints" style="display:flex;align-items:center;justify-content:center;gap:1rem"><UIWindowTabHints {...'+JSON.stringify(props)+'} '+extra+'>'+slot+'</UIWindowTabHints></div>'
if(name==='UIQuickMenu'){
 const menuProps={...props}
 delete menuProps.title
 delete menuProps.open
 text='<div style="position:relative;width:min(90%,22rem);height:22rem">'+
   '<button id="reopen" hidden={quickOpen} onclick={()=>quickOpen=true}>Open menu</button>'+
   '<UIQuickMenu {...'+JSON.stringify(menuProps)+'} title={quickTitle} open={quickOpen} onDismiss={()=>quickOpen=false}>'+
   slot.replaceAll('props.title','quickTitle')+'</UIQuickMenu></div>'
}
if(name==='UIPanel')text='<div style="width:min(100%,32rem);height:14rem">'+text+'</div>'
if(name==='UIWindow'){
  const active='windowsOpen['+props.flags+']'
  const close='()=>'+active+'=false'
  text='<div id="window-'+props.flags+'" style="width:min(100%,42rem);height:24rem">{#if '+active+'}<UIWindow {...'+JSON.stringify(props)+'} onDismiss={'+close+'}>'+slot.replace('()=>open=false',close)+'</UIWindow>{:else}<UIButton onclick={()=>'+active+'=true}>Reopen window</UIButton>{/if}</div>'
}
if(name==='UITabWindow'){
  const active='windowTabs['+props.strip+']'
  text='<div id="tab-window-'+props.strip+'" style="width:min(100%,42rem);height:24rem"><UITabWindow {...'+JSON.stringify(props)+'} selected={'+active+'} onSelect={id=>'+active+'=id}>'+slot.replace('props.selected',active)+'</UITabWindow></div>'
}
if(name==='UIListItem'&&props.current!==undefined){
  seen.add('UIList')
  text='<UIList semantic><li>'+text+'</li></UIList>'
}
if(name==='UITreeNode')text='<ui-tree style="height:8rem;width:100%">'+text+'</ui-tree>'
return '<section style="height:'+heights[i]+'px" data-case="'+i+'">'+text+'</section>'
})
const css='.instrument{width:min(100%,320px)}section[data-case]{display:grid;place-items:center;position:relative;isolation:isolate;overflow:hidden;transform:translateZ(0);height:144px;width:100%;background:var(--color-surface);padding:16px;container-type:inline-size}section[data-case]>ui-window{position:relative;width:100%;height:auto}body{margin:0}*,*::before,*::after{caret-color:transparent!important;transition:none!important;animation:none!important}'
const evidence=[]
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'chrome'}:{}),args:['--disable-gpu','--force-color-profile=srgb','--disable-skia-runtime-opts']})
try{
for(const base of [true,false]){
 const label=base?'game':'package'
 const dir=mkdtempSync(resolve('gallery/.parity-'))
 const imports=[...seen].map(name=>{
 const path=name==='ORCGlossaryTip'?'orc/glossary/ORCGlossaryTip.svelte':pkg.exports['./'+name+'.svelte'].slice(6).replace(/^composites\//,'orc/')
 const prefix=(path.startsWith('base/')||path.startsWith('orc/'))?'lib/orc/components/':canonical+'/'
 if(base)assert.ok(existsSync(join(root,prefix,path)),path)
 return 'import '+name+' from "'+(base?'#'+prefix+path:'@openrollclient/ui/'+name+'.svelte')+'"'
 }).join('\n')
 const presenter=base?`import {EItemTaxonomyFlags,EItemSlotFlags} from '@openrollclient/core/items/flags'
 import {EAbilityExtraFlags} from '@openrollclient/core/abilities/flags'
 function present({kind,view,prestige,requirements}){
   const entity=kind==='item'?{type:EItemTaxonomyFlags.Weapon,flags_slots:EItemSlotFlags.MainHand,price:15}:
     {flags_extra:prestige?EAbilityExtraFlags.Prestige:0,criteria_usage:requirements?[{}]:[]}
   return {entity,view:{name:view.name,flavor:view.flavor,artists:view.artists,nameMasked:false,
     desc:{text:view.description,obscured:false},image:view.art?{url:view.art}:undefined,has:()=>true}}
 }`:`import {defineCard} from '@openrollclient/ui'
 function present(data){const entity=defineCard(data);return {entity,view:entity.view}}`
 const creatureStyle=base?'#lib/orc/components/ui/orcard/creature.css':'../node_modules/@openrollclient/ui/lib/orcard/creature.css'
 writeFileSync(join(dir,'roles.css'),base?gameRoles(root):readFileSync('gallery/card-roles.css'))
 const containedStyle=base?'#lib/orc/components/ui/orcard/contained.css':'../node_modules/@openrollclient/ui/lib/orcard/contained.css'
 const objectStyle=base?'#lib/orc/components/ui/orcard/object.css':'../node_modules/@openrollclient/ui/lib/orcard/object.css'
 const treeStyle=base?'#lib/orc/components/ui/tree/tree.css':'../node_modules/@openrollclient/ui/lib/tree/tree.css'
 const windowStyle=base?'#lib/orc/components/ui/window/window.css':'@openrollclient/ui/window.css'
 writeFileSync(join(dir,'App.svelte'),'<script>\n'+imports+'\nlet quickOpen=$state(true)\nlet quickTitle=$state("OpenRollClient")\nlet windowsOpen=$state({4:true,6:true,12:true,68:true})\nlet windowTabs=$state([1,1])\nlet selectedTab=$state(1)\nconst tabs=["Map","Journal","Party"]\nlet tabIndex=$state(1)\nif(location.search==="?deck")window.stepTab=direction=>tabIndex=(tabIndex+direction+tabs.length)%tabs.length\nlet talentProps=$state('+JSON.stringify(talent.props)+')\nimport "./roles.css"\n'+presenter+'\nimport "'+creatureStyle+'"\nimport "'+containedStyle+'"\nimport "'+objectStyle+'"\nimport "'+treeStyle+'"\nimport "'+windowStyle+'"\n</script>\n'+'{#if location.search==="?scenes"}<BackgroundSlideshow {...'+JSON.stringify(base?{overlayOpacity:0.5}:slideshow.props)+'}/>{:else if location.search==="?deck"}'+tags.slice(deckStart,popStart).join('')+'{:else if location.search==="?actions"}'+tags.slice(popStart,sceneStart).join('')+'{:else if location.search.startsWith("?wheel=")}'+tags.slice(wheelStart,quickStart).map((tag,i)=>'{#if location.search==="?wheel='+i+'"}'+tag+'{/if}').join('')+'{:else if location.search.startsWith("?quick=")}'+tags.slice(quickStart,deckStart).map((tag,i)=>'{#if location.search==="?quick='+i+'"}'+tag+'{/if}').join('')+'{:else}'+tags.slice(0,wheelStart).join('')+'{/if}')
 writeFileSync(join(dir,'index.html'),'<html data-theme="orc-dark"><body><div id="app"></div><script type="module" src="./main.js"></script></body></html>')
 writeFileSync(join(dir,'main.js'),"import '@openrollclient/ui/orc.css';"+"import {mount} from 'svelte';import '@openrollclient/ui/theme.css';import App from './App.svelte';"+(base?gameInputHost.replace('TAB_BINDINGS',JSON.stringify(tabHints.props.bindings)):"import {configureOrcAssets} from '@openrollclient/ui/orc';import {installCardArt} from '../card-assets.js';configureOrcAssets();installCardArt();")+"mount(App,{target:document.querySelector('#app')})")
 cpSync('gallery/public/orc.png',join(dir,'public','orc.png'))
 if(base){
   const source=process.env.ORC_FRONT_STATIC||resolve(root,'../static')
   const inventory=JSON.parse(readFileSync('gallery/public/ui-assets.json')).assets
   const paper='board/book/paper-y.webp'
   const paperFile=join(source,paper)
   const digest=sha(readFileSync(paperFile))
   assert.equal(inventory['card-media/paper-y-'+digest.slice(0,16)+'.webp'].sha256,digest)
   cpSync(paperFile,join(dir,'public',paper))
   for(const sides of [4,6,8,10,12,20]){
     const art=readFileSync(join(root,'lib/orc/ui/media/orcard/dice/d'+sides+'.webp'))
     assert.equal(inventory['card-media/d'+sides+'-'+sha(art).slice(0,16)+'.webp'].sha256,sha(art))
   }
   for(const slug of prompts){
     const bundle=JSON.parse(readFileSync(join(root,'lib/generated/input-prompts',slug+'.json')))
     assert.deepEqual(bundle,JSON.parse(readFileSync('gallery/node_modules/@openrollclient/ui/lib/input-prompt/'+slug+'.json')))
     for(const layer of [bundle.containers,bundle.glyphs]){
       const key='input-prompts/painted-obsidian/'+slug+'/'+layer.meta.image
       const file=join(source,key)
       assert.equal(sha(readFileSync(file)),inventory[key].sha256,key)
       cpSync(file,join(dir,'public',key))
     }
   }
   const atlasRoot='game-icons/atlases'
   const manifest=JSON.parse(readFileSync(join(root,'lib/generated/game-icons/manifest.json')))
   for(const {variants} of manifest.atlases)for(const {image} of variants){
     assert.match(image,/^[a-z0-9-]+\.webp$/)
     const file=join(source,atlasRoot,image)
     assert.ok(image.endsWith(sha(readFileSync(file)).slice(0,12)+'.webp'),image)
     cpSync(file,join(dir,'public',atlasRoot,image))
   }
 }
 writeFileSync(join(dir,'paths.js'),"export const resolve=()=> '/'")
 writeFileSync(join(dir,'environment.js'),"export const browser=true;export const PUBLIC_STATIC_BASE_URL='https://static.openrollclient.com'")
 writeFileSync(join(dir,'navigation.js'),"import {onDestroy} from 'svelte';export function onNavigate(callback){const listener=e=>callback(e.detail);window.addEventListener('hostnavigate',listener);onDestroy(()=>window.removeEventListener('hostnavigate',listener))}")
 // Keep the real path resolver without booting the game's route registry.
 if(base){
   const navigate=readFileSync(join(root,'lib/orc/navigation/navigate.ts'),'utf8')
   const href=navigate.match(/export function toHref\([^]*?\n\}/)?.[0]
   assert.ok(href)
   writeFileSync(join(dir,'href.ts'),"import {resolve} from '$app/paths'\n"+href)
 }
 if(base){
   const service=readFileSync(join(root,'lib/orc/board/input/service.svelte.ts'),'utf8')
   const chrome=service.match(/^export const ORC_INPUT_CHROME = ['"]chrome['"]/m)
   assert.ok(chrome,'Original input chrome marker missing')
   writeFileSync(join(dir,'chrome.ts'),chrome[0])
 }
 const config={root:dir,configFile:false,plugins:[svelte({configFile:false})],logLevel:'error',resolve:{dedupe:['svelte','@openrollclient/tweens','@openrollclient/flags'],alias:base?{'#lib/orc/board/input/service.svelte.js':join(dir,'chrome.ts'),'#lib/orc/navigation/navigate.js':join(dir,'href.ts'),'@openrollclient/core/creatures/flags':resolve(root,'core/creatures/flags/index.ts'),'@openrollclient/core/shared/flags':resolve(root,'core/shared/flags/index.ts'),'@openrollclient/core/navigation/types':resolve(root,'core/navigation/types/index.ts'),'@openrollclient/core/input/service/drag-observer':resolve(root,'core/input/service/drag-observer.ts'),'@openrollclient/core/input/service/channel':resolve(root,'core/input/service/channel.ts'),'@openrollclient/core/input/machine':resolve(root,'core/input/machine/index.ts'),'@openrollclient/core/input/resolve':resolve(root,'core/input/resolve/index.ts'),'@openrollclient/core/input/types':resolve(root,'core/input/types/index.ts'),'@openrollclient/core/input':resolve(root,'core/input/resolve/index.ts'),'$app/navigation':join(dir,'navigation.js'),'$app/env/public':join(dir,'environment.js'),'$app/env':join(dir,'environment.js'),'$app/paths':join(dir,'paths.js'),'@openrollclient/flags/core':resolve(root,'flags/core.ts'),'@openrollclient/flags':resolve(root,'flags/flags.ts'),'@openrollclient/core':resolve(root,'core'),'#lib':resolve(root,'lib').replaceAll('\\','/')}:{}},preview:{host:'127.0.0.1'}}
 await build(config)
 const server=await preview(config)
 try{
 const popovers=await capturePopovers(browser,server.resolvedUrls.local[0],css,sceneStart-popStart)
 const frames=await captureScenes(browser,server.resolvedUrls.local[0],root,base,css)
 const wheels=await captureWheels(browser,server.resolvedUrls.local[0],css,quickStart-wheelStart)
 const quick=await captureCases(browser,server.resolvedUrls.local[0],css,deckStart-quickStart,'quick',432,verifyQuickMenu)
 const deck=await captureDeck(browser,server.resolvedUrls.local[0],css,offsets[popStart]-offsets[deckStart])
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(server.resolvedUrls.local[0],{timeout:60000})
 const promptCount=fixtures.filter(c=>['UIInputIcon','UIInputButton'].includes(c.name)).length
 await page.waitForFunction(n=>document.querySelectorAll('section[data-case] ui-input-icon[data-ready="1"][data-failed="0"]').length===n,promptCount,{timeout:20000})
 await page.addStyleTag({content:css})
       // Exercise the same skin switch for the first capture as for later ones.
       await page.evaluate(async()=>{
         document.documentElement.dataset.uiPalette='lagoon'
         document.body.getBoundingClientRect()
         await document.fonts.ready
         await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
       })
 await page.evaluate(()=>document.fonts.ready)
 await page.locator('ui-icon[data-atlas]').first().evaluate(el=>el.scrollIntoView()).catch(()=>{})
 await page.evaluate(async()=>{for(const el of document.querySelectorAll('ui-icon[data-atlas]')){el.scrollIntoView();await new Promise(r=>requestAnimationFrame(r))}window.scrollTo(0,0)})
 await page.evaluate(()=>{
   document.querySelector('section[data-case] ui-menu button').click()
   document.querySelector('section[data-case] ui-context button').click()
 })
 await page.waitForFunction(()=>document.querySelectorAll('#vertical-menu button').length===3)
 await page.waitForFunction(()=>document.querySelectorAll('ui-menu-list [role=menuitem]').length===4)
 assert.deepEqual(errors,[])
 assert.equal(await page.locator('section[data-case]').count(),wheelStart)
 for(const width of [360,880])for(const palette of ['orc-dark','crimson','lagoon']){
 await page.setViewportSize({width,height:780})
 await page.evaluate(value=>{document.documentElement.dataset.uiPalette=value},palette)
 await page.evaluate(()=>Promise.all([...document.fonts].filter(f=>f.status==='loading').map(f=>f.loaded)))
 await page.evaluate(async()=>{document.body.getBoundingClientRect();await document.fonts.ready})
 await page.evaluate(async()=>{
   const styles=getComputedStyle(document.documentElement)
   await Promise.all(['--orc-ability-paper-texture','--orc-ability-paper-tear'].map(async key=>{
     const url=styles.getPropertyValue(key).match(/url\(["']?([^"')]+)/)?.[1]
     if(!url)throw Error('Missing card asset '+key)
     const image=new Image()
     image.src=url
     await image.decode()
   }))
 })
 await page.evaluate(()=>{for(const img of document.images)img.loading='eager'})
 await page.waitForFunction(()=>[...document.querySelectorAll('ui-media img')].every(el=>el.closest('ui-media').dataset.image==='1')&&document.querySelector('img[alt="OpenRollClient"].opacity-100'),null,{timeout:15000})
 const marker=page.locator('orc-world-nameplate ui-icon')
 await marker.scrollIntoViewIfNeeded()
 await page.waitForFunction(el=>el.dataset.atlasReady==='1',await marker.elementHandle(),{timeout:7000})
 const cardIcon=page.locator('section[data-case="'+fixtures.findIndex(c=>c.name==='ORCardIcon')+'"] ui-icon')
 await cardIcon.scrollIntoViewIfNeeded({timeout:5000})
 await page.waitForFunction(el=>el.dataset.atlasReady==='1'||el.dataset.source==='glyph',await cardIcon.elementHandle(),{timeout:7000})
 await page.evaluate(()=>window.scrollTo(0,0))
 const suffix=palette+'-'+width+'.png'
 await page.evaluate(async()=>{
   const images=[...document.images]
   for(const image of images)image.loading='eager'
   await Promise.race([
     Promise.all(images.map(image=>image.decode().catch(()=>{throw Error('Failed image '+image.src.slice(0,140)+' in '+image.closest('section')?.dataset.case)}))),
     new Promise((_,reject)=>setTimeout(()=>reject(new Error('Image decode timed out')),15000))
   ])
 })
 assert.equal(await page.locator('orc-card-notation ui-icon img').count(),fixtures.filter(c=>c.name==='ORCardNotation').length)
 await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
 // Capture the viewport in strips so lazy artwork stays painted during capture.
 const stripHeight=144*15
 const combined=new PNG({width,height:offsets.at(-1)})
 await page.setViewportSize({width,height:stripHeight})
 for(let top=0;top<offsets[wheelStart];top+=stripHeight){
   const offset=await page.evaluate(y=>{window.scrollTo(0,y);return window.scrollY},top)
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
   await page.waitForFunction(()=>[...document.querySelectorAll('ui-icon[data-atlas]')].every(icon=>{
     const box=icon.getBoundingClientRect()
     const visible=box.width>0 && box.height>0 && box.bottom>0 && box.top<innerHeight && box.right>0 && box.left<innerWidth
     return !visible || icon.dataset.atlasReady==='1'
   }),null,{timeout:10000})
   const strip=PNG.sync.read(await page.screenshot({animations:'disabled'}))
   const count=Math.min(stripHeight,offsets[wheelStart]-top)
   PNG.bitblt(strip,combined,0,top-offset,width,count,0,top)
 }
 for(let i=wheelStart;i<quickStart;i++){
   const frame=wheels.get([width,palette,i-wheelStart].join())
   assert.equal(frame.height,heights[i])
   PNG.bitblt(frame,combined,0,0,width,heights[i],0,offsets[i])
 }
 for(let i=quickStart;i<deckStart;i++){
   const frame=quick.get([width,palette,i-quickStart].join())
   PNG.bitblt(frame,combined,0,0,width,heights[i],0,offsets[i])
 }
 PNG.bitblt(deck.get([width,palette].join()),combined,0,0,width,offsets[popStart]-offsets[deckStart],0,offsets[deckStart])
 for(let i=popStart;i<sceneStart;i++){
   PNG.bitblt(popovers.get([width,palette,i-popStart].join()),combined,0,0,width,heights[i],0,offsets[i])
 }
 for(let i=sceneStart;i<fixtures.length;i++){
   const frame=frames.get([width,palette,i-sceneStart].join())
   PNG.bitblt(frame,combined,0,0,width,heights[i],0,offsets[i])
 }
 const image=PNG.sync.write(combined)
 writeFileSync(join(output,label+'-'+suffix),image)
 if(base)continue
 const ref=PNG.sync.read(readFileSync(join(output,'game-'+suffix))),actual=PNG.sync.read(image)
 assert.equal(ref.height,actual.height)
 assert.equal(ref.height,offsets.at(-1))
 for(let i=0;i<fixtures.length;i++){
 const begin=width*offsets[i]*4,end=width*offsets[i+1]*4
 const a=actual.data.subarray(begin,end),b=ref.data.subarray(begin,end)
 assert.ok(b.some((value,j)=>value!==b[j%4]), fixtures[i].name+' is blank')
 let changed=0
 for(let j=0;j<b.length;j+=4)if(a.readUInt32LE(j)!==b.readUInt32LE(j))changed++
 evidence.push({height:heights[i],name:fixtures[i].name,props:fixtures[i].props,width,palette,changed,game:sha(b),package:sha(a)})
 }
 }
 console.log(label,fixtures.length,'cases x 6')
 await page.close()
 }finally{await server.close()}
}
}finally{await browser.close()}
writeFileSync(join(output,'parity.json'),JSON.stringify(evidence,null,2))
const failed=evidence.filter(e=>e.changed)
console.log(evidence.length,'compared',failed.length,'different',Array.from(new Set(failed.map(e=>e.name))))
assert.equal(failed.length,0)
