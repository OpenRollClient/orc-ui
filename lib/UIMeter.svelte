<script>
  let { label, value, max = 100 } = $props();
</script>

<label class="orc-field">
  {label}
  {value} / {max}<progress {max} {value}></progress>
</label>
