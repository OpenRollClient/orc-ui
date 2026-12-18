export const EUiSwatchFlags = {
  None: 0,
  /** The "no paint" swatch — a hatched face instead of a colour. */
  Clear: 1 << 0,
} as const

export type UiSwatchFlags = (typeof EUiSwatchFlags)[keyof typeof EUiSwatchFlags]
