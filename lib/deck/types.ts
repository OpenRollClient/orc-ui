export const EUiNewMarkFlags = {
  None: 0,
  Ring: 1 << 0,
  Badge: 1 << 1,
  Inline: 1 << 2,
} as const

export type UiNewMarkFlags = (typeof EUiNewMarkFlags)[keyof typeof EUiNewMarkFlags]

/** One step of a requirement chain. Core's `IDeckRequirement` maps onto it with `isMet` as 1 or 0. */
export interface IUiRequirement {
  slug: string
  label: string
  isMet: number
}

/** One thing that grew at level-up. `from` and `to` arrive formatted. */
export interface IUiGrowth {
  label: string
  from: string
  to: string
}

export const EUiRequirementActionFlags = {
  None: 0,
  Confirm: 1 << 0,
  Cancel: 1 << 1,
  Destructive: 1 << 2,
} as const

export interface IUiRequirementStep {
  id: string
  label: string
  state: number
  depth: number
  stateLabel: string
}
