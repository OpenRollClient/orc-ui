import type {IOrcCardTheme,IOrcGlossaryEntry} from './variants'
import type {ICreatureCardData} from './creature'
import type {IOrcCardView} from './view'
import {EOrcRevealFlags} from './reveal'
import {scrambleText} from '../secret/obfuscation'

export interface ICardNotationPart {text:string;sides:number}
export interface ICardFactMark {key:string;label:string}
export interface IObjectPresentation {
  notation:readonly ICardNotationPart[]
  defense:string
  school:ICardFactMark|null
  rarity:ICardFactMark|null
  effects:readonly ICardFactMark[]
  equipment:ICardFactMark|null
  shape:ICardFactMark|null
  range:string
  handling:string[]
  action:{key:string;count:number;label:string}|null
  category:string
  price:string
  currency:string
  weight:string
  weightUnit:string
  counter:{placement:string;value:string;maximum:string;label:string;notation:ICardNotationPart[]}|null
}
export interface ICardPresentation {
 kind:string
 view:IOrcCardView
 theme?:IOrcCardTheme
 creature?:ICreatureCardData;liveVitals?:boolean
 glossary?:IOrcGlossaryEntry[]
 brand?:string
 hitDie?:number
 icons?:number[]
 dice?:number[]
 note?:string
 requirements?:boolean
 prestige?:boolean
 facts?:IObjectPresentation
 damage?:readonly string[]
 description?:readonly {text:string;notation:readonly ICardNotationPart[]}[]
}
export function requirePresentation<T>(value:T|undefined,field:string):T{
 if(value===undefined)throw new Error('Missing card presentation field '+field)
 return value
}
/** Pass only fields the viewer may see. This helper never evaluates permissions. */
export function cardView(data:{name:string;description:string;art?:string;flavor?:string;artists?:string;masked?:boolean}):IOrcCardView{
 return {name:data.name,desc:{text:data.description,obscured:!!data.masked},nameMasked:!!data.masked,artists:data.artists??'',flavor:data.flavor??'',...(data.art?{image:{url:data.art}}:{}),has:(_flag:EOrcRevealFlags)=>!data.masked,runic:(text,salt=0)=>scrambleText(text,'runic',salt)}
}
export function defineCard(data:Omit<ICardPresentation,'view'>&{view:Parameters<typeof cardView>[0]}):ICardPresentation{return {...data,view:cardView(data.view)}}
