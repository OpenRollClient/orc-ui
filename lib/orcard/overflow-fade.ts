import type { TActionCleanup } from '../parts/cleanup-types.js'

export function overflowFade(node: HTMLElement): TActionCleanup {
  let frame = 0
  function measure(): void {
    frame = 0
    const lineHeight = parseFloat(getComputedStyle(node).lineHeight)
    const clipped = node.scrollHeight > node.clientHeight + 1
    const roomForFade = Number.isFinite(lineHeight) && node.clientHeight > lineHeight * 3 + 1
    node.toggleAttribute('data-overflow-fade', clipped && roomForFade)
  }
  function schedule(): void {
    if (frame === 0) frame = requestAnimationFrame(measure)
  }
  const resize = new ResizeObserver(schedule)
  resize.observe(node)
  const changes = new MutationObserver(schedule)
  changes.observe(node, { characterData: true, childList: true, subtree: true })
  document.fonts.addEventListener('loadingdone', schedule)
  schedule()
  return {
    destroy(): void {
      resize.disconnect()
      changes.disconnect()
      document.fonts.removeEventListener('loadingdone', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
    },
  }
}
