<script lang="ts">
  import type { IOrcInventoryRow } from '@openrollclient/ui'

  import { ORCLootReveal } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const rows: readonly IOrcInventoryRow[] = [
    { key: 'l1', label: 'Rusty Key', quantity: 1, entity: undefined, disabledReason: '' },
    { key: 'l2', label: 'Health Potion', quantity: 2, entity: undefined, disabledReason: '' },
    { key: 'l3', label: 'Sealed Relic', quantity: 1, entity: undefined, disabledReason: 'The seal will not break here.' },
    { key: 'l4', label: 'Dragon Scale', quantity: 1, entity: undefined, disabledReason: '' },
  ]

  let open = $state(0)
  let doneCount = $state(0)
</script>

<ShowcaseSection
  id="sec-loot"
  title="Loot reveal"
  description="Staged reveal: the veil contains itself to the stage, cards land one by one, Continue closes and echoes done."
>
  <UIButton onclick={() => (open = 1)}>Open</UIButton>
  <div class="relative mt-2 h-72 overflow-hidden rounded-lg border border-zinc-800">
    <ORCLootReveal
      bind:open
      {rows}
      onDone={() => (doneCount += 1)}
    />
  </div>
  <p class="mt-2 text-xs text-zinc-500">done echoes: {doneCount}</p>
</ShowcaseSection>
