<script>
  let { children, ...attrs } = $props();
</script>

<div {...attrs} class="orc-holder">{@render children?.()}</div>
