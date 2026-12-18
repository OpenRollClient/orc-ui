<script>
  let { label, checked = $bindable(), ...attrs } = $props();
</script>

<label class="orc-field" data-kind="checkbox">
  <span>{label}</span><input
    {...attrs}
    type="checkbox"
    role="switch"
    bind:checked
  />
</label>
