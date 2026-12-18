<script>
  let { children, ...attrs } = $props();
</script>

<h3 {...attrs} class="orc-heading">{@render children?.()}</h3>
