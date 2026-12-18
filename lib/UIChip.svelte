<script>
  let { children, ...attrs } = $props();
</script>

<span {...attrs} class="orc-chip">{@render children?.()}</span>
