import {getContext,setContext} from 'svelte'
import type { IUiWindowIdentity } from './window/types'

type Cleanup=()=>void
type AttachmentResult={destroy?:Cleanup}|undefined
interface Integration {
 assetBase?:()=>string
 cachedMediaSrc?:(url:string)=>Promise<string>
 fetchBlob?:(url:string)=>Promise<Blob>
 portrait?:(url:string,base:string)=>{src:string;srcset:string}|undefined
 blockInputFlags?:number
 secondaryAction?:(node:HTMLElement,callback:()=>void)=>AttachmentResult
 iconUrl?:(name:number)=>string
 placeholder?:string
 mediaSrc?:(src:string)=>string
 textFocus?:(node:HTMLElement,id:string)=>AttachmentResult
 workspaceInputFocus?:(node:HTMLElement,target:{windowId:string;fieldId:string})=>AttachmentResult
 dismiss?:(close:Cleanup,flags?:number)=>Cleanup
}
let integration:Integration={}
export function configureUI(options:Integration):void{integration=options}
export const NavigationIconService={
 getDefaultIconUrl:():string=>integration.placeholder??'',
 getIconUrl:(id:number):string=>integration.iconUrl?.(id)??integration.placeholder??''
}
export const knownMediaSrc=(src:string):string=>integration.mediaSrc?.(src)??src
export const textFocus=(node:HTMLElement,id:string):AttachmentResult=>integration.textFocus?.(node,id)
export const workspaceInputFocus=(node:HTMLElement,target:{windowId:string;fieldId:string}):AttachmentResult=>integration.workspaceInputFocus?.(node,target)
export const dismissService=():Integration['dismiss']=>integration.dismiss

export enum EPopoutStatus { Opening, Blocked, Changed, TimedOut, Unavailable, Opened }
interface Entry {id:string;order:number;application:unknown}
export interface WindowActions{
 canonicalId(id:string):string
 isManaged(entry:Entry):number
 isMinimized(id:string):number
 isCollapsed(id:string):number
 isMaximized(id:string):number
 isMinimizeOnDismiss(id:string):number
 isOpen(id:string):number
 close(id:string):void
 minimize(id:string):void
 maximize(id:string):void
 collapse(id:string):void
 onWindows:{subscribe(fn:(change:{id:string})=>void):Cleanup}
}
interface WindowHost{
 windows?:WindowActions
 translate(words:{en:string}):string
 active:string
 modal:readonly string[]
 uiWindowEntry(id:string):Entry|undefined
 isUiOnly():number
 isWindowPopout():number
 gameCursorsReady():Promise<unknown>
 resizeCursor():string
 openWindowPopout(id:string,callback:(value:EPopoutStatus)=>void):Cleanup
 setUiWindowIdentity(id:string,identity:IUiWindowIdentity):void
 attachWorkspaceWindow(node:HTMLElement,id:string):Cleanup
 prepareWorkspaceWindowLayout(node:HTMLElement,id:string):Cleanup|undefined
 initUiWindowsMirror():void
 closeQuickMenu?():void
}
const context=Symbol('UI window host')
export function provideWindowHost(host:WindowHost):void{setContext(context,host)}
function requireHost():never{throw new Error('Managed windows require provideWindowHost()')}
const standalone:WindowHost={
 translate:words=>words.en,active:'',modal:[],uiWindowEntry:id=>id?requireHost():undefined,
 isUiOnly:()=>0,isWindowPopout:()=>0,gameCursorsReady:requireHost,resizeCursor:requireHost,
 openWindowPopout:requireHost,setUiWindowIdentity:requireHost,attachWorkspaceWindow:requireHost,
 prepareWorkspaceWindowLayout:requireHost,initUiWindowsMirror:requireHost
}
export function windowHost():WindowHost{return getContext<WindowHost>(context)??standalone}

export const assetBase=()=>integration.assetBase?.()??'./'
export const cachedMediaSrc=async (url:string):Promise<string>=>integration.cachedMediaSrc?.(url)??knownMediaSrc(url)
export const deliveredPortrait=(url:string,base:string)=>integration.portrait?.(url,base)
export const blockInputFlags=()=>integration.blockInputFlags??0
export async function fetchBlob(url:string):Promise<Blob>{
 if(integration.fetchBlob)return integration.fetchBlob(url)
 const response=await fetch(url)
 if(!response.ok)throw new Error('Unable to load image')
 return response.blob()
}
export function secondaryAction(node:HTMLElement,callback:()=>void):AttachmentResult{
 if(integration.secondaryAction)return integration.secondaryAction(node,callback)
 function secondary(event:MouseEvent){event.preventDefault();callback()}
 node.addEventListener('contextmenu',secondary)
 return {destroy:()=>node.removeEventListener('contextmenu',secondary)}
}
