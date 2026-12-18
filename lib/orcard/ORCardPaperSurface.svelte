<script lang="ts">
  import './paper-surface.css'

  interface Props {
    height: number | string
  }

  let { height }: Props = $props()
</script>

<orc-card-paper-surface
  aria-hidden="true"
  style:--card-paper-height={typeof height === 'number' ? height + 'cqw' : height}
></orc-card-paper-surface>
