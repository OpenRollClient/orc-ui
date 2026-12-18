<script lang="ts">
  import type { IOrcResourceRow } from '@openrollclient/ui'

  import { ORCResourceCounter } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const rows: readonly IOrcResourceRow[] = [
    { key: 'orcoin', label: 'ORCoin', amount: 12450, tone: EUiTone.Warn },
    { key: 'shards', label: 'Shards', amount: 87, tone: EUiTone.Info },
    { key: 'dust', label: 'Dust', amount: 3, tone: EUiTone.Neutral },
  ]
</script>

<ShowcaseSection
  id="sec-1"
  title="Currency chips"
  description="Amounts group thousands and sit in tabular figures."
>
  <ORCResourceCounter {rows}>
    {#snippet icon(row)}
      {#if row.key === 'orcoin'}<Icon
          name={EUiIconName.Money}
          size={11}
        />{:else}<Icon
          name={EUiIconName.Wondrous}
          size={11}
        />{/if}
    {/snippet}
  </ORCResourceCounter>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Bare"
  description="No icon snippet, label + amount only."
>
  <ORCResourceCounter rows={rows.slice(0, 2)} />
</ShowcaseSection>
