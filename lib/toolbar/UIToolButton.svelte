<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IGameIconSprite } from '../icon/atlas.js'

  import { EUiButtonDensity, EUiButtonIntent } from '../button/types.js'
  import UIIconButton from '../button/UIIconButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import { EUiTooltipSide } from '../tooltip/types.js'
  import UITooltip from '../tooltip/UITooltip.svelte'

  import './toolbar.css'
  import { EUiToolButtonVariant } from './types'

  interface Props {
    name?: number
    sprite?: IGameIconSprite
    iconAppearance?: number
    label: string
    /** Tip text; the label when empty. */
    tip?: string
    showTooltip?: boolean
    lockedHint?: string
    side?: number
    /** Milliseconds of hover interest before the tip appears. */
    tipDelayMs?: number
    /** Milliseconds the tip takes to fade in and out. */
    tipFadeMs?: number
    /** The idle face. Armed always wears Commit. */
    intent?: number
    variant?: number
    armed?: number
    /** A warning ring — the next press is the one that lands. */
    alert?: number
    muted?: number
    disabled?: number
    disclosure?: number
    clickOnly?: boolean
    expanded?: boolean
    controls?: string
    overlay?: Snippet
    onclick?: (event: MouseEvent) => void
  }

  let {
    name = -1,
    sprite,
    iconAppearance = EUiIconAppearance.Painted,
    label,
    tip = '',
    showTooltip = true,
    lockedHint = '',
    side = EUiTooltipSide.Top,
    tipDelayMs,
    tipFadeMs,
    intent = EUiButtonIntent.Ghost,
    variant = EUiToolButtonVariant.Standard,
    armed,
    alert = 0,
    muted = 0,
    disabled = 0,
    disclosure = 0,
    clickOnly = false,
    expanded,
    controls,
    overlay,
    onclick,
  }: Props = $props()
  const active = $derived(armed === 1 || (disclosure === 1 && expanded === true))
</script>

<ui-tool-button
  data-variant={variant}
  data-armed={active ? 1 : 0}
  data-alert={alert}
  data-muted={muted}
  data-disclosure={disclosure}
  data-click-only={clickOnly ? '' : undefined}
  data-locked={lockedHint === '' ? 0 : 1}
>
  <UITooltip
    text={showTooltip ? lockedHint || tip || label : ''}
    wrap={lockedHint === '' ? 0 : 1}
    {side}
    delayMs={tipDelayMs}
    fadeMs={tipFadeMs}
  >
    <UIIconButton
      {name}
      {...sprite ? { sprite } : {}}
      {iconAppearance}
      {...armed === undefined ? {} : { pressed: armed }}
      intent={active ? EUiButtonIntent.Commit : intent}
      density={EUiButtonDensity.Comfortable}
      disabled={disabled === 1 || lockedHint !== ''}
      focusableWhenDisabled={lockedHint !== ''}
      {label}
      {...expanded === undefined ? {} : { expanded }}
      {...controls === undefined ? {} : { controls }}
      {...overlay !== undefined || lockedHint !== '' || disclosure === 1 ? { overlay: cornerMark } : {}}
      {...onclick === undefined ? {} : { onclick }}
    />
  </UITooltip>
</ui-tool-button>

{#snippet cornerMark()}
  {#if overlay !== undefined}
    {@render overlay()}
  {:else if lockedHint !== ''}
    <Icon
      name={EUiIconName.Locked}
      appearance={EUiIconAppearance.Plain}
      size={11}
    />
  {:else}
    <ui-tool-disclosure></ui-tool-disclosure>
  {/if}
{/snippet}
