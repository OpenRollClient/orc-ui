interface Point {x:number;y:number}
interface Gestures{
 beginPan(target:string):void
 pan(x:number,y:number,point:Point):void
 finish?(commit:boolean):void
 targetAt?(element:Element):string|undefined
 tap?(target:string,point:Point):void
 zoom?(distance:number,point?:Point):void
 nudge?(target:string,x:number,y:number,coarse:boolean):void
}
type ViewportDriver=(viewport:HTMLElement,id:string,gestures:Gestures)=>()=>void
let driver:ViewportDriver|undefined
export function configureViewport(value:ViewportDriver|undefined):void{driver=value}
export const attachViewportGestures:ViewportDriver=(node,id,gestures)=>{
 if(driver)return driver(node,id,gestures)
 const controller=new AbortController()
 const options={signal:controller.signal}
 const host=node.ownerDocument.defaultView ?? window
 const targetOf=(element:EventTarget|null)=>gestures.targetAt?(element instanceof Element?gestures.targetAt(element):undefined):''
 let drag:{id:number;x:number;y:number;target:string;active:boolean}|undefined
 let suppress=false
 node.addEventListener('pointerdown',event=>{
  if(event.button!==0||drag)return
  suppress=false
  const target=targetOf(event.target)
  if(target===undefined)return
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,target,active:false}
 },options)
 // Keep taps on their native button. Capture only once a pan begins.
 host.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return
  const x=event.clientX-drag.x,y=event.clientY-drag.y
  if(!drag.active){
   if(Math.hypot(x,y)<4)return
   if(event.buttons!==0)node.setPointerCapture(event.pointerId)
   drag.active=true
   gestures.beginPan(drag.target)
  }
  gestures.pan(x,y,{x:event.clientX,y:event.clientY})
 },options)
 function end(event:PointerEvent):void{
  if(!drag||drag.id!==event.pointerId)return
  const current=drag
  drag=undefined
  const commit=event.type==='pointerup'
  if(current.active){suppress=true;gestures.finish?.(commit)}
  else if(commit&&current.target===targetOf(node.ownerDocument.elementFromPoint(event.clientX,event.clientY)))gestures.tap?.(current.target,{x:event.clientX,y:event.clientY})
 }
 host.addEventListener('pointerup',end,options)
 host.addEventListener('pointercancel',end,options)
 node.addEventListener('lostpointercapture',event=>{if(event.target===node)end(event)},options)
 node.addEventListener('dragstart',e=>e.preventDefault(),options)
 node.addEventListener('click',e=>{if(suppress&&e.detail){suppress=false;e.preventDefault();e.stopPropagation()}},{...options,capture:true})
 if(gestures.zoom)node.addEventListener('wheel',e=>{
  if(!e.deltaY||targetOf(e.target)===undefined)return
  e.preventDefault()
  gestures.zoom?.(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?node.clientHeight:1),{x:e.clientX,y:e.clientY})
 },{...options,passive:false})
 if(gestures.nudge)node.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  const target=targetOf(e.target)
  const x=Number(e.code==='ArrowRight')-Number(e.code==='ArrowLeft')
  const y=Number(e.code==='ArrowDown')-Number(e.code==='ArrowUp')
  if(target===undefined||!(x||y))return
  e.preventDefault()
  gestures.nudge?.(target,x,y,e.shiftKey)
 },options)
 return ()=>{controller.abort();if(drag?.active)gestures.finish?.(false);if(drag&&node.hasPointerCapture(drag.id))node.releasePointerCapture(drag.id)}
}
