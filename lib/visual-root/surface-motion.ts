import type { Action } from 'svelte/action'
import type { TransitionConfig } from 'svelte/transition'

import type { VisualItemGroups } from './visual-sequence.js'

import { cubicOut, quadIn } from 'svelte/easing'

import { UI_SURFACE_ENTER_EASE, UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_EASE, UI_SURFACE_EXIT_MS } from './motion-profile.js'
import { visualSequence } from './visual-sequence.js'

export { UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from './motion-profile.js'

const RISE_PX = 12

interface ISurfaceFadeOptions {
  isExit: boolean
  isRising: boolean
  duration: number
}

export function surfaceFade(node: HTMLElement, options: Partial<ISurfaceFadeOptions> = {}): TransitionConfig {
  node.inert = options.isExit === true
  return {
    duration: Math.max(0, options.duration ?? (options.isExit ? UI_SURFACE_EXIT_MS : UI_SURFACE_ENTER_MS)),
    easing: options.isExit ? quadIn : cubicOut,
    css: progress => `opacity:${progress};${options.isRising === true ? `transform:translateY(${(1 - progress) * RISE_PX}px)` : ''}`,
  }
}

export interface ISurfacePresenceOptions {
  isVisible: boolean
  enterMs?: number
  exitMs?: number
  enterScale?: number
  exitScale?: number
  visualItems?: (node: HTMLElement, limit: number) => VisualItemGroups
  maxVisualItems?: number
  onVisibility?: (visible: boolean) => void
  onHidden?: () => void
}

const presenceControllers = new WeakMap<HTMLElement, (visible: boolean) => number>()

/** Keeps an outgoing surface alive when its owner removes the component. */
export function setSurfaceVisibility(node: HTMLElement, visible: boolean): number {
  return presenceControllers.get(node)?.(visible) ?? 0
}

/** Retained surfaces tween from the current pose without reading layout or computed styles. */
export const surfacePresence: Action<HTMLElement, ISurfacePresenceOptions> = (node, initial) => {
  let animation: Animation | undefined
  let options = initial
  let sequence: ReturnType<typeof visualSequence> | undefined
  let endsAt = 0
  let visible = initial.isVisible
  let retired = false
  let generation = 0
  let startOpacity = 0
  let endOpacity = 0
  let startScale = 1
  let endScale = 1

  function apply(next: boolean, first = false): number {
    if (!first && next === visible) return Math.max(0, endsAt - performance.now())
    const previous = animation
    const progress = previous?.playState === 'finished' ? 1 : previous?.effect?.getComputedTiming().progress
    const position = previous === undefined ? undefined : (progress ?? 0)
    const from = position === undefined ? Number(visible && !first) : startOpacity + (endOpacity - startOpacity) * position
    const fromScale = position === undefined ? (next ? (options.enterScale ?? 1) : 1) : startScale + (endScale - startScale) * position
    visible = next
    const version = ++generation
    node.inert = !next
    node.setAttribute('aria-hidden', next ? 'false' : 'true')
    options.onVisibility?.(next)
    const duration = Math.max(0, next ? (options.enterMs ?? UI_SURFACE_ENTER_MS) : (options.exitMs ?? UI_SURFACE_EXIT_MS))
    previous?.cancel()
    startOpacity = from
    endOpacity = next ? 1 : 0
    startScale = fromScale
    endScale = next ? 1 : (options.exitScale ?? 1)
    node.style.opacity = next ? '1' : '0'
    if (next) node.style.visibility = ''
    const finish = (): void => {
      if (retired || version !== generation) return
      animation = undefined
      endsAt = 0
      sequence?.clear()
      if (!next) {
        node.style.visibility = 'hidden'
        options.onHidden?.()
      }
    }
    const activeMs = duration * Math.abs(endOpacity - from)
    if (activeMs === 0) {
      finish()
      return 0
    }
    const frames: Keyframe[] =
      startScale === 1 && endScale === 1
        ? [{ opacity: from }, { opacity: endOpacity }]
        : [
            { opacity: from, scale: startScale },
            { opacity: endOpacity, scale: endScale },
          ]
    animation = node.animate(frames, { duration: activeMs, easing: next ? UI_SURFACE_ENTER_EASE : UI_SURFACE_EXIT_EASE, fill: 'backwards' })
    endsAt = performance.now() + activeMs
    void animation.finished.then(finish, () => {})
    if (options.visualItems !== undefined) {
      sequence ??= visualSequence(node, limit => options.visualItems?.(node, limit) ?? [], options.maxVisualItems)
      sequence.play(next, activeMs)
    } else {
      sequence?.clear()
    }
    return activeMs
  }
  presenceControllers.set(node, apply)
  apply(initial.isVisible, true)
  return {
    update: nextOptions => {
      options = nextOptions
      apply(options.isVisible)
    },
    destroy: (): void => {
      retired = true
      generation++
      presenceControllers.delete(node)
      if (visible) options.onVisibility?.(false)
      sequence?.clear()
      animation?.cancel()
    },
  }
}
