import type { IUiRadialAxis, IUiRadialFrame, IUiRadialPoint, IUiRadialSeries } from './types'

export const UI_RADIAL_RADIUS = 33
const SAMPLES = 96

export function radialAxes(axes: readonly IUiRadialAxis[]): readonly IUiRadialAxis[] {
  const seen = new Set<string>()
  return axes.filter(axis => {
    if (axis.id === '' || seen.has(axis.id) || !Number.isFinite(axis.min) || !Number.isFinite(axis.max) || axis.max <= axis.min || !Number.isFinite(axis.step) || axis.step <= 0) return false
    seen.add(axis.id)
    return true
  })
}

export function radialValue(axis: IUiRadialAxis, value: number): number {
  const bounded = Number.isFinite(value) ? Math.min(axis.max, Math.max(axis.min, value)) : axis.min
  const steps = Math.floor((axis.max - axis.min) / axis.step + 1e-9)
  const snapped = axis.min + Math.min(steps, Math.round((bounded - axis.min) / axis.step)) * axis.step
  return Number(Math.min(axis.max, Math.max(axis.min, snapped)).toPrecision(12))
}

export function radialRatio(axis: IUiRadialAxis, value: number): number {
  return (radialValue(axis, value) - axis.min) / (axis.max - axis.min)
}

export function radialPoint(angle: number, radius: number): IUiRadialPoint {
  const radians = (angle * Math.PI) / 180
  return { x: 50 + Math.sin(radians) * radius, y: 50 - Math.cos(radians) * radius }
}

function samples(points: readonly IUiRadialPoint[]): readonly IUiRadialPoint[] {
  if (points.length === 0) return []
  return Array.from({ length: SAMPLES }, (_, index) => {
    const position = (index / SAMPLES) * points.length
    const before = points[Math.floor(position)] ?? { x: 50, y: 50 }
    const after = points[(Math.floor(position) + 1) % points.length] ?? before
    const mix = position - Math.floor(position)
    return { x: before.x + (after.x - before.x) * mix, y: before.y + (after.y - before.y) * mix }
  })
}

export function radialFrame(axes: readonly IUiRadialAxis[], series: readonly IUiRadialSeries[]): IUiRadialFrame {
  const valid = radialAxes(axes)
  if (valid.length === 0) return { axes: [], shapes: [] }
  const places = valid.map((axis, index) => {
    const angle = (360 * index) / valid.length
    return { axis, angle, ...radialPoint(angle, UI_RADIAL_RADIUS), opacity: 1 }
  })
  return {
    axes: places,
    shapes: series.map(item => ({
      id: item.id,
      opacity: 1,
      points: samples(places.map(place => radialPoint(place.angle, UI_RADIAL_RADIUS * radialRatio(place.axis, item.values[place.axis.id] ?? place.axis.min)))),
    })),
  }
}

export function radialPoints(points: readonly IUiRadialPoint[]): string {
  return points.map(point => `${point.x},${point.y}`).join(' ')
}

export function interpolateRadial(from: IUiRadialFrame, to: IUiRadialFrame): (mix: number) => IUiRadialFrame {
  const axes = new Map(from.axes.map(place => [place.axis.id, place]))
  const shapes = new Map(from.shapes.map(shape => [shape.id, shape]))
  const lerp = (a: number, b: number, mix: number): number => a + (b - a) * mix
  return (mix: number): IUiRadialFrame => {
    if (mix <= 0) return from
    if (mix >= 1) return to
    return {
      axes: to.axes.map(place => {
        const previous = axes.get(place.axis.id)
        const angle = previous?.angle ?? place.angle
        const delta = ((place.angle - angle + 540) % 360) - 180
        const current = angle + delta * mix
        const radius = previous === undefined ? UI_RADIAL_RADIUS * mix : UI_RADIAL_RADIUS
        return { ...place, angle: current, ...radialPoint(current, radius), opacity: previous === undefined ? mix : 1 }
      }),
      shapes: to.shapes.map(shape => {
        const previous = shapes.get(shape.id)
        return {
          id: shape.id,
          opacity: lerp(previous?.opacity ?? 0, shape.opacity, mix),
          points: shape.points.map((point, index) => {
            const before = previous?.points[index] ?? { x: 50, y: 50 }
            return { x: lerp(before.x, point.x, mix), y: lerp(before.y, point.y, mix) }
          }),
        }
      }),
    }
  }
}
