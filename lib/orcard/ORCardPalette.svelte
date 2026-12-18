<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import { EUiTileVariant } from '../tile/types.js'
  import UITile from '../tile/UITile.svelte'

  import ORCardArtFrame from './ORCardArtFrame.svelte'
  import ORCardName from './ORCardName.svelte'
  import './palette-card.css'

  interface Props {
    label: string
    image?: string
    icon?: number
    tint?: string
    armed: number
    disabled?: number
    badge?: string
    variant?: number
    dragId?: string
    dragVariant?: string
    onPick: () => void
  }

  let { label, image = '', icon = EUiIconName.Card, tint = '', armed, disabled = 0, badge = '', variant = EUiTileVariant.Compact, dragId = '', dragVariant = '', onPick }: Props = $props()
</script>

<UITile
  {label}
  {image}
  fallbackIcon={icon}
  {tint}
  {armed}
  {disabled}
  {dragId}
  {dragVariant}
  {variant}
  {onPick}
>
  {#snippet face(artwork)}
    <ORCardArtFrame
      variant="palette"
      {artwork}
    >
      {#if badge}
        <orc-palette-figure><em>{badge}</em></orc-palette-figure>
      {/if}
      <ORCardName
        name={label}
        horizontal
        class="orc-palette-title"
      />
      {#if armed === 1}
        <orc-palette-ribbon aria-hidden="true">
          <Icon
            name={EUiIconName.Check}
            appearance={EUiIconAppearance.Plain}
          />
        </orc-palette-ribbon>
      {/if}
    </ORCardArtFrame>
  {/snippet}
</UITile>
