<script>
  let { children, ...attrs } = $props();
</script>

<div {...attrs} class="orc-toolbar">{@render children?.()}</div>
