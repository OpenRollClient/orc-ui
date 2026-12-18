<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children, fitTabs = false }: { children: Snippet; fitTabs?: boolean } = $props()
  let header = $state<HTMLElement>()
  let inline = $state(false)

  function length(value: string): number {
    return Number.parseFloat(value) || 0
  }

  function outerWidth(element: HTMLElement): number {
    const style = getComputedStyle(element)
    return element.offsetWidth + length(style.marginInlineStart) + length(style.marginInlineEnd)
  }

  $effect(() => {
    const node = header
    if (!fitTabs || node === undefined) return
    let frame = 0

    function measure(): void {
      if (node === undefined) return
      const head = node.querySelector<HTMLElement>(':scope > ui-tab-head')
      const controls = head?.querySelector<HTMLElement>(':scope > ui-tab-navigation')
      const strip = controls?.querySelector<HTMLElement>(':scope > ui-tab-strip')
      if (head == null || strip == null || controls == null || head.clientWidth === 0) {
        inline = false
        return
      }

      const style = getComputedStyle(node)
      const available = node.clientWidth - length(style.paddingInlineStart) - length(style.paddingInlineEnd)
      const leading = head.previousElementSibling
      const actions = node.querySelector<HTMLElement>(':scope > ui-window-actions')
      const titleWidth = leading === null ? 0 : length(getComputedStyle(leading).flexBasis)
      const items = Array.from(strip.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
      const tabWidth = items.reduce((width, item) => width + outerWidth(item), 0)
      const stripGaps = Math.max(0, items.length - 1) * length(getComputedStyle(strip).columnGap)
      const hints = [...controls.querySelectorAll<HTMLElement>(':scope > button')]
      const hintWidth = hints.reduce((width, hint) => width + outerWidth(hint), 0) + hints.length * length(getComputedStyle(controls).columnGap)
      const tools = head.querySelector<HTMLElement>(':scope > ui-tab-tools')
      const toolsWidth = tools === null ? 0 : outerWidth(tools) + length(getComputedStyle(head).columnGap)
      const headerGaps = (Number(leading !== null) + Number(actions !== null)) * length(style.columnGap)
      inline = titleWidth + tabWidth + stripGaps + hintWidth + toolsWidth + (actions?.offsetWidth ?? 0) + headerGaps <= available
    }

    function schedule(): void {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    const sizes = new ResizeObserver(schedule)
    function refresh(): void {
      if (node === undefined) return
      sizes.disconnect()
      sizes.observe(node)
      for (const item of node.querySelectorAll(
        ':scope > ui-window-actions, :scope > ui-tab-head > ui-tab-navigation > ui-tab-strip > *, :scope > ui-tab-head > ui-tab-navigation > button, :scope > ui-tab-head > ui-tab-tools',
      ))
        sizes.observe(item)
      schedule()
    }

    const structure = new MutationObserver(refresh)
    structure.observe(node, { childList: true, subtree: true })
    refresh()
    return (): void => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      structure.disconnect()
    }
  })
</script>

<ui-window-header
  bind:this={header}
  data-tabs-inline={fitTabs && inline ? 1 : undefined}
>
  {@render children()}
</ui-window-header>
