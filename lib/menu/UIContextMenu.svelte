<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiMenuItem } from './types'

  import { pushDismissLayer } from '../parts/dismiss.js'
  import { surfacePresence } from '../visual-root/surface-motion.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import './menu.css'

  interface Props {
    items: readonly IUiMenuItem[]
    children: Snippet
    onPick?: (id: string) => void
  }

  let { items, children, onPick }: Props = $props()

  let host = $state<HTMLElement>()
  let open = $state(0)
  let visited = $state(false)
  $effect(() => {
    if (open === 1) visited = true
  })
  let x = $state(0)
  let y = $state(0)

  function close(): void {
    open = 0
  }

  $effect(() => {
    if (open === 0) return
    return pushDismissLayer(close)
  })

  function at(event: MouseEvent): void {
    event.preventDefault()
    const rect = host?.getBoundingClientRect()
    x = event.clientX - (rect?.left ?? 0)
    y = event.clientY - (rect?.top ?? 0)
    open = 1
  }

  function pick(item: IUiMenuItem): void {
    if (item.disabled === 1) return
    onPick?.(item.id)
    close()
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<ui-context
  bind:this={host}
  oncontextmenu={at}
>
  {@render children()}
  {#if open === 1}
    <button
      type="button"
      data-orc-input="window"
      aria-label="Close"
      onclick={close}
    ></button>
  {/if}
  {#if open === 1 || visited}
    <ui-menu-list
      use:surfacePresence={{ isVisible: open === 1 }}
      role="menu"
      tabindex="-1"
      data-orc-input="window"
      style:left="{x}px"
      style:top="{y}px"
    >
      <UIVisualRoot />
      {#each items as item (item.id)}
        <ui-menu-item role="none">
          <button
            type="button"
            role="menuitem"
            aria-disabled={item.disabled === 1 ? true : undefined}
            onclick={() => pick(item)}>{item.label}</button
          >
        </ui-menu-item>
      {/each}
    </ui-menu-list>
  {/if}
</ui-context>
