import type { UiTalentBubbleShape } from './types'

import { EUiTalentBubbleShape } from './types'

interface IPoint {
  x: number
  y: number
}

/** One mitered bevel segment bridging the outer and inner rims. */
export interface ITalentFacet {
  points: string
  shade: 0 | 1 | 2
}

/** A vertex or cardinal ornament seat along the frame perimeter. */
export interface ITalentMount {
  x: number
  y: number
  angle: number
  cardinal: 0 | 1
}

/** A radial astrolabe tick mark along the bezel ring. */
export interface ITalentTick {
  x1: number
  y1: number
  x2: number
  y2: number
  major: 0 | 1
}

/** Procedural placement for one interactive hex option pip and its lit edge segment. */
export interface ITalentHexOptionSlot {
  index: number
  x: number
  y: number
  angleDeg: number
  segmentPath: string
  isBottom: 0 | 1
}

/** Full pure-math vector frame layout in a normalized 100×100 coordinate space. */
export interface ITalentBubbleGeometry {
  shape: UiTalentBubbleShape
  isCircle: 0 | 1
  outerRadius: number
  bezelRadius: number
  innerRadius: number
  outerPoints: string
  bezelPoints: string
  innerPoints: string
  clipPath: string
  innerClipPath: string
  facets: readonly ITalentFacet[]
  mounts: readonly ITalentMount[]
  ticks: readonly ITalentTick[]
  filigreeArcs: readonly string[]
}

const CENTER: IPoint = { x: 50, y: 50 }
const OUTER_RADIUS = 45.5
const BEZEL_RADIUS = 41
const INNER_RADIUS = 36

function roundCoord(value: number): number {
  return Math.round(value * 100) / 100
}

function polarPoint(radius: number, angleRad: number): IPoint {
  return {
    x: roundCoord(CENTER.x + radius * Math.cos(angleRad)),
    y: roundCoord(CENTER.y + radius * Math.sin(angleRad)),
  }
}

function formatPoints(points: readonly IPoint[]): string {
  return points.map(point => `${point.x},${point.y}`).join(' ')
}

function formatClipPolygon(points: readonly IPoint[]): string {
  return `polygon(${points.map(point => `${point.x}% ${point.y}%`).join(', ')})`
}

function facetShade(midAngleRad: number): 0 | 1 | 2 {
  const lightDot = Math.cos(midAngleRad + (3 * Math.PI) / 4)
  if (lightDot > 0.28) return 0
  if (lightDot < -0.28) return 2
  return 1
}

function arcPath(radius: number, startDeg: number, endDeg: number): string {
  const startRad = (startDeg * Math.PI) / 180
  const endRad = (endDeg * Math.PI) / 180
  const start = polarPoint(radius, startRad)
  const end = polarPoint(radius, endRad)
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

function buildPolygonVertices(sides: number, radius: number, startAngleRad: number): readonly IPoint[] {
  const step = (Math.PI * 2) / sides
  return Array.from({ length: sides }, (_, index) => polarPoint(radius, startAngleRad + index * step))
}

function buildRingFacets(outer: readonly IPoint[], inner: readonly IPoint[], startAngleRad: number): readonly ITalentFacet[] {
  const count = outer.length
  const step = (Math.PI * 2) / count
  return outer.map((point, index) => {
    const nextIndex = (index + 1) % count
    const nextOuter = outer[nextIndex] ?? point
    const innerCurrent = inner[index] ?? CENTER
    const innerNext = inner[nextIndex] ?? CENTER
    const midAngle = startAngleRad + (index + 0.5) * step
    return {
      points: formatPoints([point, nextOuter, innerNext, innerCurrent]),
      shade: facetShade(midAngle),
    }
  })
}

function buildRadialTicks(count: number, innerR: number, outerR: number, majorStep: number): readonly ITalentTick[] {
  const step = (Math.PI * 2) / count
  return Array.from({ length: count }, (_, index) => {
    const angle = -Math.PI / 2 + index * step
    const major: 0 | 1 = index % majorStep === 0 ? 1 : 0
    const startR = major === 1 ? innerR - 1.4 : innerR
    const endR = major === 1 ? outerR + 1.2 : outerR
    const p1 = polarPoint(startR, angle)
    const p2 = polarPoint(endR, angle)
    return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, major }
  })
}

function buildFiligreeBrackets(radius: number): readonly string[] {
  return [arcPath(radius, -152, -118), arcPath(radius, -62, -28), arcPath(radius, 28, 62), arcPath(radius, 118, 152)]
}

