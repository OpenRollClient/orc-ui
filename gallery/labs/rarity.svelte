<script lang="ts">
  import { ORCRarityFrame } from '@openrollclient/ui'
  import { EOrcRarity } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const tiers: Array<[string, number]> = [
    ['Common', EOrcRarity.Common],
    ['Uncommon', EOrcRarity.Uncommon],
    ['Rare', EOrcRarity.Rare],
    ['Very Rare', EOrcRarity.VeryRare],
    ['Legendary', EOrcRarity.Legendary],
    ['Artifact', EOrcRarity.Artifact],
  ]
</script>

<ShowcaseSection
  id="sec-1"
  title="The rarity ramp"
  description="One frame per tier around untouched content — stroke and glow ride the shared rarity roles, never bespoke colors."
>
  <div class="flex max-w-sm flex-col gap-2">
    {#each tiers as [label, bit] (label)}
      <ORCRarityFrame rarity={bit}>
        <UIChip>{label}</UIChip>
      </ORCRarityFrame>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Flag values resolve to their dominant tier"
  description="Combined flags collapse like everywhere else in the kit; zero names no tier and falls back to the neutral stroke."
>
  <div class="flex max-w-sm flex-col gap-2">
    <ORCRarityFrame rarity={EOrcRarity.Common | EOrcRarity.Legendary}>
      <UIChip>Common + Legendary → Legendary</UIChip>
    </ORCRarityFrame>
    <ORCRarityFrame rarity={EOrcRarity.VeryRare | EOrcRarity.Artifact}>
      <UIChip>Very Rare + Artifact → Artifact</UIChip>
    </ORCRarityFrame>
    <ORCRarityFrame rarity={0}>
      <UIChip>No tier → neutral</UIChip>
    </ORCRarityFrame>
  </div>
</ShowcaseSection>
