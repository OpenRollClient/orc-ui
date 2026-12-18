<script lang="ts">
  import { EUiNewMarkFlags } from './types'
  import UINewMark from './UINewMark.svelte'
  import './budget-meter.css'

  interface Props {
    label: string
    used: number
    limit: number
    valueLabel: string
    isNew?: number
    newLabel?: string
  }

  let { label, used, limit, valueLabel, isNew = 0, newLabel = '' }: Props = $props()

  function meterMaximum(value: number): number {
    if (!Number.isFinite(value) || value <= 0) return 1
    return value
  }

  function meterValue(value: number, maximum: number): number {
    if (!Number.isFinite(value)) return 0
    return Math.max(0, Math.min(value, maximum))
  }

  const maximum = $derived(meterMaximum(limit))
  const value = $derived(meterValue(used, maximum))
  const fill = $derived((value / maximum) * 100)
</script>

<ui-budget-meter
  data-new={isNew}
  data-overflow={used > limit ? 1 : 0}
>
  <ui-budget-heading>
    <span>{label}</span>
    {#if isNew === 1}<UINewMark
        label={newLabel}
        flags={EUiNewMarkFlags.Badge | EUiNewMarkFlags.Inline}
      />{/if}
    <strong>{valueLabel}</strong>
  </ui-budget-heading>
  <ui-budget-track
    role="meter"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={maximum}
    aria-valuenow={value}
    aria-valuetext={valueLabel}><ui-budget-fill style:width={`${fill}%`}></ui-budget-fill></ui-budget-track
  >
</ui-budget-meter>
