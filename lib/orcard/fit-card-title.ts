import type { ActionReturn } from 'svelte/action'

export function fitCardTitle(node: HTMLElement): ActionReturn {
  let frame = 0
  function schedule(): void {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      node.style.setProperty('--title-fit', '1')
      const vertical = getComputedStyle(node).writingMode.startsWith('vertical')
      const natural = vertical ? node.scrollHeight : node.scrollWidth
      const available = vertical ? node.clientHeight : node.clientWidth
      if (natural <= 0 || available <= 0) return
      node.style.setProperty('--title-fit', String(Math.min(1, available / natural)))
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
