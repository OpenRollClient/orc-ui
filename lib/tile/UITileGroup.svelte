<script lang="ts">
  import type { Snippet } from 'svelte'

  import UIPanelSection from '../panel/UIPanelSection.svelte'

  import UITileGrid from './UITileGrid.svelte'

  interface Props {
    title: string
    icon?: number
    children: Snippet
  }

  let { title, icon = -1, children }: Props = $props()
</script>

<UIPanelSection
  {title}
  {icon}
>
  <UITileGrid label={title}>{@render children()}</UITileGrid>
</UIPanelSection>
