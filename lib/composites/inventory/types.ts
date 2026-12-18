export const EOrcInventoryDensity = {
  Grid: 0,
  Chips: 1,
} as const

export interface IOrcInventoryRow {
  key: string
  label: string
  quantity: number
  entity: import('../../orcard/projection').ICardPresentation | undefined
  disabledReason: string
}

export interface IProps {
  rows: readonly IOrcInventoryRow[]
  density?: number
  emptyLabel?: string
  onPick?: (row: IOrcInventoryRow) => void
}
