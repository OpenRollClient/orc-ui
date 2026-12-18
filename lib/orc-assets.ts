import { configureBadgeRoles } from './badge/domain'
import { badgeRarityRole, badgeSchoolRole } from './badge/orc-roles'
import masks from './input-prompt/masks.json'
import locations from './icon/locations.json'
import { configureUI } from './host'
import { registerIconAtlas } from './icon/atlas'
import manifest from './icon/manifest.json'
import { PAINTED_ICON_FILES } from './icon/painted'
import { configureInputAtlas } from './input-prompt/atlas'
import { EUiInputDevice,type IUiInputBundle } from './input-prompt/types'
import { configureCardAssets } from './orcard/assets'
import { objectActionAsset,objectMarkAsset } from './orcard/object-assets'

const bundles:Record<EUiInputDevice,()=>Promise<IUiInputBundle>>={
 [EUiInputDevice.Steam]:async()=>(await import('./input-prompt/steam.json')).default,
 [EUiInputDevice.Steam2015]:async()=>(await import('./input-prompt/steam-2015.json')).default,
 [EUiInputDevice.Keyboard]:async()=>(await import('./input-prompt/keyboard.json')).default,
 [EUiInputDevice.Xbox]:async()=>(await import('./input-prompt/xbox.json')).default,
 [EUiInputDevice.PlayStation]:async()=>(await import('./input-prompt/playstation.json')).default
}
const app='https://openrollclient.com/'
const media='https://static.openrollclient.com/'
export function orcPortrait(path:string,thumbnail=false):string{
 return media+path+(thumbnail?'/portrait-thumb.png':'/portrait.png')
}
/** Install once before mounting. Cross-origin sprites use image decoding and native caching. */
export function configureOrcAssets(options:Parameters<typeof configureUI>[0]={}):void {
 configureBadgeRoles({rarity:badgeRarityRole,school:badgeSchoolRole})
 const root=options.assetBase??(()=>app)
 const resolve=(path:string)=>new URL(path.replace(/^\//,''),root()).href
 const placeholder=resolve('game-icons/painted/placeholder.png')
 registerIconAtlas(manifest,root,path=>!options.assetBase&&locations.includes(path)?'https://openrollclient.github.io/orc-ui/'+path:resolve(path))
 configureUI({
  assetBase:root,placeholder,
  iconUrl:id=>PAINTED_ICON_FILES[id]?resolve('game-icons/painted/'+PAINTED_ICON_FILES[id]):placeholder,
  ...options
 })
 // CSS masks need CORS. Keep custom origins and same-origin game assets together.
 const glyphs=new Map(Object.entries(masks))
 configureInputAtlas({
  load:device=>bundles[device](),
  url:(bundle,atlas)=>{
   const url=resolve('input-prompts/painted-obsidian/'+bundle.device+'/'+atlas.meta.image)
   if(options.assetBase||atlas!==bundle.glyphs||typeof location==='undefined'||new URL(url).origin===location.origin)return url
   return glyphs.get(bundle.device)??url
  }
 })
 configureCardAssets({mark:key=>resolve(objectMarkAsset(key)),action:key=>resolve(objectActionAsset(key))})
}
