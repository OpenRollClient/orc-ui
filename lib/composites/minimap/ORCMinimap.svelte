<script lang="ts">
  import './minimap.css'
  import type { IOrcMinimapDot, IProps } from './types'

  let { rows, radius, size = 160 }: IProps = $props()

  const VIEW_RADIUS = 50
  const RIM_RADIUS = 47
  const FIELD_RADIUS = 42
  const DOT_RADIUS = 2.8

  const placed = $derived.by((): IOrcMinimapDot[] => {
    const safeRadius = radius > 0 ? radius : 1
    return rows.map(row => {
      const u = row.x / safeRadius
      const v = row.z / safeRadius
      const reach = Math.hypot(u, v)
      const fit = reach > 1 ? 1 / reach : 1
      return { key: row.key, x: u * fit * FIELD_RADIUS, z: v * fit * FIELD_RADIUS, kind: row.kind }
    })
  })
</script>

<orc-minimap style="--minimap-size: {size}px">
  <svg
    viewBox="-{VIEW_RADIUS} -{VIEW_RADIUS} {VIEW_RADIUS * 2} {VIEW_RADIUS * 2}"
    aria-hidden="true"
  >
    <circle
      data-part="rim"
      cx="0"
      cy="0"
      r={RIM_RADIUS}
    ></circle>
    {#each placed as dot (dot.key)}
      <circle
        data-part="dot"
        data-kind={dot.kind}
        cx={dot.x}
        cy={dot.z}
        r={DOT_RADIUS}
      ></circle>
    {/each}
  </svg>
</orc-minimap>
