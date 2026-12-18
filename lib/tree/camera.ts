interface IVector2<T=number> {x:T;y:T}

const DEFAULT_DURATION = 280
const REDUCED_DURATION = 190
const EASE_OUT = 'cubic-bezier(0.23, 0.65, 0.32, 1)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export interface IUiTreeCameraTransition {
  duration?: number
  easing?: string | ((progress: number) => number)
  reducedDuration?: number
}

interface ITreeCameraTarget {
  zoom: number
  /** Point in the canvas as a fraction of its width and height. Defaults to the point under the anchor. */
  point?: IVector2<number>
  /** Screen point where the canvas point should land. Defaults to the viewport center. */
  anchor?: IVector2<number>
}

interface ITreeCameraBinding {
  viewport(): HTMLElement | null | undefined
  canvas(): HTMLElement | undefined
  setZoom(viewport: HTMLElement, value: number): void
}

interface ITreeCameraMove {
  animation: Animation
  zoom: number
  width: number
  finish(completed: boolean): void
}

export function treeMidpoint(box: DOMRectReadOnly): IVector2<number> {
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

export function treeCanvasPoint(point: IVector2<number>, box: DOMRectReadOnly): IVector2<number> {
  return { x: (point.x - box.x) / box.width, y: (point.y - box.y) / box.height }
}

function frameTransform(before: DOMRectReadOnly, after: DOMRectReadOnly, transform: string, progress: number): Keyframe {
  const previous = treeMidpoint(before)
  const current = treeMidpoint(after)
  const remaining = 1 - progress
  const x = (previous.x - current.x) * remaining
  const y = (previous.y - current.y) * remaining
  const width = 1 + (before.width / after.width - 1) * remaining
  const height = 1 + (before.height / after.height - 1) * remaining
  return { transform: `translate(${x}px, ${y}px) scale(${width}, ${height})${transform === 'none' ? '' : ' ' + transform}` }
}

export function createTreeCamera(binding: ITreeCameraBinding) {
  let active: ITreeCameraMove | undefined

  function cancel(): void {
    if (active === undefined) return
    const move = active
    active = undefined
    move.animation.cancel()
    move.finish(false)
  }

  function place(view: HTMLElement, canvas: HTMLElement, zoom: number, point: IVector2<number>, anchor: IVector2<number>): void {
    binding.setZoom(view, zoom)
    const frame = view.getBoundingClientRect()
    const box = canvas.getBoundingClientRect()
    view.scrollBy({
      left: box.x + box.width * point.x - frame.x - anchor.x,
      top: box.y + box.height * point.y - frame.y - anchor.y,
      behavior: 'instant',
    })
  }

  function hold(): void {
    const view = binding.viewport()
    const canvas = binding.canvas()
    const move = active
    if (move === undefined || view == null || canvas === undefined) return
    const before = canvas.getBoundingClientRect()
    const frame = view.getBoundingClientRect()
    cancel()
    if (before.width === 0 || before.height === 0) return
    const zoom = move.zoom * (before.width / move.width)
    place(view, canvas, zoom, treeCanvasPoint(treeMidpoint(frame), before), { x: frame.width / 2, y: frame.height / 2 })
  }

  function move(target: ITreeCameraTarget, transition: IUiTreeCameraTransition = {}): Promise<boolean> {
    const view = binding.viewport()
    const canvas = binding.canvas()
    if (view == null || canvas === undefined) return Promise.resolve(false)
    const before = canvas.getBoundingClientRect()
    if (before.width === 0 || before.height === 0) return Promise.resolve(false)

    const frame = view.getBoundingClientRect()
    const anchor = target.anchor ?? treeMidpoint(frame)
    const point = target.point ?? treeCanvasPoint(anchor, before)
    cancel()
    place(view, canvas, target.zoom, point, { x: anchor.x - frame.x, y: anchor.y - frame.y })

    const duration = transition.duration ?? DEFAULT_DURATION
    const reduced = view.ownerDocument.defaultView?.matchMedia(REDUCED_MOTION).matches === true
    const time = reduced ? Math.min(duration, transition.reducedDuration ?? REDUCED_DURATION) : duration
    if (time <= 0) return Promise.resolve(true)

    const after = canvas.getBoundingClientRect()
    if (after.width === 0 || after.height === 0) return Promise.resolve(false)
    if (Math.abs(before.x - after.x) < 1 && Math.abs(before.y - after.y) < 1 && Math.abs(before.width - after.width) < 1 && Math.abs(before.height - after.height) < 1) return Promise.resolve(true)

    // Lay out the destination once. Only the canvas transform changes during the glide.
    const transform = getComputedStyle(canvas).transform
    const easing = transition.easing ?? EASE_OUT
    const keyframes =
      typeof easing === 'function'
        ? Array.from({ length: 17 }, (_, index) => frameTransform(before, after, transform, index === 0 ? 0 : index === 16 ? 1 : easing(index / 16)))
        : [frameTransform(before, after, transform, 0), frameTransform(before, after, transform, 1)]
    const animation = canvas.animate(keyframes, { duration: time, easing: typeof easing === 'string' ? easing : 'linear', fill: 'backwards' })
    return new Promise(resolve => {
      const move: ITreeCameraMove = { animation, zoom: target.zoom, width: after.width, finish: resolve }
      active = move
      animation.onfinish = () => {
        if (active !== move) return
        active = undefined
        resolve(true)
      }
    })
  }

  return {
    move,
    cancel,
    hold,
    get targetZoom() {
      return active?.zoom
    },
  }
}
