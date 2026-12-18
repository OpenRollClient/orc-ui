<script>
  let { children, ...attrs } = $props();
</script>

<li {...attrs} class="orc-listitem">{@render children?.()}</li>
