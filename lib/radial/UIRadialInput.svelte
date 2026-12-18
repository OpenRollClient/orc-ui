<script lang="ts">
  import type { IUiRadialAxis, IUiRadialChange, IUiRadialSeries } from './types'

  import { untrack } from 'svelte'
  import { Tween } from 'svelte/motion'

  import Icon from '../icon/Icon.svelte'
  import { textFocus } from '../host.js'

  import { interpolateRadial, radialFrame, radialPoint, radialPoints, radialValue, UI_RADIAL_RADIUS } from './geometry'
  import './radial.css'

  interface Props {
    axes: readonly IUiRadialAxis[]
    series: readonly IUiRadialSeries[]
    label: string
    editable?: string
    readOnly?: boolean
    onchange?: (change: IUiRadialChange) => void
    oncommit?: (change: IUiRadialChange) => void
    emptyLabel?: string
  }

  let { axes, series, label, editable = '', readOnly = false, onchange, oncommit, emptyLabel = 'No parameters in this category.' }: Props = $props()
  const uid = $props.id()
  const target = $derived(radialFrame(axes, series))
  const frame = new Tween(
    untrack(() => target),
    { duration: 240, interpolate: interpolateRadial },
  )
  const editing = $derived(readOnly ? undefined : series.find(item => item.id === editable))
  const active = $derived(editing ?? series.at(-1))
  const ring = $derived(target.axes.map(place => radialPoint(place.angle, UI_RADIAL_RADIUS)))
  let immediate = $state(false)

  $effect(() => {
    const duration = immediate ? 0 : 240
    void frame.set(target, { duration })
    immediate = false
  })

  function change(event: Event, axis: IUiRadialAxis, commit: boolean): void {
    const input = event.currentTarget
    if (!(input instanceof HTMLInputElement) || editing === undefined || readOnly) return
    const detail = { axisId: axis.id, seriesId: editing.id, value: radialValue(axis, input.valueAsNumber) }
    immediate = true
    if (commit) oncommit?.(detail)
    else onchange?.(detail)
  }

  function value(axis: IUiRadialAxis): number {
    return radialValue(axis, active?.values[axis.id] ?? axis.min)
  }
</script>

<ui-radial
  aria-label={label}
  role="group"
  data-readonly={editing === undefined ? 1 : 0}
>
  {#if target.axes.length === 0}
    <ui-radial-empty>{emptyLabel}</ui-radial-empty>
  {:else}
    <ui-radial-plot>
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        {#each [0.25, 0.5, 0.75, 1] as fraction (fraction)}
          {#if target.axes.length < 3}
            <circle
              class="guide"
              cx="50"
              cy="50"
              r={UI_RADIAL_RADIUS * fraction}
            />
          {:else}
            <polygon
              class="guide"
              points={radialPoints(ring.map(point => ({ x: 50 + (point.x - 50) * fraction, y: 50 + (point.y - 50) * fraction })))}
            />
          {/if}
        {/each}
        {#each frame.current.axes as place (place.axis.id)}
          <line
            x1="50"
            y1="50"
            x2={place.x}
            y2={place.y}
            opacity={place.opacity}
          />
        {/each}
        {#each frame.current.shapes as shape (shape.id)}
          {@const source = series.find(item => item.id === shape.id)}
          <polygon
            class="series"
            data-tone={source?.tone ?? 0}
            points={radialPoints(shape.points)}
            opacity={shape.opacity}
          />
          {#if target.axes.length < 3}
            {#each frame.current.axes as place (place.axis.id)}
              {@const axis = place.axis}
              {@const point = radialPoint(place.angle, UI_RADIAL_RADIUS * ((radialValue(axis, source?.values[axis.id] ?? axis.min) - axis.min) / (axis.max - axis.min)))}
              <circle
                class="series-point"
                data-tone={source?.tone ?? 0}
                cx={point.x}
                cy={point.y}
                r="0.85"
              />
            {/each}
          {/if}
        {/each}
      </svg>
      {#each frame.current.axes as place (place.axis.id)}
        {@const axis = place.axis}
        {@const position = radialPoint(place.angle, 44)}
        {#if editing !== undefined}
          <input
            type="range"
            id={`${uid}-${axis.id}`}
            use:textFocus={`${uid}-${axis.id}`}
            aria-label={axis.label}
            aria-valuetext={`${value(axis)}${axis.unit ?? ''}`}
            min={axis.min}
            max={axis.max}
            step={axis.step}
            value={value(axis)}
            data-tone={editing.tone}
            style:--radial-angle={`${place.angle - 90}deg`}
            style:--radial-radius={`${Math.hypot(place.x - 50, place.y - 50)}%`}
            style:opacity={place.opacity}
            oninput={event => change(event, axis, false)}
            onchange={event => change(event, axis, true)}
          />
        {/if}
        <ui-radial-axis
          style:left={`${position.x}%`}
          style:top={`${position.y}%`}
          style:opacity={place.opacity}
        >
          <label for={editing === undefined ? undefined : `${uid}-${axis.id}`}>
            {#if axis.icon >= 0}<Icon
                name={axis.icon}
                size={24}
              />{/if}
            <span>{axis.label}</span>
            <strong>{value(axis)}{axis.unit ?? ''}</strong>
          </label>
        </ui-radial-axis>
      {/each}
    </ui-radial-plot>
    <ui-radial-legend>
      {#each series as item (item.id)}
        <span data-tone={item.tone}><i aria-hidden="true"></i>{item.label}</span>
      {/each}
    </ui-radial-legend>
  {/if}
</ui-radial>
