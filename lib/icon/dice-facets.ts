import { EUiIconHolder } from './types'

/** One visible face of a fake-3D die: its clipped region, the affine map
 *  that lays the shared image onto that face, and how the single top-left
 *  light hits it. */
export interface IUiDiceFacet {
  id: string
  clip: string
  transform: string
  brightness: number
  /** Highlight / shadow strengths of the depth gradient, 0..1. */
  hi: number
  lo: number
}

/** Exact affine seat: the image corner (0,0) lands on O(ox,oy), its x-edge
 *  runs along U(ux,uy), its y-edge along V(vx,vy) — O in % of the holder box,
 *  U/V as fractions. Requires transform-origin 0 0 on the image. */
const seat = (ox: number, oy: number, ux: number, uy: number, vx: number, vy: number): string => `translate(${ox}%, ${oy}%) matrix(${ux}, ${uy}, ${vx}, ${vy}, 0, 0)`

const D4_FACETS: readonly IUiDiceFacet[] = [
  { id: 'left', clip: 'polygon(50% 0%, 50% 62%, 0% 100%)', transform: seat(50, 0, 0, 0.62, -0.5, 1), brightness: 1.08, hi: 0.18, lo: 0.04 },
  { id: 'right', clip: 'polygon(50% 0%, 100% 100%, 50% 62%)', transform: seat(50, 62, 0, -0.62, 0.5, 0.38), brightness: 0.78, hi: 0.06, lo: 0.2 },
  { id: 'base', clip: 'polygon(0% 100%, 50% 62%, 100% 100%)', transform: seat(0, 100, 1, 0, 0.5, -0.38), brightness: 0.55, hi: 0.02, lo: 0.32 },
]

const D6_FACETS: readonly IUiDiceFacet[] = [
  { id: 'top', clip: 'polygon(50% 0%, 93.3% 25%, 50% 50%, 6.7% 25%)', transform: seat(50, 0, 0.433, 0.25, -0.433, 0.25), brightness: 1.14, hi: 0.2, lo: 0.02 },
  { id: 'right', clip: 'polygon(50% 50%, 93.3% 25%, 93.3% 75%, 50% 100%)', transform: seat(50, 50, 0.433, -0.25, 0, 0.5), brightness: 0.84, hi: 0.07, lo: 0.16 },
  { id: 'left', clip: 'polygon(6.7% 25%, 50% 50%, 50% 100%, 6.7% 75%)', transform: seat(6.7, 25, 0.433, 0.25, 0, 0.5), brightness: 0.6, hi: 0.03, lo: 0.3 },
]

const D8_FACETS: readonly IUiDiceFacet[] = [
  { id: 'tl', clip: 'polygon(0% 42%, 50% 0%, 50% 50%)', transform: seat(50, 0, -0.5, 0.42, 0, 0.5), brightness: 1.12, hi: 0.18, lo: 0.04 },
  { id: 'tr', clip: 'polygon(50% 0%, 100% 42%, 50% 50%)', transform: seat(50, -46, 0.5, 0.42, 0, 1), brightness: 0.92, hi: 0.1, lo: 0.12 },
  { id: 'bl', clip: 'polygon(0% 42%, 50% 50%, 50% 100%)', transform: seat(0, 42, 0.5, 0.08, 0.5, 0.58), brightness: 0.62, hi: 0.04, lo: 0.26 },
  { id: 'br', clip: 'polygon(50% 50%, 100% 42%, 50% 100%)', transform: seat(50, 50, 0.5, -0.08, 0, 0.5), brightness: 0.48, hi: 0.02, lo: 0.34 },
]

