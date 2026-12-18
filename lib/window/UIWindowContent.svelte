<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children: Snippet } = $props()
</script>

<ui-window-content>
  {@render children()}
</ui-window-content>
