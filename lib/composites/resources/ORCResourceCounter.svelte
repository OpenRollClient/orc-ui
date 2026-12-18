<script lang="ts">
  import './resources.css'
  import type { Snippet } from 'svelte'

  import type { IOrcResourceRow } from './types'

  import { EUiChipMotionFlags } from '../../chip/types.js'
  import UIChip from '../../chip/UIChip.svelte'

  interface Props {
    rows: readonly IOrcResourceRow[]
    icon?: Snippet<[IOrcResourceRow]>
  }

  const { rows, icon }: Props = $props()

  const amountFormat = new Intl.NumberFormat('en', { useGrouping: true })
</script>

{#if rows.length > 0}
  <orc-resources>
    {#each rows as row (row.key)}
      <UIChip
        label={row.label}
        tone={row.tone}
        motion={EUiChipMotionFlags.Flash}
        flashKey={row.amount}
      >
        {#if icon}{@render icon(row)}{/if}
        <b>{amountFormat.format(row.amount)}</b>
      </UIChip>
    {/each}
  </orc-resources>
{/if}
