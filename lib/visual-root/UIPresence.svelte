<script lang="ts">
  import type { Snippet } from 'svelte'

  import { surfacePresence } from './surface-motion.js'
  import './presence.css'

  interface Props {
    open: boolean
    prepared?: boolean
    children: Snippet
  }
  let { open, prepared = false, children }: Props = $props()
  let visited = $state(false)
  $effect(() => {
    if (open) visited = true
  })
</script>

{#if open || visited || prepared}
  <ui-presence use:surfacePresence={{ isVisible: open }}>
    {@render children()}
  </ui-presence>
{/if}
