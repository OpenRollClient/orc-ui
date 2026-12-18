export enum EUiInputDevice {
  Steam,
  Steam2015,
  Xbox,
  PlayStation,
  Keyboard,
}

export enum EUiInputIconFlags {
  None = 0,
  Container = 1 << 0,
  Glyph = 1 << 1,
  Monochrome = 1 << 2,
  Pressed = 1 << 3,
}

export interface IUiInputRect {
  x: number
  y: number
  w: number
  h: number
}

export interface IUiInputSize {
  w: number
  h: number
}

export interface IUiInputFrame {
  frame: IUiInputRect
}

export interface IUiInputAtlasMeta {
  image: string
  size: IUiInputSize
}

export interface IUiInputAtlas {
  frames: Record<string, IUiInputFrame>
  meta: IUiInputAtlasMeta
}

export interface IUiInputComposition {
  id: string
  container: string
  glyph: string
  glyphRect: number[]
  tint: string
}

export interface IUiInputBundle {
  device: string
  containers: IUiInputAtlas
  glyphs: IUiInputAtlas
  inputs: IUiInputComposition[]
}

export interface IUiInputDeviceOption {
  id: EUiInputDevice
  label: string
  slug: string
}
