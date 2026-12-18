import type { Action } from 'svelte/action'

import { createAnimatable } from '@openrollclient/tweens/browser'

/**
 * Game-card 3D treatment as a reusable Svelte action: pointer-tracking tilt
 * (perspective rotate toward the cursor), a hover lift, and a glare sheen that
 * follows the pointer — the "holographic card" feel. One implementation for
 * every card type; adopting it is a single `use:card3d` on the card root.
 *
 * Discipline (design-system motion rules):
 * - transform/opacity only; the rAF loop runs ONLY for the hovered card and
 *   stops after the release settles — idle cards cost nothing.
 * - ORC tweens smooth the pointer (tilt is eased, never raw), and
 *   the release snaps back with a small overshoot.
 * - Touch pointers are ignored (tilt is a hover affordance).
 */

export interface ICard3dOptions {
  /** Max tilt toward the pointer, degrees. */
  // ast-grep-ignore: strict-interfaces
  maxTiltDeg?: number | undefined
  /** Hover scale lift. */
  // ast-grep-ignore: strict-interfaces
  liftScale?: number | undefined
  /** Glare sheen peak opacity (0 disables the glare layer). */
  // ast-grep-ignore: strict-interfaces
  glare?: number | undefined
}

const SETTLE_MS = 650
const MAX_TILT_DEG = 7
const LIFT_SCALE = 1.03

function cardTransform(rotateX: number, rotateY: number, scale: number): string {
  return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, 1)`
}

export const CARD_3D_MIDDLE_RIGHT_TRANSFORM = cardTransform(0, MAX_TILT_DEG, LIFT_SCALE)

export const card3d: Action<HTMLElement, ICard3dOptions | undefined> = (node, options) => {
  // Flat search and detail windows keep the existing card art/layout without a
  // pointer listener, animation instance, sheen layer or per-frame work.
  if (node.closest('[data-orc-card-flat]') !== null) return {}
  const maxTilt = options?.maxTiltDeg ?? MAX_TILT_DEG
  const liftScale = options?.liftScale ?? LIFT_SCALE
  const glarePeak = options?.glare ?? 0.5

  // The card composes its own perspective, so no parent/layout changes needed.
  // Transitions must not fight the per-frame transform writes.
  node.style.transitionProperty = 'border-color, box-shadow, opacity, filter, background-color'

  // Glare sheen layer, clipped by the card's own rounded overflow.
  const sheen = document.createElement('div')
  sheen.setAttribute('aria-hidden', 'true')
  sheen.style.cssText =
    'position:absolute;inset:0;z-index:30;pointer-events:none;opacity:0;mix-blend-mode:overlay;background:radial-gradient(circle at var(--c3d-gx,50%) var(--c3d-gy,50%),rgba(255,255,255,0.55),rgba(255,255,255,0.12) 38%,transparent 62%);'
  if (glarePeak > 0) node.appendChild(sheen)

  const values = { rx: 0, ry: 0, scale: 1, gx: 50, gy: 50, glow: 0, px: 0, py: 0 }
  const anim = createAnimatable(values, {
    rx: { duration: 180, ease: 'outQuad' },
    ry: { duration: 180, ease: 'outQuad' },
    scale: { duration: 240, ease: 'outQuad' },
    gx: { duration: 140, ease: 'outQuad' },
    gy: { duration: 140, ease: 'outQuad' },
    glow: { duration: 260, ease: 'outQuad' },
    px: { duration: 180, ease: 'outQuad' },
    py: { duration: 180, ease: 'outQuad' },
  })

  let raf = 0
  let stopTimer = 0
  let running = false

  const applyFrame = (): void => {
    node.style.transform = cardTransform(values.rx, values.ry, values.scale)
    // Parallax hooks for inner layers (art shifts against the tilt).
    node.style.setProperty('--c3d-px', String(values.px))
    node.style.setProperty('--c3d-py', String(values.py))
    node.style.setProperty('--c3d-gx', `${values.gx}%`)
    node.style.setProperty('--c3d-gy', `${values.gy}%`)
    sheen.style.opacity = String(values.glow)
    if (running) raf = requestAnimationFrame(applyFrame)
  }

  const start = (): void => {
    window.clearTimeout(stopTimer)
    if (!running) {
      running = true
      raf = requestAnimationFrame(applyFrame)
    }
  }

  /** Keep the loop alive through the release settle, then go fully idle. */
  const stopAfterSettle = (): void => {
    window.clearTimeout(stopTimer)
    stopTimer = window.setTimeout(() => {
      running = false
      cancelAnimationFrame(raf)
      node.style.transform = ''
    }, SETTLE_MS)
  }

  const onPointerEnter = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse') return
    start()
    anim['scale']?.(liftScale)
    anim['glow']?.(glarePeak)
  }

  const onPointerMove = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse' || !running) return
    const rect = node.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    anim['rx']?.(-ny * maxTilt)
    anim['ry']?.(nx * maxTilt)
    anim['gx']?.(50 + nx * 38)
    anim['gy']?.(50 + ny * 38)
    anim['px']?.(nx)
    anim['py']?.(ny)
  }

  const onPointerLeave = (): void => {
    // Release: settle back with a slight overshoot, then stop the loop.
    anim['rx']?.(0, 520, 'outBack')
    anim['ry']?.(0, 520, 'outBack')
    anim['scale']?.(1, 420, 'outQuad')
    anim['glow']?.(0, 280, 'outQuad')
    anim['px']?.(0, 520, 'outBack')
    anim['py']?.(0, 520, 'outBack')
    stopAfterSettle()
  }

  // Keyboard parity: focus lifts the card (no tilt — there is no pointer).
  const onFocusIn = (): void => {
    start()
    anim['scale']?.(liftScale)
    anim['glow']?.(glarePeak * 0.5)
  }

  node.addEventListener('pointerenter', onPointerEnter)
  node.addEventListener('pointermove', onPointerMove)
  node.addEventListener('pointerleave', onPointerLeave)
  node.addEventListener('focusin', onFocusIn)
  node.addEventListener('focusout', onPointerLeave)

  return {
    destroy(): void {
      running = false
      anim.revert()
      window.clearTimeout(stopTimer)
      cancelAnimationFrame(raf)
      node.removeEventListener('pointerenter', onPointerEnter)
      node.removeEventListener('pointermove', onPointerMove)
      node.removeEventListener('pointerleave', onPointerLeave)
      node.removeEventListener('focusin', onFocusIn)
      node.removeEventListener('focusout', onPointerLeave)
      node.style.removeProperty('transform')
      node.style.removeProperty('transition-property')
      node.style.removeProperty('--c3d-px')
      node.style.removeProperty('--c3d-py')
      node.style.removeProperty('--c3d-gx')
      node.style.removeProperty('--c3d-gy')
      sheen.remove()
    },
  }
}
