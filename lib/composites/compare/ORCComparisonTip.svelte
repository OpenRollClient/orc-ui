<script lang="ts">
  import './compare.css'
  import type { Snippet } from 'svelte'

  import type { IUiTooltipDescription } from '../../tooltip/description.js'

  import ORCard from '../../orcard/ORCard.svelte'
  import UITooltip from '../../tooltip/UITooltip.svelte'

  interface IORCComparisonTipOptions {
    entity: import('../../orcard/projection').ICardPresentation | undefined
    against: import('../../orcard/projection').ICardPresentation | undefined
    children: Snippet<[IUiTooltipDescription]>
  }

  let { entity, against, children }: IORCComparisonTipOptions = $props()
</script>

{#snippet comparisonTip()}
  <orc-compare>
    {#if entity !== undefined}
      <orc-compare-pane data-kicker="hovered">
        <ORCard
          {entity}
          variant="small"
        />
      </orc-compare-pane>
    {/if}
    {#if against !== undefined}
      <orc-compare-pane data-kicker="equipped">
        <ORCard
          entity={against}
          variant="small"
        />
      </orc-compare-pane>
    {/if}
  </orc-compare>
{/snippet}

<UITooltip
  wrap={1}
  tip={entity === undefined && against === undefined ? undefined : comparisonTip}
  {children}
/>
