import type { Snippet } from 'svelte'

import type { IUiTreeCameraTransition } from './camera'

/**
 * What a node is to the character right now. The numbers are the contract; the view maps core's states onto them.
 * Open and Group are no cards. Open is a free place at the end of a branch, drawn as a plus.
 * Group is the root of a branch of one kind, drawn as a ring that holds the count of its cards in `badge`.
 */
export const EUiTreeState = {
  Held: 0,
  Granted: 1,
  Available: 2,
  Locked: 3,
  Open: 4,
  Group: 5,
  Plain: 6,
} as const

export type UiTreeState = (typeof EUiTreeState)[keyof typeof EUiTreeState]

/** How a link is drawn: lit between cards the character has, faint toward a card it could take, dashed toward the card a locked one waits for. */
export const EUiTreeLinkKind = {
  Lit: 0,
  Ghost: 1,
  Waiting: 2,
} as const

export const EUiTreePresentation = { Cards: 0, Categories: 1 } as const

export type UiTreeLinkKind = (typeof EUiTreeLinkKind)[keyof typeof EUiTreeLinkKind]

export const EUiTreeDialogFlags = { None: 0, Expanded: 1 << 0 } as const
export const EUiTreeGroupFlags = { None: 0, Active: 1 << 0, Horizontal: 1 << 1, Grid: 1 << 2 } as const
export const EUiTreeSide = { Left: 1, Right: 2, Above: 3, Below: 4 } as const
export const EUiTreeLayoutFlags = { None: 0, FillViewport: 1 << 0, CardHub: 1 << 1 } as const

export interface IUiTreeDialog {
  id: string
  flags: number
}

export interface IUiTreeFocusRequest {
  slug: string
  transition?: IUiTreeCameraTransition
}

export interface IUiTreeNodeControl {
  slug: string
  render: Snippet
}

export interface IUiTreeNode {
  slug: string
  /** Slugs of the cards this one needs. An unknown slug is ignored; a cycle is cut at layout time. */
  parents: readonly string[]
  /** Which parent this node branches from, when its other parents are prerequisites. */
  branchParent?: string
  label: string
  /** `EUiIconName`; negative draws no glyph. */
  icon: number
  /** `EUiTreeState`. */
  state: number
  /** A small figure under the plate, such as "2/5". Empty hides it. */
  badge: string
  /** A kit badge of this tone replaces the ordinary count when supplied. */
  badgeTone: number
  lockLabel: string
  /** Marks a node that opens an interactive editor. */
  dialog: IUiTreeDialog
  /** The kind of card, shown above the label. */
  group: string
  /** 1 = absent from the baseline deck; draws the new mark. */
  isNew: number
  /** A branch marker with no action. */
  passive?: boolean
  readOnly?: boolean
  shortLabel?: string
  showCaption?: boolean
}

export const UI_TREE_NODE_DEFAULTS: Pick<IUiTreeNode, 'badgeTone' | 'dialog' | 'lockLabel'> = Object.freeze({
  badgeTone: -1,
  dialog: Object.freeze({ id: '', flags: EUiTreeDialogFlags.None }),
  lockLabel: '',
})

/** A node placed in the 0–100 box. `angle` is degrees clockwise from the top. */
export interface IUiTreePlace {
  slug: string
  x: number
  y: number
  /** 1 for a root, one more than the deepest parent after that. */
  depth: number
  /** Index of the root whose sector holds the node. */
  branch: number
  angle: number
  side?: number
}

/** An edge from a parent to a card. `from` is empty for a root: the hub is its parent. */
export interface IUiTreeLink {
  from: string
  to: string
}

export interface IUiTreeLayoutOptions {
  positions?: readonly IUiTreeCoordinate[]
  /** The area for automatically placed branches, in 0–100 box units. Pinned coordinates are unchanged. */
  region?: IUiTreeRegion
  branches?: IUiTreeBranchLayout
  defaultZoom?: number
  /** Frame the hub at this fraction of the viewport when recentering. */
  frameHubFraction?: number
  /** A pannable stage can fill both axes of its viewport. */
  flags?: number
  /** Radius of the clear centre disc as a fraction of the half-box. Default 0.24. */
  hub?: number
  /** Free band between the outermost node centre and the box edge, in node pitches. Default 0.75. */
  edge?: number
  /** 0 sizes the sector of each root by its subtree; 1 gives every root the same sector, so a root with no branch is not squeezed beside a big one. Default 0. */
  balance?: number
}

export interface IUiTreeBranchRow {
  keys: readonly string[]
  offset: number
  pitch: number
  distance: number
}

export interface IUiTreeBranchLayout {
  left: readonly string[]
  /** Rows from the hub outward. */
  above: readonly (readonly string[])[]
  /** Ordered nodes in a shared row beneath the hub. */
  below: readonly string[]
  belowRows?: readonly IUiTreeBranchRow[]
  /** Node keys grouped by category, in the desired order from top to bottom. */
  order: readonly (readonly string[])[]
  hubWidth: number
}

export interface IUiTreeBranchMap {
  places: readonly IUiTreePlace[]
  width: number
  height: number
  hubX: number
  hubY: number
  hubWidth: number
  cardBottom: number
}

export interface IUiTreeRegion {
  x: number
  y: number
  width: number
  height: number
}

export interface IUiTreeNodeGroup {
  id: string
  label: string
  members: readonly string[]
  /** When supplied the group has one shared incoming path. An empty parent is the hub. */
  parent?: string
  children?: readonly string[]
  flags: number
}

export interface IUiTreeCoordinate {
  slug: string
  x: number
  y: number
}

export interface IUiTreeWords {
  held: string
  granted: string
  available: string
  locked: string
  fresh: string
  zoomIn: string
  zoomOut: string
  zoomFit: string
}
