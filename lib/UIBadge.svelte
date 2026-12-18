<script>
  let { children, ...attrs } = $props();
</script>

<span {...attrs} class="orc-badge">{@render children?.()}</span>
