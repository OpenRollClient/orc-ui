<script>
  let { label, value = $bindable(), ...attrs } = $props();
</script>

<label class="orc-field" data-kind="textarea">
  <span>{label}</span><textarea {...attrs} bind:value></textarea>
</label>
