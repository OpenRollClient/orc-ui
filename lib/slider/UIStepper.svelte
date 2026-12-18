<script lang="ts">
  import type { Snippet } from 'svelte'

  import './slider.css'
  import type { UiValueFormat } from '../format.js'

  import { windowHost } from '../host.js'
  const host = windowHost()
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  const DECREASE = { en: 'Decrease', es: 'Disminuir', de: 'Verringern', fr: 'Diminuer', zh: '减少', jp: '減らす' }
  const INCREASE = { en: 'Increase', es: 'Aumentar', de: 'Erhöhen', fr: 'Augmenter', zh: '增加', jp: '増やす' }

  interface Props {
    value: number
    beforeValue?: Snippet
    valueControl?: Snippet
    afterValue?: Snippet
    min?: number
    max?: number
    step?: number
    label?: string
    /** Readout text. The raw value when absent. */
    format?: UiValueFormat
    onchange?: (value: number) => void
    /** Request a change without updating the authoritative value. */
    onrequest?: (candidate: number) => void
  }

  let { value = $bindable(), min = 0, max = 100, step = 1, label = '', beforeValue, valueControl, afterValue, format, onchange, onrequest }: Props = $props()

  const atMin = $derived(value <= min)
  const atMax = $derived(value >= max)
  const readout = $derived(format === undefined ? String(value) : format(value))
  const decreaseLabel = $derived([host.translate(DECREASE), label].filter(Boolean).join(' '))
  const increaseLabel = $derived([host.translate(INCREASE), label].filter(Boolean).join(' '))

  function commit(next: number): void {
    const candidate = Math.min(Math.max(next, min), max)
    if (onrequest !== undefined) {
      onrequest(candidate)
      return
    }
    value = candidate
    onchange?.(value)
  }
</script>

<ui-stepper data-presets={beforeValue ? 1 : undefined}>
  <button
    type="button"
    class="step"
    aria-label={decreaseLabel}
    disabled={atMin}
    onclick={() => commit(value - step)}
    ><Icon
      name={EUiIconName.Subtract}
      size={16}
    /></button
  >
  {@render beforeValue?.()}
  {#if valueControl}{@render valueControl()}{:else}<ui-stepper-value aria-label={label === '' ? undefined : label}>{readout}</ui-stepper-value>{/if}
  {@render afterValue?.()}
  <button
    type="button"
    class="step"
    aria-label={increaseLabel}
    disabled={atMax}
    onclick={() => commit(value + step)}
    ><Icon
      name={EUiIconName.Add}
      size={16}
    /></button
  >
</ui-stepper>
