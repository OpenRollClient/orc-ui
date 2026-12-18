<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiVisualRoot, EUiVisualRootFlags } from './types'
  import './visual-root.css'

  interface Props {
    kind?: number
    flags?: number
    children?: Snippet
  }

  let { kind = EUiVisualRoot.Face, flags = EUiVisualRootFlags.None, children }: Props = $props()

  const ROOT_NAME = ['face', 'content', 'overlay', 'mask', 'invite'] as const

  const hidden = $derived(Flags.has(flags, EUiVisualRootFlags.Hidden))
  const loop = $derived(Flags.has(flags, EUiVisualRootFlags.Loop) ? '1' : '0')
  const root = $derived(ROOT_NAME[kind] ?? 'face')
</script>

<ui-visual-root
  data-root={root}
  data-hidden={hidden ? '1' : '0'}
  data-loop={loop}
  inert={hidden ? true : undefined}
>
  {#if children}
    {@render children()}
  {/if}
</ui-visual-root>
