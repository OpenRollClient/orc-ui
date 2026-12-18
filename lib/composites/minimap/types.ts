export const EOrcMinimapKind = {
  Actor: 0,
  Hero: 1,
  Poi: 2,
} as const

export interface IOrcMinimapDot {
  key: string
  x: number
  z: number
  kind: number
}

export interface IProps {
  rows: readonly IOrcMinimapDot[]
  /** Field radius in the SAME units the dot x/z are given in. */
  radius: number
  size?: number
}
