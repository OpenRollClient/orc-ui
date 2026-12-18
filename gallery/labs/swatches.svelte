<script lang="ts">
  import { EUiSwatchFlags } from '@openrollclient/ui'
  import { UISwatch } from '@openrollclient/ui'
  import { UISwatchGrid } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface ILabSwatch {
    label: string
    tint: string
  }

  const GROUND: readonly ILabSwatch[] = [
    { label: 'grass', tint: 'var(--color-rarity-uncommon)' },
    { label: 'cobbles', tint: 'var(--color-ink-faint)' },
    { label: 'dirt', tint: 'var(--color-rarity-legendary)' },
    { label: 'water', tint: 'var(--color-action)' },
    { label: 'arcane', tint: 'var(--color-rarity-veryrare)' },
    { label: 'blood', tint: 'var(--color-danger)' },
  ]

  let armed = $state(0)
</script>

<ShowcaseSection
  id="swatches"
  title="Swatches"
  description="A swatch is a named colour FACE — a paint a brush can carry. The armed one is outlined in the action role; the Clear swatch is hatched instead of painted, so 'no paint' is a pick like any other. The tint is the caller's data, passed through as a css value; the kit never chooses a colour."
  code={'<UISwatchGrid label="Ground">\n  <UISwatch label="grass" tint={swatch.tint} armed={armed === 0 ? 1 : 0} onPick={() => (armed = 0)} />\n  <UISwatch label="Erase" flags={EUiSwatchFlags.Clear} armed={armed === -1 ? 1 : 0} onPick={() => (armed = -1)} />\n</UISwatchGrid>'}
>
  <div class="max-w-sm">
    <UISwatchGrid label="Ground">
      {#each GROUND as swatch, index (swatch.label)}
        <UISwatch
          label={swatch.label}
          tint={swatch.tint}
          armed={armed === index ? 1 : 0}
          onPick={() => (armed = index)}
        />
      {/each}
      <UISwatch
        label="Erase"
        flags={EUiSwatchFlags.Clear}
        armed={armed === -1 ? 1 : 0}
        onPick={() => (armed = -1)}
      />
    </UISwatchGrid>
  </div>
</ShowcaseSection>
