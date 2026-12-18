<script lang="ts">
  import './status.css'
  import type { Snippet } from 'svelte'

  import type { IOrcStatusRow } from './types'

  import ORCGlossaryTip from '../../orcard/ORCGlossaryTip.svelte'
  import UIChip from '../../chip/UIChip.svelte'

  interface Props {
    rows: readonly IOrcStatusRow[]
    icon?: Snippet<[IOrcStatusRow]>
  }

  const { rows, icon }: Props = $props()
</script>

{#if rows.length > 0}
  <orc-status>
    {#each rows as row (row.key)}
      <ORCGlossaryTip
        term={row.label}
        meaning={row.meaning}
      >
        <UIChip
          label={row.label}
          tone={row.tone}
        >
          {#if icon}
            {@render icon(row)}
          {/if}
        </UIChip>
      </ORCGlossaryTip>
    {/each}
  </orc-status>
{/if}
