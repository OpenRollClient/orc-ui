export interface IOrcTurnEntry {
  key: string
  label: string
  /** 1 when this entry holds the current turn. */
  current: number
}

export interface IProps {
  entries: readonly IOrcTurnEntry[]
}
