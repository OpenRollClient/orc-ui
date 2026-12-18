import { UI_GEOMETRY_EASE, UI_GEOMETRY_MS } from './motion-profile.js'

export function surfaceTransform(base: DOMRect, target: DOMRect, height = target.height): string {
  return `translate(${target.left - base.left}px, ${target.top - base.top}px) scale(${target.width / base.width}, ${height / base.height})`
}

export function animateSurfaceGeometry(node: HTMLElement, before: DOMRect, fromOpacity = 1): Animation | undefined {
  const after = node.getBoundingClientRect()
  if (before.width <= 0 || before.height <= 0 || after.width <= 0 || after.height <= 0) return undefined
  return node.animate(
    [
      { transformOrigin: 'top left', transform: surfaceTransform(after, before), opacity: fromOpacity },
      { transformOrigin: 'top left', transform: 'translate(0px, 0px) scale(1, 1)', opacity: 1 },
    ],
    { duration: UI_GEOMETRY_MS, easing: UI_GEOMETRY_EASE, fill: 'backwards' },
  )
}
