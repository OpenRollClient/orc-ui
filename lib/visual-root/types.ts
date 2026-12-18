export const EUiVisualRoot = {
  Face: 0,
  Content: 1,
  Overlay: 2,
  Mask: 3,
  Invite: 4,
} as const

export type UiVisualRoot = (typeof EUiVisualRoot)[keyof typeof EUiVisualRoot]

export const EUiVisualRootFlags = {
  None: 0,
  Hidden: 1 << 0,
  Loop: 1 << 1,
} as const

export type UiVisualRootFlags = (typeof EUiVisualRootFlags)[keyof typeof EUiVisualRootFlags]

export const UI_BUTTON_ROOTS = [EUiVisualRoot.Face, EUiVisualRoot.Content, EUiVisualRoot.Overlay, EUiVisualRoot.Invite] as const

export const UI_ITEM_ROOTS = [EUiVisualRoot.Face, EUiVisualRoot.Content, EUiVisualRoot.Overlay, EUiVisualRoot.Mask] as const

export const UI_BADGE_ROOTS = [EUiVisualRoot.Face, EUiVisualRoot.Content, EUiVisualRoot.Overlay] as const

export const UI_CHIP_ROOTS = [EUiVisualRoot.Face, EUiVisualRoot.Content, EUiVisualRoot.Overlay] as const
