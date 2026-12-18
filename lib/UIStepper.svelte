<script>
  import UIButton from "./UIButton.svelte";
  let { label, value = $bindable(0), min = 0, max = 100 } = $props();
</script>

<div class="orc-holder">
  <UIButton disabled={value <= min} label="Decrease" onclick={() => value--}>
    −
  </UIButton><output>{label} {value}</output><UIButton
    disabled={value >= max}
    label="Increase"
    onclick={() => value++}
  >
    +
  </UIButton>
</div>
