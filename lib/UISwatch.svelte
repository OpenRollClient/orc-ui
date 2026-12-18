<script>
  let { label, value = $bindable() } = $props();
</script>

<label class="orc-field">
  {label}<input type="color" bind:value />
  {value}
</label>
