<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiMenuItem } from './types'

  import { pushDismissLayer } from '../parts/dismiss.js'
  import { EUiTooltipSide } from '../tooltip/types.js'
  import { surfacePresence } from '../visual-root/surface-motion.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import './menu.css'

  interface Props {
    items: readonly IUiMenuItem[]
    trigger: Snippet
    onPick?: (id: string) => void
    side?: number
  }

  let { items, trigger, onPick, side = EUiTooltipSide.Bottom }: Props = $props()

  let open = $state(0)
  let visited = $state(false)
  $effect(() => {
    if (open === 1) visited = true
  })

  function toggle(): void {
    open = open === 1 ? 0 : 1
  }

  function close(): void {
    open = 0
  }

  $effect(() => {
    if (open === 0) return
    return pushDismissLayer(close)
  })

  function pick(item: IUiMenuItem): void {
    if (item.disabled === 1) return
    onPick?.(item.id)
    close()
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
<ui-menu
  data-side={side}
  data-open={open}
  onclick={toggle}
>
  {@render trigger()}
  {#if open === 1}
    <button
      type="button"
      data-orc-input="window"
      aria-label="Close"
      onclick={event => {
        event.stopPropagation()
        close()
      }}
    ></button>
  {/if}
  {#if open === 1 || visited}
    <ui-menu-list
      use:surfacePresence={{ isVisible: open === 1 }}
      role="menu"
      tabindex="-1"
      data-orc-input="window"
      onclick={(event: MouseEvent) => event.stopPropagation()}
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
</ui-menu>
