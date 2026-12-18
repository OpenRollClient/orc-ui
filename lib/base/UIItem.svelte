<script
  lang="ts"
  generics="T"
>
  import './item.css'
  import './item-group.css'
  import type { Snippet } from 'svelte'

  import type { IUiItemGroupContext } from './types.js'

  import { getContext } from 'svelte'

  import { UI_ITEM_GROUP_CONTEXT } from './types.js'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiVisualRoot, EUiVisualRootFlags } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  interface Props {
    data: T
    selected?: boolean
    disabled?: boolean
    /** This item's bit inside a UIItemGroup value — any `E*Flags` member. */
    flag?: number
    onSelect?: (data: T) => void
    /** Medallion art — an icon, a glyph, a tiny portrait. */
    icon?: Snippet<[T]>
    children: Snippet<[T]>
    /** Layout only — width and grid placement. Never paint. */
    class?: string
  }

  let { data, selected = false, disabled = false, flag = 0, onSelect, icon, children, class: className = '' }: Props = $props()

  const group = getContext<IUiItemGroupContext | undefined>(UI_ITEM_GROUP_CONTEXT)

  const isSelected = $derived(group !== undefined && flag !== 0 ? group.isSelected(flag) : selected)

  function choose(): void {
    if (disabled) return
    if (group !== undefined && flag !== 0) group.pick(flag)
    onSelect?.(data)
  }

  function handleKeydown(e: KeyboardEvent): void {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    choose()
  }
</script>

<div
  class="ui-item {className}"
  data-selected={isSelected ? 1 : 0}
  data-disabled={disabled ? 1 : 0}
  onclick={choose}
  onkeydown={handleKeydown}
  role="button"
  tabindex={disabled ? -1 : 0}
  aria-pressed={isSelected}
  aria-disabled={disabled}
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    {#if icon}
      <span class="item-medallion">{@render icon(data)}</span>
    {/if}
    <span class="item-body">{@render children(data)}</span>
  </UIVisualRoot>
  <UIVisualRoot
    kind={EUiVisualRoot.Overlay}
    flags={isSelected ? EUiVisualRootFlags.None : EUiVisualRootFlags.Hidden}
  >
    <span class="item-seal"><Icon name={EUiIconName.Check} /></span>
  </UIVisualRoot>
  <UIVisualRoot kind={EUiVisualRoot.Mask} />
</div>
