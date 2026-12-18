import {dismissService} from '../host'
const layers: (()=>void)[]=[]
function key(event:KeyboardEvent):void{
 if(event.key!=='Escape'||event.defaultPrevented)return
 const close=layers.at(-1)
 if(close){event.preventDefault();close()}
}
export function pushDismissLayer(dismiss:()=>void,flags?:number):()=>void{
 const service=dismissService()
 if(service)return service(dismiss,flags)
 if(!layers.length)document.addEventListener('keydown',key)
 function detach():void{
 const index=layers.indexOf(close)
 if(index>=0)layers.splice(index,1)
 if(!layers.length)document.removeEventListener('keydown',key)
 }
 function close():void{detach();dismiss()}
 layers.push(close)
 return detach
}

export {blockInputFlags} from '../host'
