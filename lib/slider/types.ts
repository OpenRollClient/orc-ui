export const EUiSliderLabelLayout = {
  Top: 0,
  Inline: 1,
} as const

export type UiSliderLabelLayout = (typeof EUiSliderLabelLayout)[keyof typeof EUiSliderLabelLayout]

export const EUiSliderLabelFont = {
  Ui: 0,
  Display: 1,
  Lore: 2,
  Arcane: 3,
} as const

export type UiSliderLabelFont = (typeof EUiSliderLabelFont)[keyof typeof EUiSliderLabelFont]
