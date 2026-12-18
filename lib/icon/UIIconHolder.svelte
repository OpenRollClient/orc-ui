<script lang="ts">
  import './icon-holder.css'
  import type { Snippet } from 'svelte'

  interface IGenericMedia { url?: string | URL | undefined }

  import { Flags } from '@openrollclient/flags'

  import MediaBackground from '../MediaBackground.svelte'

  import { UI_DICE_FACETS } from './dice-facets'
  import Icon from './Icon.svelte'
  import { EUiIconAppearance, EUiIconStateFlags } from './types'

  interface Props {
    holder?: number
    /** EUiIconHolderVariant — five rim/face treatments, composable with any shape. */
    variant?: number
    state?: number
    tone?: number
    /** Outer size in px; every inner metric derives from it. */
    size?: number
    label?: string
    /** Sources, first match wins: children > media (masked) > image > glyph > name. */
    name?: number
    iconAppearance?: number
    image?: string
    glyph?: string
    media?: IGenericMedia | undefined
    /** Dice shapes + media only: build the die from per-face copies of the image. */
    dice3d?: number
    diceMotion?: number
    children?: Snippet
  }

  const {
    holder = 0,
    variant = 0,
    state = 0,
    tone = 0,
    size = 40,
    label = '',
    name = -1,
    iconAppearance = EUiIconAppearance.Painted,
    image = '',
    glyph = '',
    media = undefined,
    dice3d = 0,
    diceMotion = 0,
    children,
  }: Props = $props()

  const facets = $derived(dice3d === 1 && media !== undefined ? (UI_DICE_FACETS[holder] ?? []) : [])
  const fills = $derived(media !== undefined && facets.length === 0 ? 1 : 0)
  const mediaSrc = $derived(media === undefined ? '' : String(media.url))
</script>

<ui-icon-holder
  data-shape={holder}
  data-variant={variant}
  data-tone={tone}
  data-fill={fills}
  data-highlighted={Flags.has(state, EUiIconStateFlags.Highlighted) ? 1 : 0}
  data-active={Flags.has(state, EUiIconStateFlags.Active) ? 1 : 0}
  data-disabled={Flags.has(state, EUiIconStateFlags.Disabled) ? 1 : 0}
  data-spin={Flags.has(state, EUiIconStateFlags.Spin) ? 1 : 0}
  data-pulse={Flags.has(state, EUiIconStateFlags.Pulse) ? 1 : 0}
  data-glow={Flags.has(state, EUiIconStateFlags.Glow) ? 1 : 0}
  data-pressed={Flags.has(state, EUiIconStateFlags.Pressed) ? 1 : 0}
  data-cooldown={Flags.has(state, EUiIconStateFlags.Cooldown) ? 1 : 0}
  data-dice3d={facets.length > 0 ? 1 : 0}
  data-tumble={diceMotion & 1}
  data-rollin={(diceMotion & 2) === 2 ? 1 : 0}
  data-shimmer={(diceMotion & 4) === 4 ? 1 : 0}
  style="--icon-size: {size}px"
  role={label === '' ? undefined : 'img'}
  aria-label={label === '' ? undefined : label}
>
  <ui-icon-face></ui-icon-face>
  {#if facets.length > 0}
    <ui-icon-facets>
      {#each facets as facet (facet.id)}
        <ui-icon-facet
          data-facet={facet.id}
          style="--facet-clip: {facet.clip}; --facet-bright: {facet.brightness}; --facet-hi: {facet.hi}; --facet-lo: {facet.lo}"
        >
          <img
            src={mediaSrc}
            alt=""
            draggable="false"
            style="transform: {facet.transform}"
          />
          <i class="facet-shade"></i>
        </ui-icon-facet>
      {/each}
    </ui-icon-facets>
  {/if}
  <ui-icon-content>
    {#if children}
      {@render children()}
    {:else if media !== undefined && facets.length === 0}
      <MediaBackground
        image={media}
        alt={label}
      />
    {:else if image !== ''}
      <img
        src={image}
        decoding="async"
        alt={label}
        draggable="false"
      />
    {:else if glyph !== ''}
      <span class="glyph">{glyph}</span>
    {:else if name >= 0}
      <Icon
        {name}
        appearance={iconAppearance}
        {label}
      />
    {/if}
  </ui-icon-content>
</ui-icon-holder>
