import {configureInputAtlas, INPUT_DEVICES, loadInputBundle} from '@openrollclient/ui'
import {configureOrcAssets} from '@openrollclient/ui/orc'
configureOrcAssets()
const masks={
  "steam": "https://openrollclient.github.io/orc-ui/input-masks/steam-436c74d5ca582714.png",
  "steam-2015": "https://openrollclient.github.io/orc-ui/input-masks/steam-2015-e6fa0676ddd9fa0d.png",
  "xbox": "https://openrollclient.github.io/orc-ui/input-masks/xbox-a5257d8a8f456556.png",
  "playstation": "https://openrollclient.github.io/orc-ui/input-masks/playstation-f88931731c16eeba.png",
  "keyboard": "https://openrollclient.github.io/orc-ui/input-masks/keyboard-78b4bb60a62ffb64.png"
}
const bundles=new Map(INPUT_DEVICES.map(({id})=>[id,loadInputBundle(id)]))
configureInputAtlas({
  load:device=>bundles.get(device),
  url:(bundle,atlas)=>atlas===bundle.glyphs?masks[bundle.device]:
    'https://openrollclient.com/input-prompts/painted-obsidian/'+bundle.device+'/'+atlas.meta.image
})
