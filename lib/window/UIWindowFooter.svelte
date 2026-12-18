<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children: Snippet } = $props()
</script>

<ui-window-footer>
  {@render children()}
</ui-window-footer>
