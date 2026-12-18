import type {ICardPresentation} from './projection'
import {requirePresentation} from './projection'
import {EOrcCardValueFlags} from './creature'
export interface IOrcCardOutline {
  border: string
  text: string
}
const collectionKinds = new Set(['scenario', 'campaign', 'character', 'miniature', 'dice'])

export function isCollectionCardKind(kind: string): boolean {
  return collectionKinds.has(kind)
}

export interface IOrcCardChip {
  text: string
  masked: boolean
}

export interface IWithOrcCardCornerMarks {
  marks: readonly number[]
}

/** The gem/shield/diamond emblem in the card's corner. */
export interface IOrcCardCorner extends Partial<IWithOrcCardCornerMarks> {
  bg: string
  clip: string
  icon: string
  text: string
  masked: boolean
}

/** The top-left ribbon. `text` is EMPTY when the kind has nothing to banner
 *  (an item with no equip slot) — the tiers then skip the ribbon entirely. */
export interface IOrcCardBanner {
  text: string
  masked: boolean
}

export interface IOrcCardTheme {
  outline: IOrcCardOutline
  corner: IOrcCardCorner
  banner: IOrcCardBanner
  chips: IOrcCardChip[]
}

/** Kind tints for the Thumb skeleton (no entity needed). */
export const THUMB_TINT: Record<string, string> = {
  spell: 'border-violet-500/40',
  creature: 'border-red-500/40',
  item: 'border-amber-500/40',
  class: 'border-amber-400/40',
  race: 'border-emerald-500/40',
  background: 'border-sky-500/40',
  trait: 'border-violet-400/40',
}

export interface IOrcGlossaryEntry {
  term: string
  value: string
  meaning: string
  icon: number
  dice: readonly number[]
  flags: EOrcCardValueFlags
}
export const isGlossaryMasked=(entry:IOrcGlossaryEntry):boolean=>!!(entry.flags & EOrcCardValueFlags.Concealed)
export const cardTheme=(entity:ICardPresentation)=>requirePresentation(entity.theme,"theme")
export const glossaryFor=(entity:ICardPresentation)=>entity.glossary??[]
