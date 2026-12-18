const staticUrl=(path:string)=>'https://static.openrollclient.com'+path

const MARKS: Readonly<Record<string, string>> = {
  slashing: 'sword',
  fire: 'fire',
  cold: 'cold',
  lightning: 'lightning',
  thunder: 'thunder',
  acid: 'water',
  poison: 'undead',
  force: 'magic',
  radiant: 'holy',
  necrotic: 'undead',
  healing: 'health',
  defense: 'shield',
  'main-hand': 'gloves',
  'off-hand': 'shield',
  'two-hands': 'gloves',
  chest: 'armor',
  finger: 'ring',
  wand: 'wand',
  potion: 'potion',
  scroll: 'scroll',
  hidden: 'hidden',
  money: 'money',
  weight: 'weight',
  conjuration: 'portal',
  divination: 'visibility',
  necromancy: 'undead',
  primal: 'plant',
}
const LEGACY: Readonly<Record<string, string>> = {
  evocation: 'spellcasting_elements.png',
  abjuration: 'wiz_adjuration.png',
  enchantment: 'arcane_enchantment.png',
  illusion: 'masks.png',
  transmutation: 'transmutation.png',
}
const SHAPES = new Set(['cone', 'cube', 'cylinder', 'line', 'sphere', 'square', 'circle', 'wall'])

export function objectMarkAsset(key: string): string {
  if (LEGACY[key] !== undefined) return staticUrl(`/icons/${LEGACY[key]}`)
  if (key === 'piercing' || key === 'bludgeoning') return `/ui/orcard/marks/${key}.png`
  if (SHAPES.has(key)) return `/ui/orcard/shapes/${key}.svg`
  return `/game-icons/painted/${MARKS[key] ?? 'hidden'}.png`
}

export function objectActionAsset(key: string): string {
  if (key === 'free') return staticUrl('/icons/hand_spectral.png')
  return `/game-icons/painted/${key === 'reaction' ? 'shield' : key === 'passive' ? 'visibility' : 'lightning'}.png`
}
