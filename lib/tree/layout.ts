import type { IUiTreeBranchLayout, IUiTreeBranchMap, IUiTreeCoordinate, IUiTreeLayoutOptions, IUiTreeLink, IUiTreeNode, IUiTreePlace } from './types'

import { EUiTreeLinkKind, EUiTreeSide, EUiTreeState } from './types'

export { EUiTreeLinkKind, EUiTreeState } from './types'

export const UI_TREE_HUB = 0.24
export const UI_TREE_EDGE = 0.75

const WHITE = 0
const GRAY = 1
const BLACK = 2
const TURN = Math.PI * 2
const HALF = 50
const MIN_ANGLE = 1e-6
const PRECISION = 1e4
const MAX_HUB = 0.8

interface IShape {
  node: IUiTreeNode
  parents: IShape[]
  kids: IShape[]
  children: IShape[]
  color: number
  remaining: number
  depth: number
  weight: number
  treeParent: IShape | null
  treeChildren: IShape[]
  branch: number
  angle: number
}

interface IFrame {
  shape: IShape
  next: number
}

interface ISpan {
  shape: IShape
  from: number
  to: number
  branch: number
}

interface ITreeShape {
  shapes: IShape[]
  layers: IShape[]
  roots: IShape[]
}

const round = (value: number): number => Math.round(value * PRECISION) / PRECISION

const clamp = (value: number, low: number, high: number): number => Math.min(Math.max(value, low), high)

const normalise = (angle: number): number => ((angle % TURN) + TURN) % TURN

export const treeLinkKey = (from: string, to: string): string => `${from}\u0000${to}`

function shapesOf(nodes: readonly IUiTreeNode[]): IShape[] {
  const bySlug = new Map<string, IShape>()
  const shapes: IShape[] = []
  for (const node of nodes) {
    if (node.slug === '' || bySlug.has(node.slug)) continue
    const shape: IShape = { node, parents: [], kids: [], children: [], color: WHITE, remaining: 0, depth: 1, weight: 1, treeParent: null, treeChildren: [], branch: 0, angle: 0 }
    bySlug.set(node.slug, shape)
    shapes.push(shape)
  }
  for (const shape of shapes) {
    for (const slug of shape.node.parents) {
      const parent = bySlug.get(slug)
      if (parent === undefined || parent === shape || shape.parents.includes(parent)) continue
      shape.parents.push(parent)
      parent.kids.push(shape)
    }
  }
  return shapes
}

function cutCycles(shapes: readonly IShape[]): void {
  const starts = [...shapes.filter(shape => shape.parents.length === 0), ...shapes]
  for (const start of starts) {
    if (start.color !== WHITE) continue
    start.color = GRAY
    const stack: IFrame[] = [{ shape: start, next: 0 }]
    for (let frame = stack.at(-1); frame !== undefined; frame = stack.at(-1)) {
      const kid = frame.shape.kids[frame.next]
      if (kid === undefined) {
        frame.shape.color = BLACK
        stack.pop()
        continue
      }
      frame.next += 1
      if (kid.color === GRAY) {
        const cutParent = frame.shape
        kid.parents = kid.parents.filter(parent => parent !== cutParent)
      } else if (kid.color === WHITE) {
        kid.color = GRAY
        stack.push({ shape: kid, next: 0 })
      }
    }
  }
}

function layerOf(shapes: readonly IShape[]): IShape[] {
  for (const shape of shapes) {
    shape.remaining = shape.parents.length
    for (const parent of shape.parents) parent.children.push(shape)
  }
  const layers = shapes.filter(shape => shape.remaining === 0)
  for (const shape of layers) {
    for (const child of shape.children) {
      child.depth = Math.max(child.depth, shape.depth + 1)
      child.remaining -= 1
      if (child.remaining === 0) layers.push(child)
    }
  }
  return layers
}

