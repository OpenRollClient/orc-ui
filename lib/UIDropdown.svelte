<script>
  let { label, value = $bindable(), options = [], ...attrs } = $props();
</script>

<label class="orc-field" data-kind="select">
  <span>{label}</span><select {...attrs} bind:value>
    {#each options as opt}<option value={opt}>{opt}</option>{/each}
  </select>
</label>
