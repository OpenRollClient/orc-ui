interface IVector2<T=number> {x:T;y:T}

import { attachViewportGestures } from '../viewport.js'

interface ITreeCameraGestureControls {
  hold(): void
  zoomBy(factor: number, anchor?: IVector2<number>): void
}

interface ITreePan {
  startX: number
  startY: number
  maxX: number
  maxY: number
  x: number
  y: number
  frame: number
}

const WHEEL_SCALE = 0.0018
const WHEEL_LIMIT = 160

/** Apply the input service's absolute drag and wheel deltas once per paint. */
export function attachTreeCameraGestures(view: HTMLElement, canvas: HTMLElement, id: string, controls: ITreeCameraGestureControls): () => void {
  const host = view.ownerDocument.defaultView
  if (host === null) return () => {}

  let pan: ITreePan | undefined
  let wheelFrame = 0
  let wheelDistance = 0
  let wheelAnchor: IVector2<number> | undefined

  function resetWheel(): void {
    if (wheelFrame !== 0) host?.cancelAnimationFrame(wheelFrame)
    wheelFrame = 0
    wheelDistance = 0
    wheelAnchor = undefined
  }

  function finishPan(): void {
    if (pan === undefined) return
    const finished = pan
    pan = undefined
    if (finished.frame !== 0) host?.cancelAnimationFrame(finished.frame)
    canvas.style.removeProperty('transform')
    view.scrollTo({ left: finished.x, top: finished.y, behavior: 'instant' })
  }

  const detach = attachViewportGestures(view, id, {
    beginPan() {
      resetWheel()
      controls.hold()
      const startX = view.scrollLeft
      const startY = view.scrollTop
      pan = {
        startX,
        startY,
        maxX: view.scrollWidth - view.clientWidth,
        maxY: view.scrollHeight - view.clientHeight,
        x: startX,
        y: startY,
        frame: 0,
      }
    },
    pan(x, y) {
      const current = pan
      if (current === undefined) return
      current.x = Math.min(current.maxX, Math.max(0, current.startX - x))
      current.y = Math.min(current.maxY, Math.max(0, current.startY - y))
      if (current.frame !== 0) return
      current.frame = host.requestAnimationFrame(() => {
        current.frame = 0
        const dx = current.startX - current.x
        const dy = current.startY - current.y
        canvas.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(var(--tree-zoom))`
      })
    },
    finish: finishPan,
    zoom(distance, cursor) {
      if (pan !== undefined) return
      wheelDistance += Math.max(-WHEEL_LIMIT, Math.min(WHEEL_LIMIT, distance))
      wheelAnchor = cursor
      if (wheelFrame !== 0) return
      wheelFrame = host.requestAnimationFrame(() => {
        const distance = wheelDistance
        const anchor = wheelAnchor
        resetWheel()
        if (distance === 0) return
        controls.hold()
        controls.zoomBy(Math.exp(distance * WHEEL_SCALE), anchor)
      })
    },
  })

  return () => {
    detach()
    resetWheel()
    finishPan()
  }
}
