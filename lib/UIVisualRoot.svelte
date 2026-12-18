<script>
  let { kind = "content", children, hidden = false } = $props();
</script>

<span class="orc-root" data-root={kind} {hidden}>{@render children?.()}</span>
