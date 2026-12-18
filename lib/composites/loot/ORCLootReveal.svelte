<script lang="ts">
  import type { IOrcInventoryRow } from '../inventory/types.js'

  import UIButton from '../../button/UIButton.svelte'
  import ORCard from '../../orcard/ORCard.svelte'
  import { EUiVeilFlags } from '../../parts/types.js'

  import './loot.css'

  import UIVeil from '../../parts/UIVeil.svelte'

  interface Props {
    rows: readonly IOrcInventoryRow[]
    open: number
    onDone?: () => void
  }

  let { rows, open = $bindable(0), onDone }: Props = $props()

  function finish(): void {
    open = 0
    onDone?.()
  }
</script>

<orc-loot data-open={open}>
  {#if open === 1}
    <UIVeil flags={EUiVeilFlags.Contained | EUiVeilFlags.Blocking} />
    {#each rows as row, index (row.key)}
      <orc-loot-card style="--i: {index}">
        {#if row.entity !== undefined}
          <ORCard
            entity={row.entity}
            variant="small"
          />
        {:else}
          <span>{row.label}</span>
        {/if}
      </orc-loot-card>
    {/each}
    <UIButton onclick={finish}>Continue</UIButton>
  {/if}
</orc-loot>
