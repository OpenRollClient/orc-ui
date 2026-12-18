type IGenericMedia = unknown

import type { UiIconAppearance, UiIconName } from '../icon/types.js'

export interface IUiWindowIdentity {
  title: string
  icon?: UiIconName | undefined
  image?: IGenericMedia | undefined
}

export const EUiWindowMotion = { Default: 0, Rise: 1, None: 2 } as const

export const EUiWindowFlags = {
  None: 0,
  Fill: 1 << 0,
  Parchment: 1 << 1,
  Static: 1 << 2,
  /** A panel at HUD scale: tight header, stacked content, one-line tab strip. */
  Dense: 1 << 3,
  /** Sits above the whole shell: its veil blocks and dims the full viewport, chrome included. */
  Overlay: 1 << 4,
  /** A viewport-sized surface; its shell mount rises above chrome. */
  Fullscreen: 1 << 5,
  /** Nested content shares its parent frame and keeps its own navigation. */
  Embedded: 1 << 6,
  /** Prepare workspace geometry before a retained application first opens. */
  Managed: 1 << 7,
  /** Share the header row with the title and controls when the tabs fit. */
  FitHeaderTabs: 1 << 8,
  /** Keep the canvas full bleed and float the window controls over it. */
  Canvas: 1 << 9,
} as const

export type UiWindowFlags = (typeof EUiWindowFlags)[keyof typeof EUiWindowFlags]

export const EUiTabFlags = {
  None: 0,
  Disabled: 1 << 0,
} as const

export type UiTabFlags = (typeof EUiTabFlags)[keyof typeof EUiTabFlags]

export const EUiTabStripFlags = {
  None: 0,
  Vertical: 1 << 0,
} as const

export type UiTabStripFlags = (typeof EUiTabStripFlags)[keyof typeof EUiTabStripFlags]

export interface IUiTab {
  icon?: UiIconName
  iconAppearance?: UiIconAppearance
  id: number
  label: string
  href: string
  flags: number
  lockedLabel?: string
  lockedHint?: string
}

export interface IUiTabButtonProps<T extends IUiTab = IUiTab> {
  tab: T
  selected: number
  onSelect: ((id: number) => void) | undefined
}

export function tabIdForPath(path: string, tabs: readonly IUiTab[]): number {
  let bestId = 0
  let bestLen = -1
  for (const tab of tabs) {
    if (tab.href === '') continue
    const hit = path === tab.href || path.startsWith(`${tab.href}/`)
    if (!hit) continue
    if (tab.href.length < bestLen) continue
    bestId = tab.id
    bestLen = tab.href.length
  }
  return bestId
}
