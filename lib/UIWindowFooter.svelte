<script>
  let { children, ...attrs } = $props();
</script>

<footer {...attrs} class="orc-windowfooter">{@render children?.()}</footer>
