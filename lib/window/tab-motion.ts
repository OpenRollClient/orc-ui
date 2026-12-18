import { tick } from 'svelte'

import { animateSurfaceGeometry } from '../visual-root/surface-geometry.js'

interface IActiveTabTransition {
  transition: ViewTransition
  node: HTMLElement
  name: string
}

let active: IActiveTabTransition | undefined
let mutations = Promise.resolve()
const fallbackAnimations = new WeakMap<HTMLElement, Animation>()

function release(entry: IActiveTabTransition): void {
  if (active !== entry) return
  entry.node.style.viewTransitionName = entry.name
  entry.node.removeAttribute('data-tab-motion')
  active = undefined
  document.documentElement.removeAttribute('data-ui-tab-motion')
}

async function runTransition(node: HTMLElement | undefined, name: string, change: () => void | Promise<void>): Promise<void> {
  const previous = active
  if (previous !== undefined) {
    previous.transition.skipTransition()
    // Finish the earlier mutation before another snapshot; rapid presses retain
    // their intent order without waiting for the outgoing animation.
    await previous.transition.updateCallbackDone.catch(() => {})
    release(previous)
  }
  if (node === undefined) {
    await change()
    return
  }
  fallbackAnimations.get(node)?.cancel()
  if (typeof document.startViewTransition !== 'function') {
    const before = node.getBoundingClientRect()
    await change()
    await tick()
    if (!node.isConnected) return
    const animation = animateSurfaceGeometry(node, before, 0.4)
    if (animation !== undefined) fallbackAnimations.set(node, animation)
    return
  }
  const oldName = node.style.viewTransitionName
  node.style.viewTransitionName = name
  node.setAttribute('data-tab-motion', '1')
  document.documentElement.setAttribute('data-ui-tab-motion', '1')
  const transition = document.startViewTransition(async () => {
    await change()
    await tick()
  })
  void transition.ready.catch(() => {})
  const entry: IActiveTabTransition = { transition, node, name: oldName }
  active = entry
  void transition.finished.then(
    () => release(entry),
    () => release(entry),
  )
  await transition.updateCallbackDone
}

/** Serialize snapshots and mutations, not the animation, so fast clicks keep their order. */
export function transitionTab(node: HTMLElement | undefined, name: string, change: () => void | Promise<void>): Promise<void> {
  const next = mutations.catch(() => {}).then(() => runTransition(node, name, change))
  mutations = next
  return next
}
