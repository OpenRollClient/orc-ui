<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EUiHeadingFlags, EUiHeadingLevel, EUiHeadingRank } from './types'
  import './heading.css'

  interface Props {
    /** Semantic tag. Separate from `rank` on purpose — see heading.css. */
    level?: number
    /** Visual size. */
    rank?: number
    flags?: number
    children: Snippet
  }

  let { level = EUiHeadingLevel.H2, rank = EUiHeadingRank.Section, flags = EUiHeadingFlags.None, children }: Props = $props()

  const ornament = $derived(Flags.has(flags, EUiHeadingFlags.Ornament) ? 1 : 0)
</script>

<UIVisualRoot kind={EUiVisualRoot.Content}>
  <ui-heading
    data-rank={rank}
    data-ornament={ornament}
  >
    {#if level === EUiHeadingLevel.H1}
      <h1>{@render children()}</h1>
    {:else if level === EUiHeadingLevel.H3}
      <h3>{@render children()}</h3>
    {:else}
      <h2>{@render children()}</h2>
    {/if}
  </ui-heading>
</UIVisualRoot>
