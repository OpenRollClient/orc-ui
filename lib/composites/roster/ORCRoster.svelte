<script lang="ts">
  import './roster.css'
  import type { IOrcRosterRow } from './types'

  import ORCPortrait from '../portrait/ORCPortrait.svelte'
  import { EUiMediaKind } from '../../media/kind.js'

  interface Props {
    rows: readonly IOrcRosterRow[]
    emptyLabel?: string
    expanded?: number
    onPick?: (row: IOrcRosterRow) => void
  }

  const { rows, emptyLabel = '', expanded = 0, onPick }: Props = $props()
</script>

{#if rows.length === 0}
  {#if emptyLabel !== ''}
    <orc-roster-empty>{emptyLabel}</orc-roster-empty>
  {/if}
{:else}
  <orc-roster data-expanded={expanded}>
    {#each rows as row (row.key)}
      <orc-roster-tile data-selected={row.selected}>
        {#if onPick}
          <button
            type="button"
            aria-label={row.label}
            aria-pressed={row.selected === 1}
            onclick={() => onPick(row)}
          >
            <ORCPortrait
              image={row.portrait}
              alt={row.label}
              down={row.down}
              kind={EUiMediaKind.Character}
            />
            {#if expanded === 1}<span class="roster-name">{row.label}</span>{#if row.sub}<span class="roster-sub">{row.sub}</span>{/if}{/if}
          </button>
        {:else}
          <ORCPortrait
            image={row.portrait}
            alt={row.label}
            down={row.down}
            kind={EUiMediaKind.Character}
          />
        {/if}
        {#if expanded !== 1 || onPick === undefined}<span class="roster-name">{row.label}</span>
          {#if row.sub}
            <span class="roster-sub">{row.sub}</span>
          {/if}{/if}
      </orc-roster-tile>
    {/each}
  </orc-roster>
{/if}
