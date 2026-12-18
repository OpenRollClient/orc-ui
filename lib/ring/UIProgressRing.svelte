<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiTone } from '../tone.js'

  import './ring.css'

  interface Props {
    value: number
    max: number
    /** Diameter in px. */
    size?: number
    tone?: number
    children?: Snippet
  }

  let { value, max, size = 48, tone = EUiTone.Neutral, children }: Props = $props()

  const safeMax = $derived(Math.max(max, 0))
  const shownValue = $derived(safeMax === 0 ? 0 : Math.min(Math.max(value, 0), safeMax))
  const pct = $derived(safeMax === 0 ? 0 : Math.min((shownValue / safeMax) * 100, 100))
  const offset = $derived(100 - pct)
</script>

<ui-ring
  data-tone={tone}
  style="--ring-size: {size}px"
  role="meter"
  aria-valuemin={0}
  aria-valuemax={safeMax}
  aria-valuenow={shownValue}
>
  <svg
    viewBox="0 0 48 48"
    aria-hidden="true"
  >
    <circle
      cx="24"
      cy="24"
      r="21"
    ></circle>
    <circle
      cx="24"
      cy="24"
      r="21"
      pathLength={100}
      stroke-dasharray="100"
      stroke-dashoffset={offset}
    ></circle>
  </svg>
  {#if children}
    {@render children()}
  {/if}
</ui-ring>
