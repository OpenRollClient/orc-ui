export const EUiMediaKind = {
  Generic: 0,
  Creature: 1,
  Spell: 2,
  Item: 3,
  Class: 4,
  Race: 5,
  Background: 6,
  Trait: 7,
  Character: 8,
} as const

export type UiMediaKind = (typeof EUiMediaKind)[keyof typeof EUiMediaKind]

// Total over the union, not `Record<number, …>`: a new kind is a compile error
// here instead of a silent fall back to the generic sigil at runtime.
const KIND_ATTR: Record<UiMediaKind, string> = {
  [EUiMediaKind.Generic]: 'generic',
  [EUiMediaKind.Creature]: 'creature',
  [EUiMediaKind.Spell]: 'spell',
  [EUiMediaKind.Item]: 'item',
  [EUiMediaKind.Class]: 'class',
  [EUiMediaKind.Race]: 'race',
  [EUiMediaKind.Background]: 'background',
  [EUiMediaKind.Trait]: 'trait',
  [EUiMediaKind.Character]: 'character',
}

/** The sigil an obscured frame always paints — never the entity's own kind,
 *  because the placeholder itself would otherwise leak what is hidden. */
export const MEDIA_SIGIL_SECRET = 'secret'

export function mediaSigilAttr(kind: UiMediaKind, obscured: boolean): string {
  if (obscured) return MEDIA_SIGIL_SECRET
  return KIND_ATTR[kind]
}
