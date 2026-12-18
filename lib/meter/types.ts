export const EUiMeterFlags = {
  None: 0,
} as const

export type UiMeterFlags = (typeof EUiMeterFlags)[keyof typeof EUiMeterFlags]

/** Built-in motion: what a value change is allowed to do on its own. */
export const EUiMeterMotionFlags = {
  None: 0,
  /** Width tweens instead of snapping. */
  Animate: 1 << 0,
  /** A ghost of the previous value lingers, then drains — the damage chip. */
  Trail: 1 << 1,
  /** A bright sweep crosses the fill on every change. */
  Flash: 1 << 2,
  /** The fill breathes while the value sits in the bottom quarter. */
  Pulse: 1 << 3,
} as const

export type UiMeterMotionFlags = (typeof EUiMeterMotionFlags)[keyof typeof EUiMeterMotionFlags]
