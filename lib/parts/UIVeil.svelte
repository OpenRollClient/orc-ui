<script lang="ts">
  import { Flags } from '@openrollclient/flags'

  import { surfaceFade, UI_SURFACE_ENTER_MS } from '../visual-root/surface-motion.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EUiVeilBlur, EUiVeilFlags } from './types'
  import './veil.css'

  interface Props {
    duration?: number
    blur?: number
    flags?: number
    /** Announced to assistive tech only when the veil is the dismiss target. */
    label?: string
    onDismiss?: () => void
  }

  let { duration = UI_SURFACE_ENTER_MS, blur = EUiVeilBlur.Medium, flags = EUiVeilFlags.None, label = '', onDismiss }: Props = $props()

  const contained = $derived(Flags.has(flags, EUiVeilFlags.Contained) ? 1 : 0)
  const blocking = $derived(Flags.has(flags, EUiVeilFlags.Blocking) ? 1 : 0)
</script>

<UIVisualRoot kind={EUiVisualRoot.Mask}>
  {#if onDismiss}
    <ui-veil
      in:surfaceFade|global={{ duration }}
      out:surfaceFade|global={{ duration, isExit: true }}
      data-blur={blur}
      data-contained={contained}
      data-blocking={blocking}
    >
      <button
        type="button"
        class="veil-hit"
        aria-label={label === '' ? 'Dismiss' : label}
        onclick={onDismiss}
      ></button>
    </ui-veil>
  {:else}
    <ui-veil
      in:surfaceFade|global={{ duration }}
      out:surfaceFade|global={{ duration, isExit: true }}
      data-blur={blur}
      data-contained={contained}
      data-blocking={blocking}
    ></ui-veil>
  {/if}
</UIVisualRoot>

<style>
  /* A dismissable veil is a real button, not a div with a click handler: it has
     to be reachable by keyboard and announceable, which the dropdown's own scrim
     already got right and everything else got wrong. */
  .veil-hit {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    cursor: default;
  }
</style>
