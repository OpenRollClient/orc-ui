export const EUiButtonIntent = {
  Commit: 0,
  Quiet: 1,
  Ghost: 2,
  Destroy: 3,
} as const

export type UiButtonIntent = (typeof EUiButtonIntent)[keyof typeof EUiButtonIntent]

export const EUiButtonDensity = {
  Comfortable: 0,
  Compact: 1,
  Roomy: 2,
} as const

export type UiButtonDensity = (typeof EUiButtonDensity)[keyof typeof EUiButtonDensity]

export const EUiButtonFlags = {
  None: 0,
  Icon: 1 << 0,
  Submit: 1 << 1,
  Highlighted: 1 << 2,
} as const

export type UiButtonFlags = (typeof EUiButtonFlags)[keyof typeof EUiButtonFlags]

export const EUiButtonClip = {
  None: 0,
  Glow: 1,
  Sheen: 2,
  Halo: 3,
  Ember: 4,
  Tide: 5,
} as const

export type UiButtonClip = (typeof EUiButtonClip)[keyof typeof EUiButtonClip]

export const EUiButtonAppearance = {
  Standard: 0,
  SoftBevel: 1,
  FilledBevel: 2,
} as const

export type UiButtonAppearance = (typeof EUiButtonAppearance)[keyof typeof EUiButtonAppearance]
