<script lang="ts">
  import './item-group.css'
  import type { Snippet } from 'svelte'

  import type { IUiItemGroupContext } from './types'

  import { hasFlag } from '@openrollclient/flags/core'
  import { setContext } from 'svelte'

  import { EUiItemOrientation, EUiItemSelect, EUiItemVariant, nextItemGroupValue, UI_ITEM_GROUP_CONTEXT, UI_ITEM_VARIANT_NAME, UI_ITEM_VARIANT_ORIENT } from './types'

  interface Props {
    mode?: number
    variant?: number
    orientation?: number
    /** OR of the selected items' flags — hand it any `E*Flags` bits. */
    value?: number
    onchange?: (value: number) => void
    children: Snippet
    /** Layout only — width and grid placement. Never paint. */
    class?: string
  }

  let { mode = EUiItemSelect.Single, variant = EUiItemVariant.Plaque, orientation = EUiItemOrientation.Auto, value = $bindable(0), onchange, children, class: className = '' }: Props = $props()

  const orient = $derived(orientation === EUiItemOrientation.Horizontal ? 'h' : orientation === EUiItemOrientation.Vertical ? 'v' : (UI_ITEM_VARIANT_ORIENT[variant] ?? 'v'))

  const group: IUiItemGroupContext = {
    isSelected(flag: number): boolean {
      return flag !== 0 && hasFlag(value, flag)
    },
    pick(flag: number): void {
      const next = nextItemGroupValue(mode, value, flag)
      if (next === value) return
      value = next
      onchange?.(value)
    },
  }

  setContext(UI_ITEM_GROUP_CONTEXT, group)
</script>

<ui-item-group
  data-orc-input="chrome"
  data-variant={UI_ITEM_VARIANT_NAME[variant] ?? 'plaque'}
  data-orient={orient}
  class={className}
>
  {@render children()}
</ui-item-group>
