<script lang="ts">
  import type { Snippet } from 'svelte'

  import './palette.css'

  interface Props {
    tools: Snippet
    filters: Snippet
    children: Snippet
  }
  let { tools, filters, children }: Props = $props()
</script>

<ui-palette-browser>
  <ui-palette-tools>{@render tools()}</ui-palette-tools>
  <ui-palette-library>
    <ui-palette-filters>{@render filters()}</ui-palette-filters>
    <ui-palette-results>{@render children()}</ui-palette-results>
  </ui-palette-library>
</ui-palette-browser>
