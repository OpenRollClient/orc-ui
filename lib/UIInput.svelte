<script>
  let { label, value = $bindable(), ...attrs } = $props();
</script>

<label class="orc-field" data-kind="text">
  <span>{label}</span><input {...attrs} type="text" bind:value />
</label>