function buildMedallionGeometry(): ITalentBubbleGeometry {
  const facetSides = 12
  const startAngle = -Math.PI / 2 - Math.PI / facetSides
  const outerRing = buildPolygonVertices(facetSides, OUTER_RADIUS, startAngle)
  const innerRing = buildPolygonVertices(facetSides, INNER_RADIUS + 1, startAngle)
  const mounts: ITalentMount[] = Array.from({ length: 8 }, (_, index) => {
    const angleRad = -Math.PI / 2 + (index * Math.PI) / 4
    const pos = polarPoint(BEZEL_RADIUS + 0.6, angleRad)
    return {
      x: pos.x,
      y: pos.y,
      angle: roundCoord((angleRad * 180) / Math.PI + 90),
      cardinal: index % 2 === 0 ? 1 : 0,
    }
  })
  return {
    shape: EUiTalentBubbleShape.Medallion,
    isCircle: 1,
    outerRadius: OUTER_RADIUS,
    bezelRadius: BEZEL_RADIUS,
    innerRadius: INNER_RADIUS,
    outerPoints: '',
    bezelPoints: '',
    innerPoints: '',
    clipPath: `circle(${OUTER_RADIUS}% at 50% 50%)`,
    innerClipPath: `circle(${INNER_RADIUS}% at 50% 50%)`,
    facets: buildRingFacets(outerRing, innerRing, startAngle),
    mounts,
    ticks: buildRadialTicks(16, INNER_RADIUS + 1.6, OUTER_RADIUS - 1.2, 4),
    filigreeArcs: buildFiligreeBrackets(OUTER_RADIUS + 3.4),
  }
}

function buildPolygonalGeometry(shape: UiTalentBubbleShape, sides: number, startAngleRad: number): ITalentBubbleGeometry {
  const outerR = shape === EUiTalentBubbleShape.Diamond ? 47.5 : 46.5
  const bezelR = shape === EUiTalentBubbleShape.Diamond ? 42.2 : 41.8
  const innerR = shape === EUiTalentBubbleShape.Diamond ? 36.2 : 36.4
  const outer = buildPolygonVertices(sides, outerR, startAngleRad)
  const bezel = buildPolygonVertices(sides, bezelR, startAngleRad)
  const inner = buildPolygonVertices(sides, innerR, startAngleRad)
  const mounts: ITalentMount[] = outer.map((vertex, index) => {
    const angleRad = startAngleRad + (index * Math.PI * 2) / sides
    const seat = polarPoint(bezelR + 0.8, angleRad)
    return {
      x: seat.x,
      y: seat.y,
      angle: roundCoord((Math.atan2(vertex.y - CENTER.y, vertex.x - CENTER.x) * 180) / Math.PI + 90),
      cardinal: sides === 4 || index % 2 === 0 ? 1 : 0,
    }
  })
  return {
    shape,
    isCircle: 0,
    outerRadius: outerR,
    bezelRadius: bezelR,
    innerRadius: innerR,
    outerPoints: formatPoints(outer),
    bezelPoints: formatPoints(bezel),
    innerPoints: formatPoints(inner),
    clipPath: formatClipPolygon(outer),
    innerClipPath: formatClipPolygon(inner),
    facets: buildRingFacets(outer, inner, startAngleRad),
    mounts,
    ticks: buildRadialTicks(sides * 2, innerR + 1.5, bezelR - 0.8, 2),
    filigreeArcs: buildFiligreeBrackets(outerR + 2.6),
  }
}

const GEOMETRY_CACHE: Record<UiTalentBubbleShape, ITalentBubbleGeometry> = {
  [EUiTalentBubbleShape.Medallion]: buildMedallionGeometry(),
  [EUiTalentBubbleShape.Octagon]: buildPolygonalGeometry(EUiTalentBubbleShape.Octagon, 8, -Math.PI / 2 - Math.PI / 8),
  [EUiTalentBubbleShape.Hex]: buildPolygonalGeometry(EUiTalentBubbleShape.Hex, 6, -Math.PI / 2 - Math.PI / 6),
  [EUiTalentBubbleShape.Diamond]: buildPolygonalGeometry(EUiTalentBubbleShape.Diamond, 4, -Math.PI / 2),
}

export function buildBubbleGeometry(shape: UiTalentBubbleShape): ITalentBubbleGeometry {
  return GEOMETRY_CACHE[shape]
}

// Flat-top hex facet indices ordered clockwise from top (-90 deg).
// For 2-5 options, prioritize upper and lateral facets so the bottom nameplate seat stays unobstructed.
const HEX_FACET_ORDER_BY_COUNT: Readonly<Record<number, readonly number[]>> = {
  1: [0],
  2: [5, 1],
  3: [5, 0, 1],
  4: [5, 1, 2, 4],
  5: [5, 0, 1, 2, 4],
  6: [0, 1, 2, 3, 4, 5],
}

export function buildHexOptionSlots(count: number): readonly ITalentHexOptionSlot[] {
  const clamped = Math.max(0, Math.min(6, count))
  if (clamped === 0) return []
  const facetIndices = HEX_FACET_ORDER_BY_COUNT[clamped] ?? [0, 1, 2, 3, 4, 5]
  const hexStartRad = -Math.PI / 2 - Math.PI / 6
  const hexStepRad = Math.PI / 3
  const hexOuter = buildPolygonVertices(6, 46.5, hexStartRad)
  const pipRadius = 50.5

  return facetIndices.map((facetIndex, slotIndex) => {
    const midAngleRad = hexStartRad + (facetIndex + 0.5) * hexStepRad
    const pos = polarPoint(pipRadius, midAngleRad)
    const a = hexOuter[facetIndex] ?? CENTER
    const b = hexOuter[(facetIndex + 1) % 6] ?? CENTER
    return {
      index: slotIndex,
      x: pos.x,
      y: pos.y,
      angleDeg: roundCoord((midAngleRad * 180) / Math.PI + 90),
      segmentPath: `M ${a.x} ${a.y} L ${b.x} ${b.y}`,
      isBottom: facetIndex === 3 ? 1 : 0,
    }
  })
}
