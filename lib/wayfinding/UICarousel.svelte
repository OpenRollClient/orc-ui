<script lang="ts">
  import type { Snippet } from 'svelte'

  import UIIconButton from '../button/UIIconButton.svelte'
  import { EUiIconName } from '../icon/types.js'

  import './wayfinding.css'

  interface Props {
    children: Snippet
  }

  let { children }: Props = $props()

  let track = $state<HTMLElement>()

  function step(direction: number): void {
    if (track === undefined) return
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
  }
</script>

<ui-carousel>
  <UIIconButton
    name={EUiIconName.Back}
    label="Previous panel"
    onclick={() => step(-1)}
  />
  <div bind:this={track}>
    {@render children()}
  </div>
  <UIIconButton
    name={EUiIconName.Forward}
    label="Next panel"
    onclick={() => step(1)}
  />
</ui-carousel>
