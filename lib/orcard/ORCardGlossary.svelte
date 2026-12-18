<script lang="ts">
  import type { IOrcGlossaryEntry } from './variants'

  import ORCGlossaryTip from './ORCGlossaryTip.svelte'
  import Icon from '../icon/Icon.svelte'

  import { hitDieIcon } from './assets'
  import { isGlossaryMasked } from './variants'
  import './glossary.css'

  interface Props {
    entries: IOrcGlossaryEntry[]
  }

  let { entries }: Props = $props()
</script>

<orc-card-reference>
  <dl data-columns={entries.length > 8 ? 3 : 2}>
    {#each entries as entry, index (index)}
      <div class:with-dice={entry.dice.length > 1}>
        <dt>
          <orc-card-concept-symbols aria-hidden="true">
            {#if entry.dice.length > 0}
              {#each entry.dice as sides, dieIndex (dieIndex)}
                <Icon src={hitDieIcon(sides)} />
              {/each}
            {:else}
              <Icon name={entry.icon} />
            {/if}
          </orc-card-concept-symbols>
          <ORCGlossaryTip
            term={entry.term}
            meaning={entry.meaning}
          >
            <strong>{entry.term}</strong>
          </ORCGlossaryTip>
          {#if entry.value !== ''}<span class:masked={isGlossaryMasked(entry)}>{entry.value}</span>{/if}
        </dt>
        <dd class:masked={isGlossaryMasked(entry)}>{entry.meaning}</dd>
      </div>
    {/each}
  </dl>
</orc-card-reference>
