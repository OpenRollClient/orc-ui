<script lang="ts">
  import type { ICreatureCardData } from './creature'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiMediaKind } from '../media/kind.js'
  import MediaBackground from '../MediaBackground.svelte'

  import { isCreatureCardMasked } from './creature'

  interface Props {
    card: ICreatureCardData
  }

  let { card }: Props = $props()
</script>

{#if card.showsThreat}
  <orc-creature-threat>
    <span>{card.threat.label}</span>
    <strong
      class:masked={isCreatureCardMasked(card.threat)}
      aria-label={card.threat.accessible}>{card.threat.text}</strong
    >
    <orc-creature-accent aria-hidden="true"></orc-creature-accent>
  </orc-creature-threat>
{:else if card.classes.length > 0}
  <orc-creature-classes>
    {#each card.classes as mark (mark.slug)}
      <orc-creature-class
        title={mark.label}
        aria-label={mark.label}
        role="img"
      >
        <MediaBackground
          image={mark.image}
          kind={EUiMediaKind.Class}
        >
          {#snippet fallback()}<Icon name={EUiIconName.Classes} />{/snippet}
        </MediaBackground>
      </orc-creature-class>
    {/each}
  </orc-creature-classes>
{/if}
