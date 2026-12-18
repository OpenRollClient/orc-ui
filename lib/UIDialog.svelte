<script>
  import UIButton from "./UIButton.svelte";
  let { title, trigger = "Open", children } = $props();
  let dialog;
</script>

<UIButton onclick={() => dialog.showModal()}>{trigger}</UIButton>
<dialog class="orc-window" bind:this={dialog} aria-label={title}>
  <header>{title}</header>
  <div>{@render children?.()}</div>
  <form method="dialog"><UIButton flags={2}>Close</UIButton></form>
</dialog>
