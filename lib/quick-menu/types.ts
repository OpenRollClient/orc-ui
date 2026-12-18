export const EUiQuickMenuMotion = {
  Grow: 0,
  Fade: 1,
  None: 2,
} as const

export const EUiQuickMenuOutside = {
  Dismiss: 0,
  PassThrough: 1,
} as const

export interface IUiQuickMenuSize {
  width: string
  height: string
  maxWidth: string
}

export const SHELL_QUICK_MENU_SIZE: IUiQuickMenuSize = {
  width: '22rem',
  height: '44rem',
  maxWidth: 'calc(100dvw - 2 * var(--hud-edge, 1rem) - var(--shell-quick-menu-inset, 0px))',
}
