import { hasFlag } from '@openrollclient/flags/core'

export const EUiItemSelect = {
  /** One choice, always one — picking another moves the selection. */
  Single: 0,
  /** One choice, or none — picking the selected one clears it. */
  Toggle: 1,
  /** Any set — each pick flips that item's bit. */
  Multi: 2,
} as const

export type UiItemSelect = (typeof EUiItemSelect)[keyof typeof EUiItemSelect]

export const EUiItemVariant = {
  Plaque: 0,
  List: 1,
  Tiles: 2,
  Ledger: 3,
  Medallions: 4,
  /** Window-header tabs: quiet cells, selection is an ink bar + wash. */
  Tabs: 5,
} as const

export type UiItemVariant = (typeof EUiItemVariant)[keyof typeof EUiItemVariant]

export const UI_ITEM_VARIANT_NAME = ['plaque', 'list', 'tiles', 'ledger', 'medallions', 'tabs'] as const

export const EUiItemOrientation = {
  /** The variant's natural axis: medallions and tabs run as rows, the rest stack. */
  Auto: 0,
  Vertical: 1,
  Horizontal: 2,
} as const

export type UiItemOrientation = (typeof EUiItemOrientation)[keyof typeof EUiItemOrientation]

/** Natural axis per {@link EUiItemVariant} member, applied when orientation is Auto. */
export const UI_ITEM_VARIANT_ORIENT = ['v', 'v', 'v', 'v', 'h', 'h'] as const

/** The group value is a plain bitwise number, so any `E*Flags` enum's bits
 *  are the item flags directly — no adapter between a picker and core data. */
export function nextItemGroupValue(mode: number, value: number, flag: number): number {
  if (flag === 0) return value
  if (mode === EUiItemSelect.Multi) return hasFlag(value, flag) ? value & ~flag : value | flag
  if (mode === EUiItemSelect.Toggle) return value === flag ? 0 : flag
  return flag
}

export interface IUiItemGroupContext {
  isSelected(flag: number): boolean
  pick(flag: number): void
}

export const UI_ITEM_GROUP_CONTEXT = 'ui-item-group'
