export const EUiFieldLayout = {
  /** Label, control, hint — one under the other. A form column. */
  Stack: 0,
  /** Label and hint read as a title and its explanation; the control sits at the end of the row. A settings line. */
  Row: 1,
} as const

export type UiFieldLayout = (typeof EUiFieldLayout)[keyof typeof EUiFieldLayout]

export interface IUiFieldSlot {
  id: string
  describedBy: string
  invalid: number
}
