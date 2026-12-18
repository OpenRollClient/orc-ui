export function centerSelectedTab(strip: HTMLElement, vertical: boolean): void {
  const first = strip.firstElementChild?.getBoundingClientRect()
  const last = strip.lastElementChild?.getBoundingClientRect()
  if (first === undefined || last === undefined) return
  const size = vertical ? strip.clientHeight : strip.clientWidth
  const content = vertical ? last.bottom - first.top : last.right - first.left
  if (size === 0) return
  const overflow = content > size + 1
  strip.toggleAttribute('data-overflow', overflow)
  if (!overflow) return

  const firstSize = vertical ? first.height : first.width
  const lastSize = vertical ? last.height : last.width
  strip.style.setProperty('--tab-strip-leading', Math.max(0, (size - firstSize) / 2) + 'px')
  strip.style.setProperty('--tab-strip-trailing', Math.max(0, (size - lastSize) / 2) + 'px')
  const cell = strip.querySelector(':scope > [data-selected="1"]')?.getBoundingClientRect()
  if (cell === undefined) return
  const viewport = strip.getBoundingClientRect()
  if (vertical) strip.scrollTop += cell.top - viewport.top + (cell.height - size) / 2
  else strip.scrollLeft += cell.left - viewport.left + (cell.width - size) / 2
}
