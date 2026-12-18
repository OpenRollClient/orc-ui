import { UI_SURFACE_ENTER_EASE, UI_SURFACE_EXIT_EASE } from './motion-profile.js'

export type VisualItemGroups = readonly (readonly HTMLElement[])[]

export interface IVisualSequence {
  play: (visible: boolean, duration: number, observeNewItems?: boolean) => void
  clear: () => void
}

interface IVisualClip {
  animation: Animation
  from: number
  to: number
}

const MAX_STAGGER_MS = 144
const STAGGER_STEP_MS = 24
const DEFAULT_MAX_GROUPS = 8
const TRAVEL_PX = 18
const HIT_TARGETS = 'button, a[href], input, select, textarea, summary, [tabindex], [contenteditable], [role="button"], [role="link"], [role="menuitem"]'

export type TVisualSequenceAxis = 'horizontal' | 'vertical'

function position(clip: IVisualClip): number {
  if (clip.animation.playState === 'finished') return clip.to
  const progress = clip.animation.effect?.getComputedTiming().progress ?? 0
  return clip.from + (clip.to - clip.from) * progress
}

function slideAxisOf(root: HTMLElement): TVisualSequenceAxis | null {
  const explicit = root.closest('[data-visual-sequence-axis]')?.getAttribute('data-visual-sequence-axis')
  if (explicit === 'horizontal' || explicit === 'vertical') return explicit
  if (root.localName === 'ui-visual-root' && root.querySelector(HIT_TARGETS) === null) return 'horizontal'
  return null
}

function pose(progress: number, visible: boolean, axis: TVisualSequenceAxis | null): Keyframe {
  if (axis === null) return { opacity: progress }
  // Show: from-left (-X) or from-top (-Y) into position (0).
  // Hide: from position (0) out to right (+X) or bottom (+Y).
  const offset = visible ? (progress - 1) * TRAVEL_PX : (1 - progress) * TRAVEL_PX
  const translate = axis === 'horizontal' ? `${offset}px 0` : `0 ${offset}px`
  return { opacity: progress, translate }
}

/** Each group contains the paint roots of one item, sharing a delay. */
export function visualSequence(surface: HTMLElement, items: (limit: number) => VisualItemGroups, maxGroups = DEFAULT_MAX_GROUPS): IVisualSequence {
  const groupLimit = Math.max(1, maxGroups)
  const clips = new Map<HTMLElement, IVisualClip>()
  let observer: MutationObserver | undefined

  function clear(): void {
    observer?.disconnect()
    observer = undefined
    for (const clip of clips.values()) clip.animation.cancel()
    clips.clear()
  }

  function play(visible: boolean, duration: number, observeNewItems = true): void {
    const previous = new Map<HTMLElement, number>()
    for (const [root, clip] of clips) previous.set(root, position(clip))
    clear()
    if (duration === 0) return

    const started = performance.now()
    const target = visible ? 1 : 0
    const easing = visible ? UI_SURFACE_ENTER_EASE : UI_SURFACE_EXIT_EASE
    const seen = new Set<HTMLElement>()
    let admitted = 0

    function playItems(elapsed: number): void {
      if (elapsed >= duration || admitted === groupLimit) return
      const groups = items(groupLimit)
      const count = Math.min(groups.length, groupLimit)
      const stagger = Math.min(MAX_STAGGER_MS, duration * 0.55, Math.max(0, count - 1) * STAGGER_STEP_MS)
      const clipDuration = duration - stagger
      for (const [index, group] of groups.entries()) {
        if (index === count || admitted === groupLimit) break
        const order = visible ? index : count - 1 - index
        const delay = Math.max(0, (order * stagger) / Math.max(1, count - 1) - elapsed)
        const seenBefore = seen.size
        for (const root of group) {
          if (seen.has(root)) continue
          seen.add(root)
          const from = previous.get(root) ?? 1 - target
          const startDelay = previous.has(root) ? 0 : delay
          const remaining = Math.min(clipDuration, duration - elapsed - startDelay)
          if ((visible && from === target) || remaining <= 0) continue
          const axis = slideAxisOf(root)
          const animation = root.animate([pose(from, visible, axis), pose(target, visible, axis)], { delay: startDelay, duration: remaining, easing, fill: 'both' })
          const clip = { animation, from, to: target }
          clips.set(root, clip)
          if (visible) {
            void animation.finished.then(
              () => {
                if (clips.get(root) !== clip) return
                clips.delete(root)
                animation.cancel()
              },
              () => {},
            )
          }
        }
        if (seen.size > seenBefore) admitted++
      }
    }

    playItems(0)
    if (visible && observeNewItems && admitted < groupLimit) {
      observer = new MutationObserver(records => {
        if (records.some(record => Array.from(record.addedNodes).some(node => node.nodeType === Node.ELEMENT_NODE))) playItems(performance.now() - started)
        if (admitted === groupLimit) observer?.disconnect()
      })
      observer.observe(surface, { childList: true, subtree: true })
    }
  }

  return { play, clear }
}
