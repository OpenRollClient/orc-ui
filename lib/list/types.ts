export const EUiListRowFlags = {
  None: 0,
  /** The row wears its own frame — a record, not a pick. */
  Framed: 1 << 0,
} as const

export type UiListRowFlags = (typeof EUiListRowFlags)[keyof typeof EUiListRowFlags]
