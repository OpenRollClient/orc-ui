import {getContext,setContext} from 'svelte'
import type {EUiInputDevice} from '../input-prompt/types'
interface ITabLink {id:string;href:string}
interface ITabBinding {keys:readonly string[];button:number}
export interface ITabBindings {previous:ITabBinding;next:ITabBinding}
export interface ITabHost {
 application(id:string):{tab:string}|undefined
 registerPageTabs(tabs:ITabLink[],selected:string,select:(id:string)=>void):()=>void
 registerWindowTabs(id:string,tabs:ITabLink[],selected:string,select:((id:string)=>void)|undefined,group:number):void
 unregisterWindowTabs(id:string,group:number):void
 setTab(id:string,tab:string):void
 onNavigate(listener:(event:{shallow?:boolean;type:string;to?:{url:URL}|null;complete:Promise<void>})=>void|Promise<void>):void
 bindings(group:number):ITabBindings|undefined
 controller():EUiInputDevice|undefined
 stepWindowTab(direction:number,group:number):void
 translate(text:Record<string,string>):string
}
const key=Symbol('tabs')
export function provideTabHost(host:ITabHost):void{setContext(key,host)}
export function tabHost():ITabHost|undefined{return getContext<ITabHost|undefined>(key)}
