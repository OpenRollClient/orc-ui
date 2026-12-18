import type { TransitionConfig } from 'svelte/transition'

import { UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from '../visual-root/surface-motion.js'

export enum EMicroMotion {
  Group,
  Horizontal,
  Vertical,
}

interface IMicroTransition {
  shape: EMicroMotion
  out: boolean
}

interface IPose {
  opacity: number
  distance: number
}

interface IClip {
  animation: Animation
  from: IPose
  to: IPose
}

const SURFACE = '[data-micro-motion]'
const ROOTS = ':scope > ui-visual-root, .micro-submenu-groups > ui-visual-root, .micro-submenu-caption > ui-visual-root, ui-button > button > ui-visual-root'
const GROUP_TRAVEL_PX = 18
const GROUP_STAGGER_MS = 32
const GROUP_MAX_STAGGER_MS = 144
const SUBMENU_STAGGER_MS = 24
const SUBMENU_MAX_STAGGER_MS = 144
const SUBMENU_ENTER_MS = 260
const SUBMENU_EXIT_MS = 190
const HORIZONTAL_TRAVEL_PX = 30
const VERTICAL_TRAVEL_PX = 24
const SWIPE_EASING = 'cubic-bezier(.18, .72, .26, 1)'
const clips = new WeakMap<HTMLElement, IClip>()
const bounds = new WeakMap<HTMLElement, DOMRect>()
const captured = new WeakSet<HTMLElement>()
const rest: IPose = { opacity: 1, distance: 0 }

export function captureMicroRail(rail: HTMLElement): void {
  if (captured.has(rail)) return
  captured.add(rail)
  for (const group of rail.querySelectorAll<HTMLElement>('ui-micro-group[data-micro-motion]:not([data-micro-exiting])')) {
    bounds.set(group, group.getBoundingClientRect())
  }
  queueMicrotask(() => captured.delete(rail))
}

function pinOutgoingGroup(node: HTMLElement): void {
  const rail = node.closest('nav') ?? node.parentElement
  if (rail) captureMicroRail(rail)
  const rect = bounds.get(node) ?? node.getBoundingClientRect()
  bounds.delete(node)
  node.style.setProperty('--micro-exit-left', rect.left + 'px')
  node.style.setProperty('--micro-exit-top', rect.top + 'px')
  node.style.setProperty('--micro-exit-width', rect.width + 'px')
  node.style.setProperty('--micro-exit-height', rect.height + 'px')
}

function offset(node: HTMLElement, shape: EMicroMotion, out: boolean): number {
  if (shape === EMicroMotion.Group) return out ? GROUP_TRAVEL_PX : -GROUP_TRAVEL_PX
  if (shape === EMicroMotion.Vertical) return VERTICAL_TRAVEL_PX
  const trigger = node.parentElement?.querySelector('ui-tool-button')
  return trigger && node.getBoundingClientRect().right <= trigger.getBoundingClientRect().left + 1 ? HORIZONTAL_TRAVEL_PX : -HORIZONTAL_TRAVEL_PX
}

function currentPose(clip: IClip | undefined, fallback: IPose): IPose {
  if (!clip) return fallback
  if (clip.animation.playState === 'finished') return clip.to
  const progress = clip.animation.effect?.getComputedTiming().progress ?? 0
  return {
    opacity: clip.from.opacity + (clip.to.opacity - clip.from.opacity) * progress,
    distance: clip.from.distance + (clip.to.distance - clip.from.distance) * progress,
  }
}

function play(root: HTMLElement, vertical: boolean, hidden: IPose, out: boolean, duration: number, delay: number): void {
  const previous = clips.get(root)
  const from = currentPose(previous, out ? rest : hidden)
  const to = out ? hidden : rest
  previous?.animation.cancel()
  const keyframe = ({ opacity, distance }: IPose): Keyframe => ({
    opacity,
    translate: vertical ? '0 ' + distance + 'px' : distance + 'px 0',
  })
  const animation = root.animate([keyframe(from), keyframe(to)], {
    duration,
    delay: previous ? 0 : delay,
    easing: SWIPE_EASING,
    fill: out ? 'both' : 'backwards',
  })
  const clip = { animation, from, to }
  clips.set(root, clip)
  if (!out)
    void animation.finished.then(
      () => {
        if (clips.get(root) === clip) clips.delete(root)
      },
      () => {},
    )
}

/** Svelte owns the surface's lifetime and inert state. The clips only paint its visual roots. */
export function microTransition(node: HTMLElement, { shape, out }: IMicroTransition): TransitionConfig {
  const roots = [...node.querySelectorAll<HTMLElement>(ROOTS)].filter(root => root.closest(SURFACE) === node)
  const group = shape === EMicroMotion.Group
  if (out && group) pinOutgoingGroup(node)
  node.toggleAttribute('data-micro-exiting', out)

  const distance = offset(node, shape, out)
  const enter = group ? UI_SURFACE_ENTER_MS : SUBMENU_ENTER_MS
  const exit = group ? UI_SURFACE_EXIT_MS : SUBMENU_EXIT_MS
  const duration = out ? exit : enter
  const parentGroup = node.dataset.embedded === '1' ? node.parentElement?.closest('ui-micro-group[data-micro-motion]') : undefined
  const items = [...(parentGroup ?? node).querySelectorAll('ui-button > button')].filter(button => !group || button.closest('.micro-submenu') === null)
  const step = group ? GROUP_STAGGER_MS : SUBMENU_STAGGER_MS
  const maxStagger = group ? GROUP_MAX_STAGGER_MS : SUBMENU_MAX_STAGGER_MS
  const stagger = Math.min(step, maxStagger / Math.max(1, items.length))
  let end = duration
  for (const root of roots) {
    if (root.dataset.hidden === '1' || (!group && root.parentElement?.closest('button') && root.dataset.root === 'face')) continue
    const item = root.parentElement?.closest('button')
    const index = item ? items.indexOf(item) : -1
    const verticalSubmenu = shape === EMicroMotion.Vertical
    const order = verticalSubmenu && index >= 0 ? items.length - 1 - index : index
    const delay = (order + 1) * stagger
    const vertical = verticalSubmenu || (group && !item)
    play(root, vertical, { opacity: 0, distance: item ? -distance : distance }, out, duration, delay)
    end = Math.max(end, duration + delay)
  }
  return { duration: end }
}
