<script lang="ts">
  import './readout.css'

  interface Props {
    label: string
    value: string
  }

  let { label, value }: Props = $props()
</script>

<ui-readout><span>{label}</span><strong>{value}</strong></ui-readout>
