import type { Action } from 'svelte/action'
import type { TransitionConfig } from 'svelte/transition'

import { visualItemPaintRoots } from '../quick-menu/quick-menu-motion.js'
import { UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from './surface-motion.js'
import { visualSequence } from './visual-sequence.js'

const MAX_ANIMATED_ITEMS = 64
const VIEWPORT_BUFFER_PX = 48
const ITEM_SELECTOR = '[data-visual-sequence-item], ui-preset-seat'
const lifecycles = new WeakMap<HTMLElement, (visible: boolean) => number>()

function viewportRectOf(container: HTMLElement): DOMRect | null {
  const viewport = container.closest('ui-window-content') ?? container
  if (!(viewport instanceof HTMLElement)) return null
  const rect = viewport.getBoundingClientRect()
  return rect.height > 0 ? rect : null
}

function isInViewport(node: HTMLElement, viewportRect: DOMRect | null): boolean {
  if (viewportRect === null) return true
  const rect = node.getBoundingClientRect()
  if (rect.height <= 0 && rect.width <= 0) return true
  return rect.bottom >= viewportRect.top - VIEWPORT_BUFFER_PX && rect.top <= viewportRect.bottom + VIEWPORT_BUFFER_PX
}

function isMenuAnimating(node: HTMLElement): boolean {
  const menu = node.closest('ui-quick-menu')
  if (!(menu instanceof HTMLElement)) return false
  return menu.getAnimations().length > 0
}

function isMenuClosing(node: HTMLElement): boolean {
  const menu = node.closest('ui-quick-menu')
  if (!(menu instanceof HTMLElement)) return false
  return menu.inert || menu.getAttribute('aria-hidden') === 'true'
}

function collectVisibleItems(container: HTMLElement): HTMLElement[] {
  const viewportRect = viewportRectOf(container)
  const visible: HTMLElement[] = []
  const fallback: HTMLElement[] = []
  for (const child of container.children) {
    if (!(child instanceof HTMLElement) || !child.matches(ITEM_SELECTOR)) continue
    if (typeof child.checkVisibility === 'function' && !child.checkVisibility({ contentVisibilityAuto: true })) continue
    if (fallback.length < MAX_ANIMATED_ITEMS) fallback.push(child)
    if (isInViewport(child, viewportRect)) {
      visible.push(child)
      if (visible.length >= MAX_ANIMATED_ITEMS) break
    }
  }
  return visible.length > 0 ? visible : fallback
}

export function visualListIntro(container: HTMLElement): () => TransitionConfig {
  return () => {
    lifecycles.get(container)?.(true)
    return { duration: 0 }
  }
}

export function visualListOutro(container: HTMLElement): () => TransitionConfig {
  return () => ({ duration: lifecycles.get(container)?.(false) ?? 0 })
}

/**
 * Coordinates staggered fade + directional swipe tweening across list items when a list
 * mounts, unmounts, switches tabs, or gains items inside an already-open surface.
 * When an enclosing `UIQuickMenu` is itself opening or closing, its own sequence owns motion.
 */
export const animateVisualList: Action<HTMLElement> = container => {
  const encountered = new WeakSet<Element>()
  let destroyed = false
  let batch: (readonly HTMLElement[])[] = []
  let exiting: (readonly HTMLElement[])[] = []
  const sequence = visualSequence(container, () => batch, MAX_ANIMATED_ITEMS)

  function reveal(nodes: Iterable<Node>, animate: boolean): void {
    const viewportRect = animate ? viewportRectOf(container) : null
    batch = []
    for (const node of nodes) {
      if (!(node instanceof HTMLElement) || !node.matches(ITEM_SELECTOR) || encountered.has(node)) continue
      encountered.add(node)
      if (animate && batch.length < MAX_ANIMATED_ITEMS && isInViewport(node, viewportRect)) batch.push(visualItemPaintRoots(node))
    }
    if (animate && batch.length > 0) sequence.play(true, UI_SURFACE_ENTER_MS, false)
    batch = []
  }

  queueMicrotask(() => {
    if (destroyed) return
    reveal(container.children, !isMenuAnimating(container))
  })
  const observer = new MutationObserver(records => {
    reveal(
      records.flatMap(record => [...record.addedNodes]),
      !isMenuAnimating(container),
    )
  })
  observer.observe(container, { childList: true })

  lifecycles.set(container, visible => {
    if (visible) {
      if (exiting.length > 0 && !isMenuAnimating(container)) {
        batch = exiting
        sequence.play(true, UI_SURFACE_ENTER_MS, false)
        batch = []
      }
      exiting = []
      return 0
    }
    if (isMenuClosing(container)) return 0
    const items = collectVisibleItems(container)
    exiting = items.map(visualItemPaintRoots)
    if (exiting.length === 0) return 0
    batch = exiting
    sequence.play(false, UI_SURFACE_EXIT_MS, false)
    batch = []
    return UI_SURFACE_EXIT_MS
  })

  return {
    destroy(): void {
      destroyed = true
      observer.disconnect()
      lifecycles.delete(container)
      sequence.clear()
    },
  }
}
