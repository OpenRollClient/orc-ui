<script>
  let { text, children } = $props();
  const id = $props.id();
</script>

<span class="orc-tip">
  {@render children(id)}<span role="tooltip" {id}>{text}</span>
</span>
