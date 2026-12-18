<script lang="ts">
  import type { IOrcInventoryRow, IProps } from './types'

  import UIChip from '../../chip/UIChip.svelte'
  import ORCard from '../../orcard/ORCard.svelte'
  import UITooltip from '../../tooltip/UITooltip.svelte'

  import './inventory.css'
  import { EOrcInventoryDensity } from './types'

  let { rows, density = EOrcInventoryDensity.Grid, emptyLabel = '', onPick }: IProps = $props()

  const isChips = $derived(density === EOrcInventoryDensity.Chips)

  function pick(row: IOrcInventoryRow): void {
    if (row.disabledReason !== '') return
    onPick?.(row)
  }

  function press(event: KeyboardEvent, row: IOrcInventoryRow): void {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    pick(row)
  }
</script>

{#snippet face(row: IOrcInventoryRow)}
  {#if row.entity !== undefined}
    <ORCard
      entity={row.entity}
      variant="small"
    />
  {:else}
    <span>{row.label}</span>
  {/if}
{/snippet}

{#snippet gridRow(row: IOrcInventoryRow)}
  {#if row.disabledReason === ''}
    <orc-inventory-row
      role="button"
      tabindex={0}
      onclick={() => pick(row)}
      onkeydown={(event: KeyboardEvent) => press(event, row)}
    >
      {@render face(row)}
    </orc-inventory-row>
  {:else}
    <UITooltip text={row.disabledReason}>
      {#snippet children({ describedBy })}
        <orc-inventory-row
          aria-describedby={describedBy || undefined}
          role="button"
          data-disabled="1"
          aria-disabled="true"
          tabindex={-1}
        >
          {@render face(row)}
        </orc-inventory-row>
      {/snippet}
    </UITooltip>
  {/if}
{/snippet}

<orc-inventory data-density={density}>
  {#if rows.length === 0}
    {#if emptyLabel !== ''}
      <orc-inventory-empty>{emptyLabel}</orc-inventory-empty>
    {/if}
  {:else if isChips}
    {#each rows as row (row.key)}
      <UITooltip text={row.label}>
        <UIChip>
          <span>{row.label}</span>
          {#if row.quantity > 1}<b>×{row.quantity}</b>{/if}
        </UIChip>
      </UITooltip>
    {/each}
  {:else}
    {#each rows as row (row.key)}
      {@render gridRow(row)}
    {/each}
  {/if}
</orc-inventory>
