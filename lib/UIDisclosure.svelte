<script>
  let { summary, open = $bindable(false), children } = $props();
</script>

<details class="orc-panel" bind:open>
  <summary>{summary}</summary>{@render children?.()}
</details>