function planTree(shapes: readonly IShape[], layers: readonly IShape[], followSource: boolean): IShape[] {
  for (const shape of shapes) {
    const source = followSource ? shape.parents.find(parent => parent.node.slug === shape.node.branchParent) : undefined
    let branch = source ?? null
    if (branch === null) {
      for (const parent of shape.parents) {
        if (branch === null || parent.depth > branch.depth) branch = parent
      }
    }
    shape.treeParent = branch
    if (branch !== null) branch.treeChildren.push(shape)
  }
  for (const shape of layers.toReversed()) {
    shape.weight = 1 + shape.treeChildren.reduce((sum, child) => sum + child.weight, 0)
  }
  return shapes.filter(shape => shape.treeParent === null)
}

function analyse(nodes: readonly IUiTreeNode[], followSource = false): ITreeShape {
  const shapes = shapesOf(nodes)
  cutCycles(shapes)
  const layers = layerOf(shapes)
  const roots = planTree(shapes, layers, followSource)
  return { shapes, layers, roots }
}

function assignSectors(roots: readonly IShape[], balance: number): void {
  const first = roots.at(0)
  if (first === undefined) return
  const mean = roots.reduce((sum, root) => sum + root.weight, 0) / roots.length
  const share = (root: IShape): number => root.weight * (1 - balance) + mean * balance
  const total = roots.reduce((sum, root) => sum + share(root), 0)
  const pending: ISpan[] = []
  let cursor = (-TURN * share(first)) / total / 2
  roots.forEach((root, branch) => {
    const to = cursor + (TURN * share(root)) / total
    pending.push({ shape: root, from: cursor, to, branch })
    cursor = to
  })
  for (let span = pending.pop(); span !== undefined; span = pending.pop()) {
    const { shape } = span
    shape.branch = span.branch
    shape.angle = (span.from + span.to) / 2
    const below = shape.weight - 1
    if (below === 0) continue
    const width = ((span.to - span.from) * below) / shape.weight
    let start = shape.angle - width / 2
    for (const child of shape.treeChildren) {
      const end = start + (width * child.weight) / below
      pending.push({ shape: child, from: start, to: end, branch: span.branch })
      start = end
    }
  }
}

function chordOf(angles: readonly number[]): number {
  if (angles.length < 2) return 0
  const sorted = angles.toSorted((a, b) => a - b)
  let smallest = TURN
  let previous = (sorted.at(-1) ?? 0) - TURN
  for (const angle of sorted) {
    smallest = Math.min(smallest, angle - previous)
    previous = angle
  }
  return 1 / (2 * Math.sin(Math.max(smallest, MIN_ANGLE) / 2))
}

function ringChords(shapes: readonly IShape[], depthMax: number): number[] {
  const rings: number[][] = Array.from({ length: depthMax }, () => [])
  for (const shape of shapes) rings[shape.depth - 1]?.push(normalise(shape.angle))
  return rings.map(chordOf)
}

function ringRadii(chords: readonly number[], hub: number, edge: number): number[] {
  const depthMax = chords.length
  const crowded = chords.reduce((best, chord, index) => Math.max(best, chord + (depthMax - 1 - index)), 0)
  const clearing = (hub * edge + depthMax - 0.5) / (1 - hub)
  const outer = Math.max(crowded, clearing)
  let previous = hub * (outer + edge) - 0.5
  const radii: number[] = []
  for (const chord of chords) {
    previous = Math.max(previous + 1, chord)
    radii.push(previous)
  }
  return radii
}

function clockwise(roots: readonly IShape[]): IShape[] {
  const order: IShape[] = []
  const stack = roots.toReversed()
  for (let shape = stack.pop(); shape !== undefined; shape = stack.pop()) {
    order.push(shape)
    for (const child of shape.treeChildren.toReversed()) stack.push(child)
  }
  return order
}

/**
 * Places every card around a hub: rings by depth, one angular sector per root sized by its subtree, children fanned inside the parent's sector.
 * Siblings keep input order, a card with several parents follows its deepest one, and a cycle is cut at the edge that closes it.
 */
