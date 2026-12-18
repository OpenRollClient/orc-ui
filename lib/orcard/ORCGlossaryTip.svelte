<script lang="ts">
  import './tip.css'
  import type { Snippet } from 'svelte'

  import type { IUiTooltipDescription } from '../tooltip/description.js'

  import UITooltip from '../tooltip/UITooltip.svelte'
  import { scrambleText } from '../secret/obfuscation.js'

  interface IORCGlossaryTipOptions {
    term: string
    /** Overrides the core lookup — for terms that are not attributes yet. */
    meaning?: string
    masked?: number
    children?: Snippet<[IUiTooltipDescription]>
  }

  const { term, meaning = '', masked = 0, children: content }: IORCGlossaryTipOptions = $props()

  // The caller supplies localized definitions.
  const shownTitle = $derived.by(() => {
    const raw = term
    return masked === 1 ? scrambleText(raw) : raw
  })
  const shownMeaning = $derived.by(() => {
    const raw = meaning
    return masked === 1 && raw !== '' ? scrambleText(raw) : raw
  })
  const shownTerm = $derived(masked === 1 ? scrambleText(term) : term)
</script>

{#snippet meaningTip()}
  <orc-glossary-tip-body>
    <strong>{shownTitle}</strong>
    <span>{shownMeaning}</span>
  </orc-glossary-tip-body>
{/snippet}

<UITooltip
  wrap={1}
  tip={shownMeaning === '' ? undefined : meaningTip}
>
  {#snippet children(description)}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (A definition receives focus to reveal help; it has no activation action.) -->
    <orc-glossary-term
      role={content === undefined ? 'term' : undefined}
      tabindex={content === undefined && description.describedBy !== '' ? 0 : undefined}
      aria-describedby={content === undefined ? description.describedBy || undefined : undefined}
    >
      {#if content}{@render content(description)}{:else}{shownTerm}{/if}
    </orc-glossary-term>
  {/snippet}
</UITooltip>
