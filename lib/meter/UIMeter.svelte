<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiTone } from '../tone.js'

  import { EUiMeterMotionFlags } from './types'
  import './meter.css'

  interface Props {
    value: number
    max: number
    label?: string
    tone?: number
    /** 0 = continuous bar. */
    segments?: number
    /** EUiMeterMotionFlags — what a value change does on its own. */
    motion?: number
    /** Base tween duration; the trail drains at ~2x. */
    motionMs?: number
    /** Replaces the default value/max text. */
    children?: Snippet
  }

  let { value, max, label = '', tone = EUiTone.Neutral, segments = 0, motion = EUiMeterMotionFlags.None, motionMs = 350, children }: Props = $props()

  const safeMax = $derived(Math.max(max, 0))
  const shownValue = $derived(safeMax === 0 ? 0 : Math.min(Math.max(value, 0), safeMax))
  const pct = $derived(safeMax === 0 ? 0 : Math.min((shownValue / safeMax) * 100, 100))
  const segmentCount = $derived(segments > 1 ? segments : 1)
  // Real steps: one cell per segment, each filling 0..1 on its own — cell
  // boundaries never move, so a change STEPS instead of stretching a mask.
  const cells = $derived.by((): number[] => {
    if (segments <= 1) return []
    return Array.from({ length: segmentCount }, (_, index) => Math.min(Math.max((shownValue * segmentCount) / Math.max(safeMax, 1) - index, 0), 1))
  })

  const animate = $derived((motion & EUiMeterMotionFlags.Animate) !== 0)
  const hasTrail = $derived((motion & EUiMeterMotionFlags.Trail) !== 0)
  const hasFlash = $derived((motion & EUiMeterMotionFlags.Flash) !== 0)
  const low = $derived((motion & EUiMeterMotionFlags.Pulse) !== 0 && pct > 0 && pct <= 25)

  let trailPct = $state(0)
  let flashSeq = $state(0)
  let lastPct = -1

  $effect(() => {
    const next = pct
    if (lastPct !== -1 && next !== lastPct && hasFlash) flashSeq += 1
    lastPct = next
    if (!hasTrail || next >= trailPct) {
      trailPct = next
      return
    }
    const handle = setTimeout(() => (trailPct = next), Math.max(motionMs, 200))
    return (): void => clearTimeout(handle)
  })
</script>

<ui-meter
  data-tone={tone}
  data-segmented={segments > 0 ? 1 : 0}
  data-animate={animate ? 1 : 0}
  data-low={low ? 1 : 0}
  style="--meter-segments: {segmentCount}; --meter-ms: {motionMs}ms"
  role="meter"
  aria-valuemin={0}
  aria-valuemax={safeMax}
  aria-valuenow={shownValue}
  aria-label={label === '' ? undefined : label}
>
  <ui-meter-head>
    <span class="meter-label">{label}</span>
    <ui-meter-text>
      {#if children}
        {@render children()}
      {:else}
        {shownValue}/{safeMax}
      {/if}
    </ui-meter-text>
  </ui-meter-head>
  <ui-meter-track>
    {#if segments > 1}
      {#each cells as cellFill, index (index)}
        <ui-meter-cell data-filled={cellFill >= 1 ? 1 : 0}>
          <ui-meter-cell-fill style="width: {cellFill * 100}%"></ui-meter-cell-fill>
        </ui-meter-cell>
      {/each}
    {:else}
      {#if hasTrail}
        <ui-meter-trail style="width: {trailPct}%"></ui-meter-trail>
      {/if}
      <ui-meter-fill style="width: {pct}%"></ui-meter-fill>
    {/if}
    {#if flashSeq > 0}
      {#key flashSeq}
        <ui-meter-flash></ui-meter-flash>
      {/key}
    {/if}
  </ui-meter-track>
</ui-meter>
