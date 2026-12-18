import type {EOrcRevealFlags} from './reveal'
export interface IOrcCardView{
 name:string
 nameMasked:boolean
 desc:{text:string;obscured:boolean}
 flavor:string
 artists:string
 image?:{url?:string|URL}
 has(flag:EOrcRevealFlags):boolean
 runic(text:string,salt?:number):string
}
