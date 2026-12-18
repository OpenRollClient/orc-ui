<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import Icon from '../icon/Icon.svelte'
  import { EUiTone } from '../tone.js'

  import { EUiNoticeFlags } from './types'
  import './notice.css'

  interface Props {
    tone?: number
    icon?: number
    /** `EUiNoticeFlags`. */
    flags?: number
    /** Plain copy; `children` wins when present. */
    text?: string
    children?: Snippet
  }

  let { tone = EUiTone.Neutral, icon = -1, flags = EUiNoticeFlags.None, text = '', children }: Props = $props()

  const quiet = $derived(Flags.has(flags, EUiNoticeFlags.Quiet) ? 1 : 0)
  const roomy = $derived(Flags.has(flags, EUiNoticeFlags.Roomy) ? 1 : 0)
</script>

<ui-notice
  role={quiet === 1 ? undefined : 'status'}
  data-tone={tone}
  data-quiet={quiet}
  data-roomy={roomy}
>
  {#if icon >= 0}<Icon name={icon} />{/if}
  {#if children}{@render children()}{:else}<span>{text}</span>{/if}
</ui-notice>
