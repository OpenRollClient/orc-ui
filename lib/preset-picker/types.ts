export const EUiPresetSource = { BuiltIn: 0, Custom: 1 } as const
export const EUiPresetFilter = { All: 0, Favorites: 1, Custom: 2 } as const

export interface IUiPresetChoice {
  id: string
  label: string
  description: string
  source: number
}

export interface IUiPresetPickerWords {
  filters: string
  all: string
  favorites: string
  custom: string
  search: string
  empty: string
  current: string
}
