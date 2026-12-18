<script>
  let { children, ...attrs } = $props();
</script>

<ul {...attrs} class="orc-list">{@render children?.()}</ul>
