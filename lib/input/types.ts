export const EUiInputKind = {
  Text: 0,
  Search: 1,
  Select: 2,
  Email: 3,
  Password: 4,
  Number: 5,
  /** Syntax a player types — a command line, dice notation. Monospace, never spell-checked. */
  Code: 6,
  Date: 7,
  Time: 8,
  Color: 9,
} as const

export type UiInputKind = (typeof EUiInputKind)[keyof typeof EUiInputKind]

export const EUiInputDensity = {
  Comfortable: 0,
  Compact: 1,
} as const

export type UiInputDensity = (typeof EUiInputDensity)[keyof typeof EUiInputDensity]

export const EUiInputFlags = {
  None: 0,
  Invalid: 1 << 0,
  Disabled: 1 << 1,
  Clearable: 1 << 2,
  Searchable: 1 << 3,
  MenuUp: 1 << 4,
  /** Takes the caret when it mounts — a field that opens for typing. */
  Autofocus: 1 << 5,
  /** The form will not submit while the field is empty. */
  Required: 1 << 6,
} as const

export type UiInputFlags = (typeof EUiInputFlags)[keyof typeof EUiInputFlags]

export interface IUiSelectOption {
  value: string
  label: string
}
