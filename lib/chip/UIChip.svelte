<script lang="ts">
  import type { Snippet } from 'svelte'

  interface IGenericMedia { url?: string | URL | undefined }

  import { Flags } from '@openrollclient/flags'

  import { EUiChipMotionFlags } from './types.js'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconHolder, EUiIconName } from '../icon/types.js'
  import UIIconHolder from '../icon/UIIconHolder.svelte'
  import { EUiInputDensity } from '../input/types.js'
  import { EUiTone } from '../tone.js'
  import { EUiVisualRoot } from '../visual-root/types.js'

  import './chip.css'

  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  interface Props {
    /** Accessible name when the children snippet is icon-only. */
    label?: string
    tone?: number
    density?: number
    /** Leading medallion sources — media wins over iconName. */
    media?: IGenericMedia | undefined
    iconName?: number
    selected?: number
    disabled?: number
    /** `EUiChipMotionFlags`. */
    motion?: number
    /** Bump when the shown amount changes; fires the Flash sweep. */
    flashKey?: number
    /** The chip becomes pressable — a token you pick. */
    onPick?: () => void
    /** A trailing dismiss — a token you can take off. */
    onRemove?: () => void
    children?: Snippet
  }

  let {
    label = '',
    tone = EUiTone.Neutral,
    density = EUiInputDensity.Comfortable,
    media = undefined,
    iconName = -1,
    selected = 0,
    disabled = 0,
    motion = EUiChipMotionFlags.None,
    flashKey = 0,
    onPick,
    onRemove,
    children,
  }: Props = $props()

  const breathes = $derived(Flags.has(motion, EUiChipMotionFlags.Breathe) ? 1 : 0)
  const medallionSize = $derived(density === EUiInputDensity.Compact ? 14 : 16)

  let flashSeq = $state(0)
  let lastFlashKey = $state(-1)
  $effect(() => {
    const key = flashKey
    if (lastFlashKey !== -1 && key !== lastFlashKey && Flags.has(motion, EUiChipMotionFlags.Flash)) flashSeq += 1
    lastFlashKey = key
  })
</script>

<ui-chip
  data-tone={tone}
  data-density={density}
  data-selected={selected}
  data-disabled={disabled}
  data-breathe={breathes}
  aria-label={label === '' ? undefined : label}
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  {#if onPick}
    <button
      type="button"
      class="chip-hit"
      aria-label={label === '' ? 'Pick' : label}
      aria-pressed={selected === 1}
      disabled={disabled === 1}
      onclick={onPick}
    ></button>
  {/if}
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    {#if media !== undefined || iconName >= 0}
      <UIIconHolder
        holder={EUiIconHolder.Circle}
        {tone}
        size={medallionSize}
        {media}
        name={iconName}
      />
    {/if}
    {#if children}
      {@render children()}
    {:else}
      {label}
    {/if}
  </UIVisualRoot>
  {#if onRemove}
    <button
      type="button"
      class="chip-x"
      aria-label="Remove"
      disabled={disabled === 1}
      onclick={onRemove}
    >
      <Icon name={EUiIconName.Close} />
    </button>
  {/if}
  {#if flashSeq > 0}
    {#key flashSeq}
      <ui-chip-flash></ui-chip-flash>
    {/key}
  {/if}
</ui-chip>
