export const EUiTooltipSide = {
  Top: 0,
  Bottom: 1,
  Left: 2,
  Right: 3,
} as const

export type UiTooltipSide = (typeof EUiTooltipSide)[keyof typeof EUiTooltipSide]

export const EUiTooltipContent = {
  Text: 0,
  Card: 1,
} as const

export type UiTooltipContent = (typeof EUiTooltipContent)[keyof typeof EUiTooltipContent]
