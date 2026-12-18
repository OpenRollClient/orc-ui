interface IIconView {
  emit: (pixels: number) => void
  visible: boolean
  pixels: number
  width: number
  height: number
}

const views = new Map<HTMLElement, IIconView>()
let intersection: IntersectionObserver | undefined
let resize: ResizeObserver | undefined

function measure(view: IIconView): void {
  if (!view.visible) return
  const pixels = Math.ceil(Math.max(view.width, view.height) * Math.max(1, window.devicePixelRatio || 1))
  if (pixels <= 0 || pixels === view.pixels) return
  view.pixels = pixels
  view.emit(pixels)
}

function measureVisible(): void {
  for (const view of views.values()) measure(view)
}

export function watchGameIcon(node: HTMLElement, emit: (pixels: number) => void): () => void {
  if (views.size === 0) {
    if (typeof ResizeObserver !== 'undefined') {
      resize = new ResizeObserver(entries => {
        for (const entry of entries) {
          if (!(entry.target instanceof HTMLElement)) continue
          const view = views.get(entry.target)
          if (view === undefined) continue
          const box = entry.borderBoxSize[0]
          view.width = box?.inlineSize ?? entry.contentRect.width
          view.height = box?.blockSize ?? entry.contentRect.height
          measure(view)
        }
      })
    }
    if (typeof IntersectionObserver !== 'undefined') {
      intersection = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (!(entry.target instanceof HTMLElement)) continue
            const view = views.get(entry.target)
            if (view === undefined) continue
            view.visible = entry.isIntersecting
            if (view.visible) {
              resize?.observe(entry.target)
              view.width = entry.boundingClientRect.width
              view.height = entry.boundingClientRect.height
              measure(view)
            } else {
              resize?.unobserve(entry.target)
              if (view.pixels > 0) {
                view.pixels = 0
                view.emit(0)
              }
            }
          }
        },
        { rootMargin: '64px' },
      )
    }
    window.addEventListener('resize', measureVisible)
  }
  const view: IIconView = { emit, visible: intersection === undefined, pixels: 0, width: 0, height: 0 }
  views.set(node, view)
  if (intersection !== undefined) intersection.observe(node)
  else {
    resize?.observe(node)
    if (resize === undefined) {
      view.width = node.clientWidth
      view.height = node.clientHeight
      measure(view)
    }
  }
  return (): void => {
    views.delete(node)
    intersection?.unobserve(node)
    resize?.unobserve(node)
    if (views.size === 0) {
      intersection?.disconnect()
      resize?.disconnect()
      intersection = undefined
      resize = undefined
      window.removeEventListener('resize', measureVisible)
    }
  }
}
