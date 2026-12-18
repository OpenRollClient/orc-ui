<script lang="ts">
  import type { Snippet } from "svelte";

  import "./label.css";

  let { children }: { children: Snippet } = $props();
</script>

<ui-label>{@render children()}</ui-label>
