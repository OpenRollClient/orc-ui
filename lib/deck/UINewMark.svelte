<script lang="ts">
  import { Flags } from '@openrollclient/flags'

  import { EUiNewMarkFlags } from './types'
  import './new-mark.css'

  interface Props {
    /** The localized word on the badge. */
    label: string
    /** `EUiNewMarkFlags`. The ring fills the nearest positioned ancestor and takes its curve from `--new-radius`. */
    flags?: number
  }

  let { label, flags = EUiNewMarkFlags.Ring | EUiNewMarkFlags.Badge }: Props = $props()

  const ring = $derived(Flags.has(flags, EUiNewMarkFlags.Ring) ? 1 : 0)
  const badge = $derived(Flags.has(flags, EUiNewMarkFlags.Badge) ? 1 : 0)
  const inline = $derived(Flags.has(flags, EUiNewMarkFlags.Inline) ? 1 : 0)
</script>

<ui-new-mark data-inline={inline}>
  {#if ring === 1}
    <ui-new-mark-ring aria-hidden="true"></ui-new-mark-ring>
  {/if}
  {#if badge === 1}
    <ui-new-mark-badge>{label}</ui-new-mark-badge>
  {/if}
</ui-new-mark>
