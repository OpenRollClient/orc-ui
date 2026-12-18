export interface IUiMenuItem {
  id: string
  label: string
  /** 1 = shown but inert; the menu refuses to fire it. */
  disabled: number
}
