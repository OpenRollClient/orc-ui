import {defineCard,EUiIconName} from '@openrollclient/ui'
import {orcPortrait} from '@openrollclient/ui/orc'
const base={notation:[],defense:'',school:null,rarity:null,effects:[],equipment:null,shape:null,range:'',handling:[],action:null,category:'',price:'',currency:'gp',weight:'',weightUnit:'lb',counter:null}
const theme={outline:{border:'border-amber-500',text:'text-amber-500'},corner:{bg:'bg-amber-700',clip:'',icon:'',text:'',masked:false},banner:{text:'',masked:false},chips:[]}
function magic(slug,name,description,school,range,dice){
 return defineCard({kind:'spell',theme,view:{name,description,art:orcPortrait('spells/'+slug)},facts:{...base,school:{key:school.toLowerCase(),label:school},range,notation:dice?[{text:dice,sides:0}]:[]},damage:dice?[dice]:[]})
}
export const spell=magic('fireball','Fireball','A bright streak flashes to a point you choose and blossoms into flame.','Evocation','150 ft','8d6')
export const hand=[magic('magic-missile','Magic Missile','Three glowing darts streak toward their targets.','Evocation','120 ft','3d4 + 3'),magic('shield','Shield','An invisible barrier of force protects you.','Abjuration','Self',''),magic('acid-arrow','Acid Arrow','A green arrow streaks toward the target.','Evocation','90 ft','4d4')]
const stat=(key,label,text,icon)=>({key,label,text,icon,accessible:label+' '+text,unit:'',flags:0})
const I=EUiIconName
export const creature=defineCard({kind:'creature',theme,view:{name:'Ghoul',description:'A restless hunger drives it through the night.',art:orcPortrait('creatures/ghoul')},creature:{frame:'undead',outline:'var(--color-stroke)',kind:{...stat('kind','Kind','Undead',I.Undead),frame:'undead'},size:stat('size','Size','Medium',I.Humanoid),threat:stat('threat','Threat','1',I.Undead),showsThreat:true,classes:[],defenses:[stat('ac','AC','12',I.Shield),stat('hp','HP','22',I.Health)],attributes:['STR','DEX','CON','INT','WIS','CHA'].map((label,i)=>stat(label,label,['13','15','10','7','10','6'][i],I.Humanoid))}})
export const items=['longsword','dagger'].map((slug,index)=>({slug,name:index?'Dagger':'Longsword',entity:defineCard({kind:'item',theme,view:{name:index?'Dagger':'Longsword',description:index?'A light blade, balanced for throwing.':'A versatile blade with a straight, double-edged point.',art:orcPortrait('items/'+slug)},facts:{...base,category:'Weapon',rarity:{key:'common',label:'Common'},price:index?'2':'15',weight:index?'1':'3',notation:[{text:index?'1d4':'1d8',sides:0}],effects:[{key:index?'piercing':'slashing',label:index?'Piercing':'Slashing'}]}})}))
export const item=items[0].entity
export const samples=[spell,creature,item].map(card=>({...card,view:{...card.view,image:{url:card.view.image.url.replace('/portrait.png','/portrait-thumb.png')}}}))
export const feels=['dawn','noon','red-moon-night'].map((key,i)=>{const label=['Dawn','Noon','Red moon'][i];return {slug:'mood.time.'+key,name:{en:label},entity:defineCard({kind:'feel',theme,view:{name:label,description:'Time of day'}})}})
