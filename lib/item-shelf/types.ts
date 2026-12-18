export enum EUiItemShelfDock {
  Bottom = 0,
  Inline = 1,
}

export enum EUiItemShelfLayout {
  Strip = 0,
  Grid = 1,
}

export interface IUiItemShelfTab {
  readonly id: string
  readonly label: string
  readonly count?: number
}
