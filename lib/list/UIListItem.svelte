<script lang="ts">
  import type { Snippet } from 'svelte'

  import '../base/item.css'
  import '../base/item-group.css'

  import './list-item.css'

  import '../window/tab-item.css'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  let {
    label,
    selected = false,
    disabled = false,
    current,
    describedBy,
    icon,
    trailing,
    children,
    onClick,
    onPointerEnter,
    onPointerLeave,
  }: {
    label: string
    selected?: boolean
    disabled?: boolean
    current?: boolean
    describedBy?: string
    icon?: Snippet
    trailing?: Snippet
    children?: Snippet
    onClick?: () => void
    onPointerEnter?: () => void
    onPointerLeave?: () => void
  } = $props()
</script>

<div
  class="ui-item tab-item ui-list-row"
  data-selected={selected ? 1 : 0}
  data-disabled={disabled ? 1 : 0}
  data-orc-input="chrome"
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    <button
      type="button"
      {disabled}
      aria-label={label}
      aria-describedby={describedBy || undefined}
      aria-current={current ? 'page' : undefined}
      aria-pressed={current === undefined ? selected : undefined}
      onclick={onClick}
      onpointerenter={onPointerEnter}
      onpointerleave={onPointerLeave}
    >
      {#if icon}<span class="ui-list-icon">{@render icon()}</span>{/if}
      <span class="ui-list-label"
        >{label}{#if children}{@render children()}{/if}</span
      >
      {#if trailing}<span class="ui-list-trailing">{@render trailing()}</span>{/if}
    </button>
  </UIVisualRoot>
  <UIVisualRoot kind={EUiVisualRoot.Mask} />
</div>
