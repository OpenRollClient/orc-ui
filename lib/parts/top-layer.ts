import type { Action } from 'svelte/action'

// Components retain visibility and dismissal ownership. This action only
// promotes their surfaces out of clipping ancestors without acquiring focus.
export function topLayerAvailable(node: HTMLElement, supports?: string): boolean {
  if (typeof node.showPopover !== 'function' || !CSS.supports('anchor-scope', '--ui-layer') || !CSS.supports('position-area', 'top') || !CSS.supports('position-visibility', 'anchors-visible'))
    return false
  if (supports !== undefined && !CSS.supports(supports)) return false
  return true
}

export const topLayer: Action<HTMLElement, string | undefined> = (node, supports) => {
  if (!topLayerAvailable(node, supports)) return

  node.popover = 'manual'
  node.showPopover()

  return {
    destroy: (): void => {
      if (node.matches(':popover-open')) node.hidePopover()
      node.popover = null
    },
  }
}
