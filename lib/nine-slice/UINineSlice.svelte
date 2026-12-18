<script lang="ts">
  import './nine-slice.css'

  interface Props {
    source: string
    slice?: number
    width?: string
  }

  let { source, slice = 24, width = '1em' }: Props = $props()
</script>

<ui-nine-slice
  style:--ui-nine-slice-source={source}
  style:--ui-nine-slice-cut={slice}
  style:--ui-nine-slice-width={width}
  aria-hidden="true"
></ui-nine-slice>
