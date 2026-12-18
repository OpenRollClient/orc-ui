import {configureCardAssets} from '@openrollclient/ui'
const art={
  "dice": {
    "4": "https://openrollclient.github.io/orc-ui/card-media/d4-810f7fba0645bb4e.webp",
    "6": "https://openrollclient.github.io/orc-ui/card-media/d6-9aac79ec3fe30e36.webp",
    "8": "https://openrollclient.github.io/orc-ui/card-media/d8-16563071bd47f171.webp",
    "10": "https://openrollclient.github.io/orc-ui/card-media/d10-260d17c1cfd30e5f.webp",
    "12": "https://openrollclient.github.io/orc-ui/card-media/d12-c7d0e61382d360e3.webp",
    "20": "https://openrollclient.github.io/orc-ui/card-media/d20-8e78e120e84a4dac.webp"
  },
  "marks": {
    "slashing": "https://openrollclient.com/game-icons/painted/sword.png",
    "fire": "https://openrollclient.com/game-icons/painted/fire.png",
    "cold": "https://openrollclient.com/game-icons/painted/cold.png",
    "lightning": "https://openrollclient.com/game-icons/painted/lightning.png",
    "thunder": "https://openrollclient.com/game-icons/painted/thunder.png",
    "acid": "https://openrollclient.com/game-icons/painted/water.png",
    "poison": "https://openrollclient.com/game-icons/painted/undead.png",
    "force": "https://openrollclient.com/game-icons/painted/magic.png",
    "radiant": "https://openrollclient.com/game-icons/painted/holy.png",
    "necrotic": "https://openrollclient.com/game-icons/painted/undead.png",
    "healing": "https://openrollclient.com/game-icons/painted/health.png",
    "defense": "https://openrollclient.com/game-icons/painted/shield.png",
    "main-hand": "https://openrollclient.com/game-icons/painted/gloves.png",
    "off-hand": "https://openrollclient.com/game-icons/painted/shield.png",
    "two-hands": "https://openrollclient.com/game-icons/painted/gloves.png",
    "chest": "https://openrollclient.com/game-icons/painted/armor.png",
    "finger": "https://openrollclient.com/game-icons/painted/ring.png",
    "wand": "https://openrollclient.com/game-icons/painted/wand.png",
    "potion": "https://openrollclient.com/game-icons/painted/potion.png",
    "scroll": "https://openrollclient.com/game-icons/painted/scroll.png",
    "hidden": "https://openrollclient.com/game-icons/painted/hidden.png",
    "money": "https://openrollclient.com/game-icons/painted/money.png",
    "weight": "https://openrollclient.com/game-icons/painted/weight.png",
    "conjuration": "https://openrollclient.com/game-icons/painted/portal.png",
    "divination": "https://openrollclient.com/game-icons/painted/visibility.png",
    "necromancy": "https://openrollclient.com/game-icons/painted/undead.png",
    "primal": "https://openrollclient.com/game-icons/painted/plant.png",
    "evocation": "https://static.openrollclient.com/icons/spellcasting_elements.png",
    "abjuration": "https://static.openrollclient.com/icons/wiz_adjuration.png",
    "enchantment": "https://static.openrollclient.com/icons/arcane_enchantment.png",
    "illusion": "https://static.openrollclient.com/icons/masks.png",
    "transmutation": "https://static.openrollclient.com/icons/transmutation.png",
    "cone": "https://openrollclient.com/ui/orcard/shapes/cone.svg",
    "cube": "https://openrollclient.com/ui/orcard/shapes/cube.svg",
    "cylinder": "https://openrollclient.com/ui/orcard/shapes/cylinder.svg",
    "line": "https://openrollclient.com/ui/orcard/shapes/line.svg",
    "sphere": "https://openrollclient.com/ui/orcard/shapes/sphere.svg",
    "square": "https://openrollclient.com/ui/orcard/shapes/square.svg",
    "circle": "https://openrollclient.com/ui/orcard/shapes/circle.svg",
    "wall": "https://openrollclient.com/ui/orcard/shapes/wall.svg",
    "piercing": "https://openrollclient.com/ui/orcard/marks/piercing.png",
    "bludgeoning": "https://openrollclient.com/ui/orcard/marks/bludgeoning.png"
  },
  "actions": {
    "free": "https://static.openrollclient.com/icons/hand_spectral.png",
    "passive": "https://openrollclient.com/game-icons/painted/visibility.png",
    "reaction": "https://openrollclient.com/game-icons/painted/shield.png",
    "action": "https://openrollclient.com/game-icons/painted/lightning.png"
  }
}
export function installCardArt(){configureCardAssets({
  die:n=>art.dice[n]??'',
  mark:k=>art.marks[k]??art.marks.hidden,
  action:k=>art.actions[k]??art.actions.action
})}
