import type { Action } from 'svelte/action'

import { topLayer, topLayerAvailable } from '../parts/top-layer.js'

function supportsInterestInvokers(): boolean {
  return 'interestForElement' in HTMLButtonElement.prototype && 'interestForElement' in HTMLAnchorElement.prototype
}

// Interest Invokers keep the tooltip in the top layer but only open it after
// browser-managed pointer or keyboard interest. Unsupported/mixed content
// retains the established always-promoted tooltip behavior.
export const tooltipLayer: Action<HTMLElement> = tip => {
  const host = tip.parentElement
  if (host === null || !topLayerAvailable(tip)) return

  const invokers = host.querySelectorAll('button, a')
  const focusables = host.querySelectorAll('button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]')
  if (!supportsInterestInvokers() || invokers.length !== 1 || focusables.length !== 1) return topLayer(tip)

  const invoker = invokers.item(0)
  if (!(invoker instanceof HTMLButtonElement || invoker instanceof HTMLAnchorElement)) return topLayer(tip)

  const existingTarget = invoker.getAttribute('interestfor')
  if (existingTarget !== null && existingTarget !== tip.id) return topLayer(tip)

  const ownsInterestTarget = existingTarget === null
  if (ownsInterestTarget) invoker.setAttribute('interestfor', tip.id)
  tip.popover = 'hint'
  tip.dataset['interestInvoker'] = '1'

  return {
    destroy: (): void => {
      if (tip.matches(':popover-open')) tip.hidePopover()
      if (ownsInterestTarget && invoker.getAttribute('interestfor') === tip.id) invoker.removeAttribute('interestfor')
      tip.popover = null
      delete tip.dataset['interestInvoker']
    },
  }
}
