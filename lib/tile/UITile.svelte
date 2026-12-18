<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiButtonDensity, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import Icon from '../icon/Icon.svelte'

  import { EUiTileVariant } from './types'
  import './tile.css'

  interface Props {
    /** Glyph; none when negative. */
    icon?: number
    fallbackIcon?: number
    variant?: number
    tint?: string
    image?: string
    label: string
    /** A small figure on the tile — a footprint, a count. Empty hides it. */
    badge?: string
    armed?: number
    disabled?: number
    dragId?: string
    dragVariant?: string
    onPick?: () => void
    face?: Snippet<[Snippet]>
  }

  let {
    variant = EUiTileVariant.Compact,
    icon = -1,
    fallbackIcon = -1,
    label,
    image = '',
    tint = '',
    badge = '',
    armed = 0,
    disabled = 0,
    dragId = '',
    dragVariant = '',
    onPick,
    face,
  }: Props = $props()
  let failedImage = $state('')
</script>

{#snippet artwork()}
  {#if image !== '' && failedImage !== image}
    <ui-tile-art style:--ui-tile-tint={tint === '' ? undefined : tint}>
      <img
        src={image}
        draggable="false"
        alt=""
        loading="lazy"
        decoding="async"
        onerror={() => (failedImage = image)}
      />
    </ui-tile-art>
  {:else if fallbackIcon >= 0}
    <Icon name={fallbackIcon} />
  {/if}
  {#if icon >= 0}<Icon name={icon} />{/if}
{/snippet}

<ui-tile
  data-drag-id={disabled === 0 && dragId !== '' ? dragId : undefined}
  data-drag-variant={dragVariant}
  data-armed={armed}
  data-variant={variant}
  data-custom-face={face ? '' : undefined}
>
  <UIButton
    density={EUiButtonDensity.Compact}
    intent={armed === 1 ? EUiButtonIntent.Commit : EUiButtonIntent.Quiet}
    pressed={armed}
    disabled={disabled === 1}
    {label}
    {...onPick === undefined ? {} : { onclick: onPick }}
  >
    {#if face}
      {@render face(artwork)}
    {:else}
      <ui-tile-face>
        {@render artwork()}
        <span>{label}</span>
        {#if badge !== ''}<em>{badge}</em>{/if}
      </ui-tile-face>
    {/if}
  </UIButton>
</ui-tile>
