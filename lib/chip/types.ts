export const EUiChipFlags = {
  None: 0,
} as const

export type UiChipFlags = (typeof EUiChipFlags)[keyof typeof EUiChipFlags]

/** Built-in motion for a chip — a TOKEN whose value or presence can move. */
export const EUiChipMotionFlags = {
  None: 0,
  /** One bright sweep when `flashKey` changes — an amount ticked. */
  Flash: 1 << 0,
  /** The tone glow breathes while present. */
  Breathe: 1 << 1,
} as const

export type UiChipMotionFlags = (typeof EUiChipMotionFlags)[keyof typeof EUiChipMotionFlags]
