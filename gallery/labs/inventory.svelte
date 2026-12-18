<script lang="ts">
  import type { IOrcInventoryRow } from '@openrollclient/ui'

  import { ORCInventory } from '@openrollclient/ui'
  import { EOrcInventoryDensity } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const rows: readonly IOrcInventoryRow[] = [
    { key: 'r1', label: 'Longsword', quantity: 1, entity: undefined, disabledReason: '' },
    { key: 'r2', label: 'Torch', quantity: 3, entity: undefined, disabledReason: '' },
    { key: 'r3', label: 'Sealed Chest', quantity: 1, entity: undefined, disabledReason: 'Your hands are full.' },
  ]

  let picked = $state('')
</script>

<ShowcaseSection
  id="sec-1"
  title="Chips density"
  description="The holder's carried block. Quantity rides the chip; a disabled row explains itself through the kit tooltip."
>
  <ORCInventory
    {rows}
    density={EOrcInventoryDensity.Chips}
    emptyLabel="Nothing carried"
    onPick={row => (picked = row.key)}
  />
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Grid density"
  description="The pile panel's card grid. Rows without an entity fall back to their label."
>
  <ORCInventory
    {rows}
    density={EOrcInventoryDensity.Grid}
    onPick={row => (picked = row.key)}
  />
  <p class="mt-2 text-xs text-zinc-500">last pick: {picked === '' ? '—' : picked}</p>
</ShowcaseSection>

<ShowcaseSection
  id="sec-3"
  title="Empty"
  description="The empty part renders only when an emptyLabel is given."
>
  <ORCInventory
    rows={[]}
    density={EOrcInventoryDensity.Chips}
    emptyLabel="Nothing here"
  />
</ShowcaseSection>