export function layoutTree(nodes: readonly IUiTreeNode[], options: IUiTreeLayoutOptions = {}): readonly IUiTreePlace[] {
  const { shapes, roots } = analyse(nodes)
  if (shapes.length === 0) return []
  const hub = clamp(options.hub ?? UI_TREE_HUB, 0, MAX_HUB)
  const edge = Math.max(options.edge ?? UI_TREE_EDGE, 0)
  assignSectors(roots, clamp(options.balance ?? 0, 0, 1))
  const depthMax = shapes.reduce((deepest, shape) => Math.max(deepest, shape.depth), 1)
  const radii = ringRadii(ringChords(shapes, depthMax), hub, edge)
  const scale = HALF / ((radii.at(-1) ?? 0) + edge)
  const positions = new Map<string, IUiTreeCoordinate>()
  for (const position of options.positions ?? []) {
    if (positions.has(position.slug) || !Number.isFinite(position.x) || !Number.isFinite(position.y)) continue
    positions.set(position.slug, { slug: position.slug, x: clamp(position.x, 0, 100), y: clamp(position.y, 0, 100) })
  }
  return clockwise(roots).map(shape => {
    const radius = (radii[shape.depth - 1] ?? 0) * scale
    const pinned = positions.get(shape.node.slug)
    const radialX = HALF + radius * Math.sin(shape.angle)
    const radialY = HALF - radius * Math.cos(shape.angle)
    const region = options.region
    const x = pinned?.x ?? round(region === undefined ? radialX : region.x + (radialX * region.width) / 100)
    const y = pinned?.y ?? round(region === undefined ? radialY : region.y + (radialY * region.height) / 100)
    return {
      slug: shape.node.slug,
      x,
      y,
      depth: shape.depth,
      branch: shape.branch,
      angle: round((normalise(pinned === undefined ? shape.angle : Math.atan2(x - HALF, HALF - y)) * 180) / Math.PI),
    }
  })
}

const BRANCH_ROW = 5.65
const BRANCH_COLUMN = 10.2
const BASE_PITCH = 3.85
const TOP_PITCH = 10.25
const TOP_RISE = 6.15
const EDGE_ROOM = 4.2
const FAN_COLUMN = 5.65
const FAN_OFFSET = 1.35
const BRANCH_NAMES = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

interface IBranchRow {
  shapes: IShape[]
  span: number
}

interface IBranchTrack {
  shape: IShape
  start: number
  depth: number
  branch: number
  offsetX: number
  offsetY: number
}

function branchRows(shapes: readonly IShape[], spans: ReadonlyMap<IShape, number>, canPair: (a: IShape, b: IShape) => boolean): IBranchRow[] {
  const rows: IBranchRow[] = []
  for (const shape of shapes) {
    const last = rows.at(-1)
    const first = last?.shapes[0]
    if (last !== undefined && first !== undefined && last.shapes.length === 1 && canPair(first, shape)) last.shapes.push(shape)
    else rows.push({ shapes: [shape], span: spans.get(shape) ?? 1 })
  }
  return rows
}

