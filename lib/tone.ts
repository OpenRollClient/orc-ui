export const EUiTone = {
  Neutral: 0,
  Info: 1,
  Ok: 2,
  Warn: 3,
  Danger: 4,
  Rare: 5,
} as const

export type UiTone = (typeof EUiTone)[keyof typeof EUiTone]
