export interface IUiCrumbAction {
  readonly onPick: () => void
}

/** A UIBreadcrumb trail link; the final crumb renders as plain text because it is where the reader stands. */
export interface IUiCrumb extends Partial<IUiCrumbAction> {
  readonly label: string
  readonly href: string
}

/** A UITree row; a node with children renders as a disclosure branch, a childless node as a pickable leaf. */
export interface IUiTreeNode {
  readonly id: string
  readonly label: string
  readonly children: readonly IUiTreeNode[]
}

/** Sentinel cell in UIPagination's window: paint an ellipsis, never a page number. */
export const UI_PAGINATION_GAP = -1
