<script>
  let { children, ...attrs } = $props();
</script>

<aside {...attrs} class="orc-notice">{@render children?.()}</aside>
