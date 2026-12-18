<script>
  let { children, ...attrs } = $props();
</script>

<section {...attrs} class="orc-panel">{@render children?.()}</section>
