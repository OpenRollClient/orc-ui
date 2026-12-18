<script>
  let { children, ...attrs } = $props();
</script>

<div {...attrs} class="orc-windowcontent">{@render children?.()}</div>
