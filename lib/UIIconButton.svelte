<script>
  import UIButton from "./UIButton.svelte";
  let { label, children, ...attrs } = $props();
</script>

<UIButton {label} {...attrs}>{@render children()}</UIButton>
