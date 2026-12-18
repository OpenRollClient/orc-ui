export const EUiToolbarGroupFlags = {
  None: 0,
  /** Every child shares the line equally. */
  Spread: 1 << 0,
  /** Fields take the slack; buttons keep their size. */
  Stretch: 1 << 1,
} as const

export type UiToolbarGroupFlags = (typeof EUiToolbarGroupFlags)[keyof typeof EUiToolbarGroupFlags]

export const EUiToolButtonVariant = {
  Standard: 0,
  Rail: 1,
} as const
