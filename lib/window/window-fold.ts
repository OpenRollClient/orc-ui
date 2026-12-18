import { tick } from 'svelte'

import { UI_GEOMETRY_EASE, UI_SURFACE_ENTER_EASE, UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_EASE } from '../visual-root/motion-profile.js'
import { animateSurfaceGeometry, surfaceTransform } from '../visual-root/surface-geometry.js'

const FLIGHT_MS = 200
const IDENTITY = 'translate(0px, 0px) scale(1, 1)'

function dockOf(node: HTMLElement): DOMRect | undefined {
  const id = node.dataset['windowId']
  if (id === undefined) return undefined
  const button = node.ownerDocument.querySelector<HTMLElement>(`[data-window-restore="${CSS.escape(id)}"]`)
  if (button === null) return undefined
  button.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  const box = button.getBoundingClientRect()
  return box.width > 0 && box.height > 0 ? box : undefined
}

function playWindowFold(node: HTMLElement, before: DOMRect, alreadyFolded: boolean, collapsed: boolean, minimizing: boolean): (() => void) | undefined {
  const closing = collapsed || minimizing
  const fold = !alreadyFolded || !minimizing
  const duration = (fold ? UI_SURFACE_ENTER_MS : 0) + (minimizing ? FLIGHT_MS : 0)
  const split = fold ? UI_SURFACE_ENTER_MS / duration : 0

  node.dataset['windowFold'] = 'collapsed'
  const folded = node.getBoundingClientRect()
  node.dataset['windowFold'] = fold ? 'expanded' : 'collapsed'
  const base = node.getBoundingClientRect()
  if (base.width === 0 || base.height === 0 || folded.width === 0 || folded.height === 0) {
    delete node.dataset['windowFold']
    return undefined
  }

  const target = minimizing ? (dockOf(node) ?? folded) : folded
  const from = before.width > 0 ? before : base
  const foldedPlacement = surfaceTransform(base, folded, base.height)
  const animations: Animation[] = []
  const timing = { duration, fill: 'both' } as const
  const position: Keyframe[] =
    closing || minimizing
      ? [
          { transform: surfaceTransform(base, from, base.height), opacity: 1, offset: 0, easing: UI_GEOMETRY_EASE },
          ...(fold ? [{ transform: foldedPlacement, opacity: 1, offset: split, easing: UI_GEOMETRY_EASE }] : []),
        ]
      : [{ transform: surfaceTransform(base, from, base.height), easing: UI_GEOMETRY_EASE }, { transform: IDENTITY }]
  if (minimizing) position.push({ transform: surfaceTransform(base, target, (target.height / folded.height) * base.height), opacity: 0 })
  const travel = node.animate(position, timing)
  animations.push(travel)
  const locked: HTMLElement[] = []
  if (fold) {
    const flat = `scaleY(${(closing ? folded.height : from.height) / base.height})`
    for (const face of node.querySelectorAll(':scope > ui-visual-root')) {
      animations.push(
        face.animate(
          closing
            ? [{ transform: IDENTITY, easing: UI_GEOMETRY_EASE }, { transform: flat, offset: split }, { transform: flat }]
            : [{ transform: flat, easing: UI_GEOMETRY_EASE }, { transform: IDENTITY }],
          timing,
        ),
      )
    }
    for (const body of node.querySelectorAll<HTMLElement>(':scope > ui-window-content, :scope > ui-window-footer, :scope > ui-window-header > ui-tab-head')) {
      if (closing && !body.inert) {
        body.inert = true
        locked.push(body)
      }
      const visible = { opacity: 1, transform: 'translateY(0px)' }
      const hidden = { opacity: 0, transform: 'translateY(-0.4rem)' }
      animations.push(
        body.animate(closing ? [{ ...visible, easing: UI_SURFACE_EXIT_EASE }, { ...hidden, offset: split * 0.7 }, hidden] : [{ ...hidden, easing: UI_SURFACE_ENTER_EASE }, visible], timing),
      )
    }
  }

  let stopped = false
  const stop = (): void => {
    if (stopped) return
    stopped = true
    delete node.dataset['windowFold']
    for (const body of locked) body.inert = false
    for (const animation of animations) animation.cancel()
  }
  void travel.finished.then(stop, stop)
  return stop
}

import type { WindowActions } from '../host.js'
export function observeWindowPresentation(node: HTMLElement, id: string, windows: WindowActions): () => void {
  const canonical = windows.canonicalId(id)
  let collapsed = windows.isCollapsed(id) === 1
  let minimized = windows.isMinimized(id) === 1
  let maximized = windows.isMaximized(id) === 1
  let stopMotion: (() => void) | undefined
  let version = 0
  const unsubscribe = windows.onWindows.subscribe(change => {
    if (change.id !== canonical && change.id !== '') return
    const nextCollapsed = windows.isCollapsed(id) === 1
    const nextMinimized = windows.isMinimized(id) === 1
    const nextMaximized = windows.isMaximized(id) === 1
    if (collapsed === nextCollapsed && minimized === nextMinimized && maximized === nextMaximized) return
    const wasCollapsed = collapsed
    const wasMinimized = minimized
    const onScreen = node.getBoundingClientRect()
    const before = wasMinimized && onScreen.width === 0 ? dockOf(node) : onScreen
    const folding = nextMinimized || (!wasMinimized && maximized === nextMaximized && wasCollapsed !== nextCollapsed)
    collapsed = nextCollapsed
    minimized = nextMinimized
    maximized = nextMaximized
    stopMotion?.()
    stopMotion = undefined
    delete node.dataset['windowFold']
    const current = ++version
    if (windows.isOpen(id) === 0 || before === undefined) return
    if (nextMinimized || nextCollapsed) node.dataset['windowFold'] = wasCollapsed ? 'collapsed' : 'expanded'
    void tick().then(() => {
      if (current !== version || !node.isConnected) return
      if (folding) {
        stopMotion = playWindowFold(node, before, wasCollapsed, nextCollapsed, nextMinimized)
      } else {
        delete node.dataset['windowFold']
        const motion = animateSurfaceGeometry(node, before, wasMinimized ? 0.4 : 1)
        if (motion !== undefined) {
          const cancel = (): void => motion.cancel()
          stopMotion = cancel
          void motion.finished.then(
            () => {
              if (stopMotion === cancel) stopMotion = undefined
            },
            () => {},
          )
        }
      }
    })
  })
  return (): void => {
    version++
    unsubscribe()
    stopMotion?.()
    delete node.dataset['windowFold']
  }
}
