<script>
  let { title, children, onclose } = $props();
</script>

<section class="orc-window" aria-label={title}>
  <header>
    <strong>{title}</strong>{#if onclose}<button
        aria-label="Close"
        onclick={onclose}
        type="button"
      >
        ×
      </button>{/if}
  </header>
  <div>{@render children?.()}</div>
</section>
