<script lang="ts">
  import type { Snippet } from 'svelte'

  import UISlotCard from './UISlotCard.svelte'
  import './card-hosts.css'

  interface ICard {
    id: string
    label: string
  }

  interface Props {
    cards: readonly ICard[]
    label: string
    selected?: string
    onpick: (id: string) => void
    face: Snippet<[ICard]>
    actions?: Snippet<[ICard]>
  }

  let { cards, label, selected = '', onpick, face, actions }: Props = $props()
</script>

<ui-quick-menu-cards
  role="group"
  aria-label={label}
>
  {#each cards as card (card.id)}
    {#snippet cardActions()}{@render actions?.(card)}{/snippet}
    <UISlotCard
      label={card.label}
      selected={card.id === selected}
      onpick={() => onpick(card.id)}
      actions={actions === undefined ? undefined : cardActions}
    >
      {@render face(card)}
    </UISlotCard>
  {/each}
</ui-quick-menu-cards>
