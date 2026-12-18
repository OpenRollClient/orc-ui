<script lang="ts">
  import type { Snippet } from 'svelte'

  import './swatch.css'

  interface Props {
    label?: string
    children: Snippet
  }

  let { label = '', children }: Props = $props()
</script>

<ui-swatch-grid
  role="group"
  aria-label={label === '' ? undefined : label}>{@render children()}</ui-swatch-grid
>
