import type { UiCardActionsShape } from './types'

import { EUiCardActionsShape } from './types'

interface IPoint {
  x: number
  y: number
}

interface ICardActionSector {
  polygon: readonly IPoint[]
  center: IPoint
  bounds: Pick<DOMRectReadOnly, 'x' | 'y' | 'width' | 'height'>
  clip: string
  outline: string
  direction: IPoint
}

export interface ICardActionMount {
  x: number
  y: number
  angle: number
}

export interface ICardActionLayout {
  sides: number
  outline: string
  frame: string
  facets: readonly string[]
  mounts: readonly ICardActionMount[]
  seams: string
  sectors: readonly ICardActionSector[]
}

const CENTER: IPoint = { x: 50, y: 50 }
const RADIUS = 47

function inset(point: IPoint, scale: number): IPoint {
  return { x: CENTER.x + (point.x - CENTER.x) * scale, y: CENTER.y + (point.y - CENTER.y) * scale }
}

function outlineOf(points: readonly IPoint[]): string {
  return points.map(point => `${point.x},${point.y}`).join(' ')
}

function onEdge(vertices: readonly IPoint[], t: number): IPoint {
  const step = t * vertices.length + 0.5
  const edge = Math.floor(step)
  const wrap = (index: number): number => ((index % vertices.length) + vertices.length) % vertices.length
  const a = vertices[wrap(edge)] ?? CENTER
  const b = vertices[wrap(edge + 1)] ?? CENTER
  const mix = step - edge
  return { x: a.x + (b.x - a.x) * mix, y: a.y + (b.y - a.y) * mix }
}

function sector(polygon: readonly IPoint[], anchor: IPoint): ICardActionSector {
  const x = Math.min(...polygon.map(point => point.x))
  const y = Math.min(...polygon.map(point => point.y))
  const width = Math.max(...polygon.map(point => point.x)) - x
  const height = Math.max(...polygon.map(point => point.y)) - y
  const local = polygon.map(point => ({ x: ((point.x - x) / width) * 100, y: ((point.y - y) / height) * 100 }))
  const dx = anchor.x - CENTER.x
  const dy = anchor.y - CENTER.y
  const distance = Math.hypot(dx, dy)
  return {
    polygon,
    bounds: { x, y, width, height },
    center: { x: ((anchor.x - x) / width) * 100, y: ((anchor.y - y) / height) * 100 },
    clip: `polygon(${local.map(point => `${point.x}% ${point.y}%`).join(', ')})`,
    outline: outlineOf(local),
    direction: distance === 0 ? { x: 0, y: -1 } : { x: dx / distance, y: dy / distance },
  }
}

export function cardActionLayout(count: number, shape: UiCardActionsShape): ICardActionLayout {
  const sides = shape === EUiCardActionsShape.Auto ? (count >= 5 ? EUiCardActionsShape.Octagon : EUiCardActionsShape.Hexagon) : shape
  const vertices = Array.from({ length: sides }, (_, index) => {
    const angle = ((2 * index - 1) * Math.PI) / sides - Math.PI / 2
    return { x: CENTER.x + RADIUS * Math.cos(angle), y: CENTER.y + RADIUS * Math.sin(angle) }
  })
  const outline = outlineOf(vertices)
  const facets = vertices.map((point, index) => {
    const next = vertices[(index + 1) % sides] ?? point
    return outlineOf([point, next, inset(next, 0.9), inset(point, 0.9)])
  })
  const mounts = vertices.map(point => {
    const corner = inset(point, 0.945)
    return {
      x: corner.x,
      y: corner.y,
      angle: (Math.atan2(point.y - CENTER.y, point.x - CENTER.x) * 180) / Math.PI + 90,
    }
  })
  const frame = `polygon(${vertices.map(point => `${point.x}% ${point.y}%`).join(', ')})`
  if (count < 2) return { sides, outline, frame, facets, mounts, seams: '', sectors: count === 1 ? [sector(vertices, CENTER)] : [] }

  // The center and each edge form equal-area triangles. Equal fractions of their
  // perimeter therefore give equal-area sectors, even when the count does not divide the side count.
  const step = 1 / count
  const start = count === 2 ? 0.5 : -step / 2
  const edges = Array.from({ length: count }, (_, index) => onEdge(vertices, start + index * step))
  const seams = edges.map(point => `M50 50L${point.x} ${point.y}`).join(' ')
  const sectors = edges.map((edge, index) => {
    const from = (start + index * step) * sides + 0.5
    const to = from + step * sides
    const firstVertex = Math.floor(from + 1e-8) + 1
    const pastLastVertex = Math.ceil(to - 1e-8)
    const corners = Array.from({ length: pastLastVertex - firstVertex }, (_, offset) => vertices[(firstVertex + offset + sides) % sides] ?? CENTER)
    const polygon = [CENTER, edge, ...corners, edges[(index + 1) % count] ?? CENTER]
    const middle = onEdge(vertices, start + (index + 0.5) * step)
    const reach = count === 2 ? 0.48 : count === 3 ? 0.53 : 0.63
    return sector(polygon, { x: CENTER.x + (middle.x - CENTER.x) * reach, y: CENTER.y + (middle.y - CENTER.y) * reach })
  })
  return { sides, outline, frame, facets, mounts, seams, sectors }
}
