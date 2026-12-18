export interface ICardAssets {
 die?:(sides:number)=>string
 mark?:(key:string)=>string
 action?:(key:string)=>string
}
let assets:ICardAssets={}
export function configureCardAssets(next:ICardAssets):void{assets=next}
export const hitDieIcon=(sides:number):string=>assets.die?.(sides)??''
export const objectMarkAsset=(key:string):string=>assets.mark?.(key)??''
export const objectActionAsset=(key:string):string=>assets.action?.(key)??''
