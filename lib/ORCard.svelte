<script>
  let { title, subtitle, children, footer } = $props();
</script>

<article class="orc-card">
  <header>{subtitle}</header>
  <h3>{title}</h3>
  {@render children?.()}{#if footer}<footer>{@render footer()}</footer>{/if}
</article>
