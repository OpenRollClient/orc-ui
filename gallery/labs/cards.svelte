<script lang="ts">


  import { ORCard } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface IDensity {
    variant: string
    label: string
    wide: number
  }

  const DENSITIES: readonly IDensity[] = [
    { variant: 'card', label: 'Card', wide: 0 },
    { variant: 'thumb', label: 'Thumb', wide: 0 },
    { variant: 'small', label: 'Small', wide: 0 },
    { variant: 'tooltip', label: 'Tooltip', wide: 1 },
    { variant: 'horizontal', label: 'Horizontal', wide: 1 },
  ]

  import {samples} from './cards.js'
  const loaded=1
</script>

<ShowcaseSection
  id="orcards"
  title="ORCards"
  description="One component for every entity card. The caller passes the entity and a density; the dispatcher derives the family (spell, class, creature, item…) and resolves what the seat may see. The picture itself is locked in /tests/ui/cards — this page only shows the API."
  code={'<ORCard entity={entity} />\n<ORCard entity={entity} variant="small" />'}
>
  {#if loaded === 0}
    <ui-lab-note>Loading entities…</ui-lab-note>
  {:else if samples.length === 0}
    <ui-lab-note>No entities loaded.</ui-lab-note>
  {/if}
  {#each samples as entity, index (index)}
    <ui-lab-group-label>Sample {index + 1}</ui-lab-group-label>
    <div
      class="grid items-start gap-4"
      style="grid-template-columns: repeat(7, minmax(0, 1fr))"
    >
      {#each DENSITIES as density (density.variant)}
        <div class={density.wide === 1 ? 'col-span-2' : ''}>
          <ui-lab-note class="mb-1">{density.label}</ui-lab-note>
          <ORCard
            {entity}
            variant={density.variant}
          />
        </div>
      {/each}
    </div>
  {/each}
</ShowcaseSection>
