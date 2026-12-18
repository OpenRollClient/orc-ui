<script lang="ts">
  import './entity-tip.css'
  import type { Snippet } from 'svelte'

  import type { IUiTooltipDescription } from '../../tooltip/description.js'

  import ORCard from '../../orcard/ORCard.svelte'
  import { EUiTooltipContent } from '../../tooltip/types.js'
  import UITooltip from '../../tooltip/UITooltip.svelte'

  interface IORCEntityTipOptions {
    /** A `[[prefix/slug|Name]]` wikilink; an unresolvable one tips nothing. */
    link: string
    resolve: (ref: {prefix: string; slug: string}) => Promise<import('../../orcard/projection').ICardPresentation | undefined>
    children: Snippet<[IUiTooltipDescription]>
  }

  const { link, resolve, children }: IORCEntityTipOptions = $props()

  const ref = $derived.by(() => {
    const match = /\[\[([^/|\]]+)\/([^|\]]+)\|/.exec(link)
    return match ? { prefix: match[1] ?? '', slug: match[2] ?? '' } : undefined
  })

  let entity = $state<import('../../orcard/projection').ICardPresentation | undefined>(undefined)
  $effect(() => {
    const target = ref
    entity = undefined
    if (target === undefined) {
      return
    }
    let alive = true
    void resolve(target).then(loaded => {
      if (alive) entity = loaded
    })
    return (): void => {
      alive = false
    }
  })
</script>

{#snippet entityTip()}
  <orc-entity-tip-card>
    {#if entity}<ORCard
      {entity}
      variant="tooltip"
    />{/if}
  </orc-entity-tip-card>
{/snippet}

<orc-entity-tip>
  <UITooltip
    wrap={1}
    content={EUiTooltipContent.Card}
    tip={entity === undefined ? undefined : entityTip}
    {children}
  />
</orc-entity-tip>
