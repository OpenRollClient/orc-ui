<script>
  let { label, value = $bindable(), ...attrs } = $props();
</script>

<label class="orc-field" data-kind="range">
  <span>{label}</span><input {...attrs} type="range" bind:value /><output>
    {value}
  </output>
</label>
