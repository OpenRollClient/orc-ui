export const EUiRadialTone = { Base: 0, Effective: 1, Preview: 2 } as const

export interface IUiRadialAxis {
  id: string
  label: string
  min: number
  max: number
  step: number
  unit: string
  icon: number
}

export interface IUiRadialSeries {
  id: string
  label: string
  values: Readonly<Record<string, number>>
  tone: number
}

export interface IUiRadialChange {
  axisId: string
  seriesId: string
  value: number
}

export interface IUiRadialPoint {
  x: number
  y: number
}

export interface IUiRadialAxisPlace extends IUiRadialPoint {
  axis: IUiRadialAxis
  angle: number
  opacity: number
}

export interface IUiRadialShape {
  id: string
  points: readonly IUiRadialPoint[]
  opacity: number
}

export interface IUiRadialFrame {
  axes: readonly IUiRadialAxisPlace[]
  shapes: readonly IUiRadialShape[]
}
