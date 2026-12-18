import type { Action } from 'svelte/action'

import type { ISurfacePresenceOptions } from '../visual-root/surface-motion.js'

import { tick } from 'svelte'

import { topLayer, topLayerAvailable } from '../parts/top-layer.js'
import { surfacePresence } from '../visual-root/surface-motion.js'

const MENU_GAP_EM = 0.4
const MENU_MAX_HEIGHT_EM = 16

// Native anchor teardown crashes Chromium in the live board shell. Keep its
// clipping-free popover, but own only this menu's presentation geometry.
interface IDropdownLayerPlacement {
  anchor: HTMLElement
  widthRem: number
  fitContent: boolean
  beside: boolean
  /** Keep a scrolling toolbar on one side of its anchor, even on narrow viewports. */
  besideTrack: boolean
  gapEm: number
  withinStack: boolean
  instant: boolean
}

interface IDropdownLayer extends Partial<IDropdownLayerPlacement> {
  up: number
  open: number
}

export const dropdownLayer: Action<HTMLElement, IDropdownLayer> = (node, options) => {
  const host = options.anchor ?? node.parentElement
  const hide = (): void => {
    if (typeof node.hidePopover === 'function' && node.matches(':popover-open')) node.hidePopover()
  }
  const presenceOptions = (open: number): ISurfacePresenceOptions => ({
    isVisible: open === 1,
    onHidden: hide,
    ...(options.instant ? { enterMs: 0, exitMs: 0 } : {}),
  })
  const presence = surfacePresence(node, presenceOptions(options.open))
  const withinStack = options.withinStack === true
  if (host === null || (!withinStack && !topLayerAvailable(node)))
    return {
      update: (next: IDropdownLayer): void => {
        presence?.update?.(presenceOptions(next.open))
      },
      destroy: (): void => {
        presence?.destroy?.()
      },
    }
  const layer = withinStack ? undefined : topLayer(node)
  let direction = options.up
  let visible = options.open
  let beside = options.beside === true
  let alive = true

  const position = (): void => {
    if (visible === 0) return
    const bounds = host.getBoundingClientRect()
    const viewport = window.visualViewport
    const viewportLeft = viewport?.offsetLeft ?? 0
    const viewportTop = viewport?.offsetTop ?? 0
    const viewportWidth = viewport?.width ?? window.innerWidth
    const viewportHeight = viewport?.height ?? window.innerHeight
    const gutter = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
    const menuStyle = getComputedStyle(node)
    const fontSize = Number.parseFloat(menuStyle.fontSize)
    const gap = fontSize * (options.gapEm ?? MENU_GAP_EM)
    if (options.besideTrack) {
      const leftSpace = bounds.left - gap - viewportLeft - gutter
      const rightSpace = viewportLeft + viewportWidth - gutter - bounds.right - gap
      const opensRight = rightSpace >= leftSpace
      const space = Math.max(0, opensRight ? rightSpace : leftSpace)
      node.dataset['side'] = opensRight ? 'right' : 'left'
      node.style.setProperty('--dropdown-side-space', space + 'px')
      node.style.maxWidth = space + 'px'
      node.style.width = 'max-content'
      const size = node.getBoundingClientRect()
      node.style.left = (opensRight ? bounds.right + gap : bounds.left - gap - size.width) + 'px'
      const centered = (bounds.top + bounds.bottom - size.height) / 2
      const min = viewportTop + gutter
      const max = viewportTop + viewportHeight - gutter - size.height
      node.style.top = Math.max(min, Math.min(centered, max)) + 'px'
      return
    }
    if (options.fitContent) node.style.width = 'max-content'
    const preferredWidth = options.fitContent ? node.getBoundingClientRect().width : options.widthRem === undefined ? bounds.width : options.widthRem * gutter
    const width = Math.min(preferredWidth, Math.max(0, viewportWidth - gutter * 2))
    const above = Math.max(0, bounds.top - gap - viewportTop - gutter)
    const below = Math.max(0, viewportTop + viewportHeight - gutter - bounds.bottom - gap)
    node.style.width = `${width}px`
    const content = node.querySelector('ui-input-menu-content')
    const border = Number.parseFloat(menuStyle.borderTopWidth) + Number.parseFloat(menuStyle.borderBottomWidth)
    const desired = Math.min(MENU_MAX_HEIGHT_EM * fontSize, (content?.scrollHeight ?? node.scrollHeight) + border)
    const minLeft = viewportLeft + gutter
    const maxLeft = viewportLeft + viewportWidth - gutter - width
    const minTop = viewportTop + gutter
    const toRight = bounds.right + gap
    const toLeft = bounds.left - gap - width
    if (beside && (toRight <= maxLeft || toLeft >= minLeft)) {
      const availableHeight = Math.max(0, viewportHeight - gutter * 2)
      const height = Math.min(desired, availableHeight)
      const centredTop = (bounds.top + bounds.bottom - height) / 2
      node.style.maxHeight = `min(${MENU_MAX_HEIGHT_EM}em, ${availableHeight}px)`
      node.style.left = `${toRight <= maxLeft ? toRight : toLeft}px`
      node.style.top = `${Math.max(minTop, Math.min(centredTop, viewportTop + viewportHeight - gutter - height))}px`
      return
    }
    const preferAbove = direction === 1
    const useAbove = preferAbove ? above >= desired || above > below : below < desired && above > below
    node.style.maxHeight = `min(${MENU_MAX_HEIGHT_EM}em, ${useAbove ? above : below}px)`
    const height = Math.min(desired, useAbove ? above : below)
    const left = Math.min(Math.max(bounds.left, minLeft), maxLeft)
    const top = useAbove ? bounds.top - gap - height : bounds.bottom + gap
    node.style.left = `${left}px`
    node.style.top = `${Math.max(viewportTop + gutter, Math.min(top, viewportTop + viewportHeight - gutter - height))}px`
  }

  const raise = (): void => {
    if (withinStack || options.instant) return
    void tick().then(() => {
      if (!alive || visible === 0) return
      node.hidePopover()
      node.showPopover()
    })
  }
  raise()

  const positionOnScroll = (event: Event): void => {
    const target = event.target
    if (target instanceof Element && !target.contains(host)) return
    position()
  }
  let resizeFrame = 0
  const resize = new ResizeObserver(() => {
    if (resizeFrame !== 0) return
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0
      position()
    })
  })
  resize.observe(host)
  resize.observe(node)
  const visibility = new IntersectionObserver(entries => {
    if (visible === 1) node.style.visibility = entries[0]?.isIntersecting === true ? 'visible' : 'hidden'
  })
  visibility.observe(host)
  window.addEventListener('resize', position)
  window.addEventListener('scroll', positionOnScroll, true)
  window.visualViewport?.addEventListener('resize', position)
  window.visualViewport?.addEventListener('scroll', position)
  position()

  return {
    update: (next: IDropdownLayer): void => {
      direction = next.up
      beside = next.beside === true
      const reopening = visible === 0 && next.open === 1
      visible = next.open
      if (!withinStack && visible === 1 && !node.matches(':popover-open')) node.showPopover()
      presence?.update?.(presenceOptions(visible))
      if (visible === 1) position()
      // A new scrim can enter above a menu whose outro was interrupted.
      if (reopening) raise()
    },
    destroy: (): void => {
      alive = false
      presence?.destroy?.()
      cancelAnimationFrame(resizeFrame)
      resize.disconnect()
      visibility.disconnect()
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', positionOnScroll, true)
      window.visualViewport?.removeEventListener('resize', position)
      window.visualViewport?.removeEventListener('scroll', position)
      layer?.destroy?.()
    },
  }
}
