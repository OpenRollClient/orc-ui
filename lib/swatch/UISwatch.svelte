<script lang="ts">
  import { Flags } from '@openrollclient/flags'

  import { EUiSwatchFlags } from './types'
  import './swatch.css'

  interface Props {
    label: string
    /** The colour the face shows — data from the caller, passed through as a css value. */
    tint?: string
    armed?: number
    /** `EUiSwatchFlags`. */
    flags?: number
    onPick?: () => void
  }

  let { label, tint = '', armed = 0, flags = EUiSwatchFlags.None, onPick }: Props = $props()

  const clear = $derived(Flags.has(flags, EUiSwatchFlags.Clear) ? 1 : 0)
</script>

<ui-swatch
  data-armed={armed}
  data-clear={clear}
>
  <button
    type="button"
    style:--ui-swatch={tint === '' ? undefined : tint}
    aria-label={label}
    aria-pressed={armed === 1}
    onclick={onPick}
  ></button>
  <span>{label}</span>
</ui-swatch>
