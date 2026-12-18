<script>
  let { label, value = $bindable(), ...attrs } = $props();
</script>

<label class="orc-field" data-kind="number">
  <span>{label}</span><input {...attrs} type="number" bind:value />
</label>
