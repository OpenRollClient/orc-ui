<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiTileVariant } from './types'
  import './tile.css'

  interface Props {
    variant?: number
    label?: string
    children: Snippet
  }

  let { variant = EUiTileVariant.Compact, label = '', children }: Props = $props()
</script>

<ui-tile-grid
  data-variant={variant}
  role="group"
  aria-label={label === '' ? undefined : label}>{@render children()}</ui-tile-grid
>
