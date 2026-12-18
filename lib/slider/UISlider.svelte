<script lang="ts">
  import './slider.css'
  import type { UiValueFormat } from '../format.js'

  import type { UiSliderLabelFont, UiSliderLabelLayout } from './types'

  import { textFocus } from '../host.js'

  import { EUiSliderLabelFont, EUiSliderLabelLayout } from './types'

  interface Props {
    value: number
    min?: number
    max?: number
    step?: number
    label?: string
    ariaLabel?: string
    labelLayout?: UiSliderLabelLayout
    labelFont?: UiSliderLabelFont
    /** Readout text. The raw value when absent. */
    format?: UiValueFormat
    /** Names for evenly spaced stops from `min` to `max`, drawn under the track. Two or more draw. */
    stops?: readonly string[]
    id?: string
    describedBy?: string
    /** Every tick of the thumb — what a live readout or a preview follows. */
    onchange?: (value: number) => void
    /** The thumb let go (the native `change`) — what an edit that must land
     *  ONCE per drag listens to, rather than once per tick. */
    oncommit?: (value: number) => void
  }

  let {
    value = $bindable(),
    min = 0,
    max = 100,
    step = 1,
    label = '',
    ariaLabel = '',
    labelLayout = EUiSliderLabelLayout.Inline,
    labelFont = EUiSliderLabelFont.Ui,
    format,
    stops = [],
    id = '',
    describedBy = '',
    onchange,
    oncommit,
  }: Props = $props()

  const uid = $props.id()
  const inputId = $derived(id === '' ? uid : id)

  const percent = $derived(max > min ? ((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100 : 0)
  const readout = $derived(format === undefined ? String(value) : format(value))
  const spread = $derived(stops.length > 1 ? stops.length - 1 : 0)
  const activeStop = $derived(spread > 0 && max > min ? Math.round(((Math.min(Math.max(value, min), max) - min) / (max - min)) * spread) : -1)

  function clamp(next: number): number {
    return Math.min(Math.max(next, min), max)
  }

  function oninput(event: Event): void {
    const source = event.currentTarget
    if (!(source instanceof HTMLInputElement)) return
    value = clamp(source.valueAsNumber)
    onchange?.(value)
  }

  function onrelease(event: Event): void {
    const source = event.currentTarget
    if (!(source instanceof HTMLInputElement)) return
    value = clamp(source.valueAsNumber)
    oncommit?.(value)
  }
</script>

<ui-slider
  data-label-layout={labelLayout}
  data-label-font={labelFont}
  data-has-label={label === '' ? 0 : 1}
>
  {#if label !== ''}<ui-slider-text><label for={inputId}>{label}</label></ui-slider-text>{/if}
  <ui-slider-track data-has-stops={spread > 0 ? 1 : 0}>
    <input
      type="range"
      use:textFocus={inputId}
      {min}
      {max}
      {step}
      {value}
      id={inputId}
      style:--slider-fill={`${percent}%`}
      aria-label={ariaLabel !== '' ? ariaLabel : label === '' ? 'Slider' : label}
      aria-valuetext={readout}
      aria-describedby={describedBy === '' ? undefined : describedBy}
      {oninput}
      onchange={onrelease}
    />
    <ui-slider-value aria-hidden="true">{readout}</ui-slider-value>
    {#if spread > 0}
      <ui-slider-stops aria-hidden="true">
        {#each stops as stop, index (index)}
          <ui-slider-stop
            style:--stop={index / spread}
            data-active={index === activeStop ? 1 : 0}>{stop}</ui-slider-stop
          >
        {/each}
      </ui-slider-stops>
    {/if}
  </ui-slider-track>
</ui-slider>