function sideOf(
  layers: readonly IShape[],
  members: ReadonlySet<IShape>,
  family: (shape: IShape) => number,
  compare: (a: IShape, b: IShape) => number,
): { tracks: IBranchTrack[]; farthest: number; height: number } {
  const roots = layers.filter(shape => members.has(shape) && (shape.treeParent === null || !members.has(shape.treeParent))).sort(compare)
  const children = new Map(layers.filter(shape => members.has(shape)).map(shape => [shape, shape.treeChildren.filter(child => members.has(child)).sort(compare)]))
  const childRows = new Map<IShape, IBranchRow[]>()
  const rows = new Map<IShape, number>()
  const leaf = (shape: IShape): boolean => children.get(shape)?.length === 0
  for (const shape of layers.toReversed()) {
    const siblings = children.get(shape)
    if (siblings === undefined) continue
    const packed = branchRows(siblings, rows, (a, b) => leaf(a) && leaf(b))
    childRows.set(shape, packed)
    rows.set(
      shape,
      Math.max(
        1,
        packed.reduce((sum, row) => sum + row.span, 0),
      ),
    )
  }

  const tracks: IBranchTrack[] = []
  function lay(row: IBranchRow, start: number, depth: number): void {
    row.shapes.forEach((shape, index) => {
      tracks.push({
        shape,
        start,
        depth,
        branch: family(shape),
        offsetX: index * FAN_COLUMN,
        offsetY: row.shapes.length === 1 ? 0 : index === 0 ? -FAN_OFFSET : FAN_OFFSET,
      })
    })
  }

  const rootRows = branchRows(roots, rows, (a, b) => leaf(a) && leaf(b) && a.treeParent !== null && a.treeParent === b.treeParent && family(a) === family(b))
  let totalRows = 0
  for (const row of rootRows) {
    lay(row, totalRows, 1)
    totalRows += row.span + 0.18
  }
  totalRows = Math.max(1, totalRows - 0.18)
  let farthest = 0
  for (const track of tracks) {
    let start = track.start
    for (const row of childRows.get(track.shape) ?? []) {
      lay(row, start, track.depth + 1)
      start += row.span
    }
    track.offsetY += (track.start + ((rows.get(track.shape) ?? 1) - totalRows) / 2) * BRANCH_ROW
    track.offsetX += (track.depth - 1) * BRANCH_COLUMN + Math.min(Math.abs(track.offsetY) * 0.16, 3)
    farthest = Math.max(farthest, track.offsetX)
  }
  return { tracks, farthest, height: totalRows * BRANCH_ROW }
}

