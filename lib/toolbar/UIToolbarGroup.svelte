<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiToolbarGroupFlags } from './types'
  import './toolbar.css'

  interface Props {
    /** `EUiToolbarGroupFlags`. */
    flags?: number
    label?: string
    children: Snippet
  }

  let { flags = EUiToolbarGroupFlags.None, label = '', children }: Props = $props()

  const spread = $derived(Flags.has(flags, EUiToolbarGroupFlags.Spread) ? 1 : 0)
  const stretch = $derived(Flags.has(flags, EUiToolbarGroupFlags.Stretch) ? 1 : 0)
</script>

<ui-toolbar-group
  role="group"
  data-spread={spread}
  data-stretch={stretch}
  aria-label={label === '' ? undefined : label}>{@render children()}</ui-toolbar-group
>
