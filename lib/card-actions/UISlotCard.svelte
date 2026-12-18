<script lang="ts">
  import type { Snippet } from 'svelte'

  import UISlot from '../slot/UISlot.svelte'

  import './card-hosts.css'

  interface Props {
    label: string
    selected?: boolean
    showActions?: boolean
    onpick?: () => void
    children?: Snippet
    actions?: Snippet | undefined
  }

  let { label, selected = false, showActions = false, onpick, children, actions }: Props = $props()
</script>

<ui-slot-card
  data-visual-sequence-item="self"
  data-selected={selected ? 1 : 0}
  data-show-actions={showActions ? 1 : 0}
  data-orc-card-flat
>
  <UISlot
    {label}
    filled={children === undefined ? 0 : 1}
    pressed={selected}
    {...onpick === undefined ? {} : { onPick: onpick }}
  >
    {#if children}{@render children()}{/if}
  </UISlot>
  {#if actions}
    <ui-slot-card-overlay>{@render actions()}</ui-slot-card-overlay>
  {/if}
</ui-slot-card>