export function layoutTreeBranches(nodes: readonly IUiTreeNode[], spec: IUiTreeBranchLayout): IUiTreeBranchMap {
  const { shapes, layers } = analyse(nodes, true)
  const shapeBySlug = new Map(shapes.map(shape => [shape.node.slug, shape]))
  const placed = new Set<IShape>()
  function take(keys: readonly string[]): IShape[] {
    return keys.flatMap(slug => {
      const shape = shapeBySlug.get(slug)
      if (shape === undefined || placed.has(shape)) return []
      placed.add(shape)
      return [shape]
    })
  }
  const below = take(spec.below)
  const rows = (spec.belowRows ?? []).map(row => ({ ...row, shapes: take(row.keys) })).filter(row => row.shapes.length > 0)
  const above = spec.above.map(take).filter(row => row.length > 0)
  const left = new Set(take(spec.left))
  const right = new Set<IShape>()
  for (const shape of layers) {
    if (placed.has(shape)) continue
    if (shape.treeParent !== null && left.has(shape.treeParent)) left.add(shape)
    else right.add(shape)
  }
  const rank = new Map(spec.order.flatMap((branch, index) => branch.map(slug => [slug, index + 1] as const)))
  const family = (shape: IShape): number => rank.get(shape.node.slug) ?? spec.order.length + 1
  const compare = (a: IShape, b: IShape): number =>
    family(a) - family(b) ||
    Number(a.node.state === EUiTreeState.Open) - Number(b.node.state === EUiTreeState.Open) ||
    BRANCH_NAMES.compare(a.node.label, b.node.label) ||
    a.node.slug.localeCompare(b.node.slug)

  const west = sideOf(layers, left, family, compare)
  const east = sideOf(layers, right, family, compare)
  const cardHeight = (spec.hubWidth * 4) / 3
  const rowRadius = Math.max(((below.length - 1) * BASE_PITCH) / 2, ...above.map(row => ((row.length - 1) * TOP_PITCH) / 2), 0)
  const sideStart = Math.max(spec.hubWidth / 2 + 9.4, rowRadius + 4)
  const reach = (side: ReturnType<typeof sideOf>): number => sideStart + side.farthest + EDGE_ROOM
  const lowerReach = Math.max(...rows.map(row => Math.abs(row.offset) + ((row.shapes.length - 1) * row.pitch) / 2 + EDGE_ROOM), 0)
  const leftReach = Math.max(reach(west), lowerReach)
  const rightReach = Math.max(reach(east), lowerReach)
  const sideHeight = Math.max(east.height, west.height) / 2 + EDGE_ROOM
  const top = Math.max(sideHeight, cardHeight / 2 + (above.length > 0 ? 5.1 + (above.length - 1) * TOP_RISE + EDGE_ROOM : EDGE_ROOM))
  const lowerHeight = rows.at(-1)?.distance ?? (below.length > 0 ? 6.2 : 0)
  const bottom = Math.max(sideHeight, cardHeight / 2 + lowerHeight + EDGE_ROOM)
  const width = leftReach + rightReach
  const height = top + bottom
  const hubY = top
  const hubX = round((leftReach * 100) / width)
  function place(shape: IShape, x: number, y: number, depth: number, branch: number, side: number): IUiTreePlace {
    return { slug: shape.node.slug, x: round((x * 100) / width), y: round((y * 100) / height), depth, branch, angle: round((normalise(Math.atan2(x - leftReach, hubY - y)) * 180) / Math.PI), side }
  }
  return {
    width,
    height,
    hubX,
    hubY: round((hubY * 100) / height),
    hubWidth: spec.hubWidth,
    cardBottom: (100 * (hubY + cardHeight / 2)) / height,
    places: [
      ...above.flatMap((row, level) =>
        row.map((shape, index) => place(shape, leftReach + (index - (row.length - 1) / 2) * TOP_PITCH, hubY - cardHeight / 2 - 5.1 - level * TOP_RISE, level + 1, family(shape), EUiTreeSide.Above)),
      ),
      ...west.tracks.map(({ shape, depth, branch, offsetX, offsetY }) => place(shape, leftReach - sideStart - offsetX, hubY + offsetY, depth, branch, EUiTreeSide.Left)),
      ...east.tracks.map(({ shape, depth, branch, offsetX, offsetY }) => place(shape, leftReach + sideStart + offsetX, hubY + offsetY, depth, branch, EUiTreeSide.Right)),
      ...below.map((shape, index) => {
        const bow = 0.7 * Math.sin((index * Math.PI) / Math.max(1, below.length - 1))
        return place(shape, leftReach + (index - (below.length - 1) / 2) * BASE_PITCH, hubY + cardHeight / 2 + 6.2 + bow, 1, 0, EUiTreeSide.Below)
      }),
      ...rows.flatMap(row =>
        row.shapes.map((shape, index) => place(shape, leftReach + row.offset + (index - (row.shapes.length - 1) / 2) * row.pitch, hubY + cardHeight / 2 + row.distance, 1, 0, EUiTreeSide.Below)),
      ),
    ],
  }
}

/** The smallest centre distance between two places, in box units; 0 for fewer than two. */
export function treeGap(places: readonly IUiTreePlace[]): number {
  const sorted = places.toSorted((a, b) => a.x - b.x)
  let best = Number.POSITIVE_INFINITY
  sorted.forEach((a, index) => {
    for (let next = index + 1; next < sorted.length; next++) {
      const b = sorted[next]
      if (b === undefined || b.x - a.x >= best) break
      best = Math.min(best, Math.hypot(a.x - b.x, a.y - b.y))
    }
  })
  return Number.isFinite(best) ? best : 0
}

/** The radius of each depth ring in box units, index 0 for depth 1. */
export function treeRings(places: readonly IUiTreePlace[]): readonly number[] {
  const byDepth = new Map<number, number>()
  for (const place of places) {
    if (!byDepth.has(place.depth)) byDepth.set(place.depth, Math.hypot(place.x - HALF, place.y - HALF))
  }
  return [...byDepth.entries()].toSorted((a, b) => a[0] - b[0]).map(([, radius]) => radius)
}

