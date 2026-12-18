import type { TActionCleanup } from '../parts/cleanup-types.js'

export function fitNotation(node: HTMLElement): TActionCleanup {
  let frame = 0
  function schedule(): void {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const line = node.firstElementChild
      if (!(line instanceof HTMLElement)) return
      node.style.setProperty('--notation-fit', '1')
      const natural = line.getBoundingClientRect().width
      if (natural <= 0 || node.clientWidth <= 0) return
      node.style.setProperty('--notation-fit', String(Math.min(1, node.clientWidth / natural)))
    })
  }
  const resize = new ResizeObserver(schedule)
  resize.observe(node)
  const content = new MutationObserver(schedule)
  content.observe(node, { childList: true, characterData: true, subtree: true })
  document.fonts.addEventListener('loadingdone', schedule)
  schedule()
  return {
    destroy(): void {
      resize.disconnect()
      content.disconnect()
      cancelAnimationFrame(frame)
      document.fonts.removeEventListener('loadingdone', schedule)
    },
  }
}
