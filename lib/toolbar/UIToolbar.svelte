<script lang="ts">
  import type { Snippet } from 'svelte'

  import './toolbar.css'

  interface Props {
    label?: string
    vertical?: number
    brand?: Snippet
    actions?: Snippet
    children: Snippet
  }

  let { label = '', vertical = 0, brand, actions, children }: Props = $props()
</script>

<ui-toolbar
  role="toolbar"
  data-vertical={vertical}
  aria-orientation={vertical === 1 ? 'vertical' : 'horizontal'}
  data-orc-input="chrome"
  aria-label={label === '' ? undefined : label}
>
  {#if brand}
    <ui-toolbar-brand>{@render brand()}</ui-toolbar-brand>
  {/if}
  <ui-toolbar-groups>{@render children()}</ui-toolbar-groups>
  {#if actions}
    <ui-toolbar-actions>{@render actions()}</ui-toolbar-actions>
  {/if}
</ui-toolbar>