/** Every edge the layout kept, in input order: a card to each parent, or to the hub when it has none. */
export function treeLinks(nodes: readonly IUiTreeNode[]): readonly IUiTreeLink[] {
  const links: IUiTreeLink[] = []
  for (const shape of analyse(nodes).shapes) {
    if (shape.parents.length === 0) links.push({ from: '', to: shape.node.slug })
    for (const parent of shape.parents) links.push({ from: parent.node.slug, to: shape.node.slug })
  }
  return links
}

/** `parent` is undefined for a link to the hub, which always counts as met. */
export function treeLinkKind(child: IUiTreeNode, parent: IUiTreeNode | undefined): number {
  if (child.state === EUiTreeState.Plain) return EUiTreeLinkKind.Lit
  if (child.state === EUiTreeState.Held || child.state === EUiTreeState.Granted || child.state === EUiTreeState.Group) return EUiTreeLinkKind.Lit
  const met = parent === undefined || parent.state === EUiTreeState.Held || parent.state === EUiTreeState.Granted || parent.state === EUiTreeState.Group
  return child.state === EUiTreeState.Locked && !met ? EUiTreeLinkKind.Waiting : EUiTreeLinkKind.Ghost
}

/** The keys (`treeLinkKey`) of every edge between a card and the hub, through all of its requirements. */
export function treeChain(nodes: readonly IUiTreeNode[], slug: string): ReadonlySet<string> {
  const keys = new Set<string>()
  const start = analyse(nodes).shapes.find(shape => shape.node.slug === slug)
  if (start === undefined) return keys
  const seen = new Set<IShape>()
  const pending: IShape[] = [start]
  for (const shape of pending) {
    if (seen.has(shape)) continue
    seen.add(shape)
    if (shape.parents.length === 0) keys.add(treeLinkKey('', shape.node.slug))
    for (const parent of shape.parents) {
      keys.add(treeLinkKey(parent.node.slug, shape.node.slug))
      pending.push(parent)
    }
  }
  return keys
}

/** A round-ended band following the ordered centres of a node column. */
export function treeGroupOutline(places: readonly IUiTreePlace[], width: number, height: number, radius: number): string {
  if (places.length === 0 || width <= 0 || height <= 0 || radius <= 0) return ''
  const points = places.toSorted((a, b) => a.y - b.y).map(place => ({ x: (place.x * width) / 100, y: (place.y * height) / 100 }))
  const first = points[0]
  const last = points.at(-1)
  if (first === undefined || last === undefined) return ''
  // Standard cubic approximation of a quarter-circle keeps both caps tangent to the sides.
  const arc = radius * 0.5522847498
  let path = `M ${first.x + radius} ${first.y}`
  path += ` C ${first.x + radius} ${first.y - arc}, ${first.x + arc} ${first.y - radius}, ${first.x} ${first.y - radius}`
  path += ` C ${first.x - arc} ${first.y - radius}, ${first.x - radius} ${first.y - arc}, ${first.x - radius} ${first.y}`
  for (let index = 1; index < points.length; index++) {
    const previous = points[index - 1]
    const next = points[index]
    if (previous === undefined || next === undefined) continue
    const middle = (previous.y + next.y) / 2
    path += ` C ${previous.x - radius} ${middle}, ${next.x - radius} ${middle}, ${next.x - radius} ${next.y}`
  }
  path += ` C ${last.x - radius} ${last.y + arc}, ${last.x - arc} ${last.y + radius}, ${last.x} ${last.y + radius}`
  path += ` C ${last.x + arc} ${last.y + radius}, ${last.x + radius} ${last.y + arc}, ${last.x + radius} ${last.y}`
  for (let index = points.length - 2; index >= 0; index--) {
    const previous = points[index + 1]
    const next = points[index]
    if (previous === undefined || next === undefined) continue
    const middle = (previous.y + next.y) / 2
    path += ` C ${previous.x + radius} ${middle}, ${next.x + radius} ${middle}, ${next.x + radius} ${next.y}`
  }
  return path + ' Z'
}
