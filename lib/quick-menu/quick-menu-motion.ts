import type { VisualItemGroups } from '../visual-root/visual-sequence.js'

const WINDOW_SECTIONS = ':scope > ui-window > :is(ui-window-header, ui-window-content, ui-window-footer)'
const ITEMS = [
  'ui-list-row, .ui-list-row, ui-preset-seat, [data-visual-sequence-item]',
  'button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"]',
  'h2, h3, p, li:not(:has(button, a[href])), article:not(:has(button, a[href]))',
].join(', ')
const ROOTS = ':scope > ui-visual-root:not([data-hidden="1"])'
const NESTED_ROOTS = 'ui-visual-root:not([data-hidden="1"])'

export function visualItemPaintRoots(item: HTMLElement): readonly HTMLElement[] {
  const mode = item.getAttribute('data-visual-sequence-item')
  if (mode === 'self') return [item]
  const selector = mode !== null ? NESTED_ROOTS : ROOTS
  const roots = [...item.querySelectorAll<HTMLElement>(selector)]
  return roots.length === 0 ? [item] : roots
}

const VIEWPORT_BUFFER_PX = 48

function isWithinSectionViewport(item: HTMLElement, sectionRect: DOMRect): boolean {
  if (sectionRect.height <= 0) return true
  const itemRect = item.getBoundingClientRect()
  if (itemRect.height <= 0 && itemRect.width <= 0) return true
  return itemRect.bottom >= sectionRect.top - VIEWPORT_BUFFER_PX && itemRect.top <= sectionRect.bottom + VIEWPORT_BUFFER_PX
}

export function quickMenuVisualItems(menu: HTMLElement, limit: number): VisualItemGroups {
  const groups: Array<readonly HTMLElement[]> = []
  for (const section of menu.querySelectorAll<HTMLElement>(WINDOW_SECTIONS)) {
    const sectionStart = groups.length
    const clipToViewport = section.localName === 'ui-window-content'
    const sectionRect = clipToViewport ? section.getBoundingClientRect() : null
    const allInSection: Array<readonly HTMLElement[]> = []
    for (const item of section.querySelectorAll<HTMLElement>(ITEMS)) {
      if (item.closest('ui-quick-menu') !== menu || item.closest('[hidden]')) continue
      const ancestor = item.parentElement?.closest(ITEMS) ?? null
      if (ancestor !== null && section.contains(ancestor)) continue
      const roots = visualItemPaintRoots(item)
      allInSection.push(roots)
      if (sectionRect === null || isWithinSectionViewport(item, sectionRect)) {
        groups.push(roots)
        if (groups.length >= limit) return groups
      }
    }
    if (groups.length === sectionStart && allInSection.length > 0) {
      for (const roots of allInSection) {
        groups.push(roots)
        if (groups.length >= limit) return groups
      }
    } else if (groups.length === sectionStart && section.childElementCount > 0) {
      groups.push([section])
    }
    if (groups.length >= limit) break
  }
  return groups
}
