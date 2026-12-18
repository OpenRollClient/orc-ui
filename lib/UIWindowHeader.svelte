<script>
  let { children, ...attrs } = $props();
</script>

<header {...attrs} class="orc-windowheader">{@render children?.()}</header>