const D10_FACETS: readonly IUiDiceFacet[] = [
  { id: 'tl', clip: 'polygon(0% 42%, 50% 0%, 50% 46%)', transform: seat(50, 0, -0.5, 0.42, 0, 0.46), brightness: 1.12, hi: 0.18, lo: 0.04 },
  { id: 'tr', clip: 'polygon(50% 0%, 100% 42%, 50% 46%)', transform: seat(50, -46, 0.5, 0.42, 0, 1), brightness: 0.9, hi: 0.1, lo: 0.12 },
  { id: 'bl', clip: 'polygon(0% 42%, 50% 46%, 50% 100%)', transform: seat(0, 42, 0.5, 0.04, 0.5, 0.58), brightness: 0.6, hi: 0.04, lo: 0.28 },
  { id: 'br', clip: 'polygon(50% 46%, 100% 42%, 50% 100%)', transform: seat(50, 46, 0.5, -0.04, 0, 0.54), brightness: 0.46, hi: 0.02, lo: 0.36 },
]

const D12_FACETS: readonly IUiDiceFacet[] = [
  { id: 'face', clip: 'polygon(50% 22%, 78% 44%, 68% 78%, 32% 78%, 22% 44%)', transform: seat(22, 22, 0.56, 0, 0, 0.56), brightness: 1, hi: 0.08, lo: 0.06 },
  { id: 'crown', clip: 'polygon(0% 38%, 50% 0%, 100% 38%, 78% 44%, 50% 22%, 22% 44%)', transform: seat(0, 38, 1, 0, 0.5, -0.38), brightness: 1.12, hi: 0.2, lo: 0.02 },
  { id: 'right', clip: 'polygon(100% 38%, 81% 100%, 68% 78%, 78% 44%)', transform: seat(78, 44, 0.22, -0.06, -0.1, 0.34), brightness: 0.78, hi: 0.05, lo: 0.2 },
  { id: 'skirt', clip: 'polygon(19% 100%, 32% 78%, 68% 78%, 81% 100%)', transform: seat(32, 78, 0.36, 0, -0.13, 0.22), brightness: 0.55, hi: 0.02, lo: 0.32 },
  { id: 'left', clip: 'polygon(0% 38%, 22% 44%, 32% 78%, 19% 100%)', transform: seat(0, 38, 0.22, 0.06, 0.19, 0.62), brightness: 0.68, hi: 0.04, lo: 0.26 },
]

const D20_FACETS: readonly IUiDiceFacet[] = [
  { id: 'face', clip: 'polygon(50% 18%, 82% 72%, 18% 72%)', transform: seat(18, 18, 0.64, 0, 0, 0.54), brightness: 1, hi: 0.08, lo: 0.06 },
  { id: 'crown', clip: 'polygon(6.7% 25%, 50% 0%, 93.3% 25%, 50% 18%)', transform: seat(6.7, 25, 0.866, 0, 0.433, -0.25), brightness: 1.12, hi: 0.2, lo: 0.02 },
  { id: 'right', clip: 'polygon(50% 18%, 93.3% 25%, 93.3% 75%, 82% 72%)', transform: seat(50, 18, 0.433, 0.07, 0.32, 0.54), brightness: 0.82, hi: 0.06, lo: 0.18 },
  { id: 'skirt', clip: 'polygon(18% 72%, 82% 72%, 93.3% 75%, 50% 100%, 6.7% 75%)', transform: seat(18, 72, 0.64, 0, 0, 0.28), brightness: 0.55, hi: 0.02, lo: 0.32 },
  { id: 'left', clip: 'polygon(50% 18%, 18% 72%, 6.7% 75%, 6.7% 25%)', transform: seat(6.7, 25, 0.433, -0.07, 0, 0.5), brightness: 0.68, hi: 0.04, lo: 0.26 },
]

export const UI_DICE_FACETS: Readonly<Record<number, readonly IUiDiceFacet[]>> = {
  [EUiIconHolder.D4]: D4_FACETS,
  [EUiIconHolder.D6]: D6_FACETS,
  [EUiIconHolder.D8]: D8_FACETS,
  [EUiIconHolder.D10]: D10_FACETS,
  [EUiIconHolder.D12]: D12_FACETS,
  [EUiIconHolder.D20]: D20_FACETS,
}
