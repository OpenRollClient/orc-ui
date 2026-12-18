<script
  lang="ts"
  module
>
  export interface IUiColorRailPoint {
    label: string
    color: string
    icon: number
    value: number
  }
</script>

<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { attachViewportGestures } from '../viewport.js'

  let {
    label,
    startLabel,
    endLabel,
    spectrum,
    points,
    selected,
    onselect,
    onchange,
    onpanstart,
    onpancancel,
  }: {
    label: string
    startLabel: string
    endLabel: string
    spectrum: string
    points: readonly IUiColorRailPoint[]
    selected: number
    onselect: (index: number) => void
    onchange: (index: number, value: number) => void
    onpanstart?: () => void
    onpancancel?: () => void
  } = $props()

  const id = $props.id()
  const clamp = (value: number): number => Math.max(0, Math.min(1, value))
  let surface = $state<HTMLDivElement>()
  let track = $state<HTMLDivElement>()

  $effect(() => {
    if (!surface || !track) return undefined
    const gauge = track
    let active = 0
    let origin: number | undefined

    function place(index: number, x: number): void {
      const bounds = gauge.getBoundingClientRect()
      if (bounds.width > 0) onchange(index, clamp((x - bounds.left) / bounds.width))
    }

    return attachViewportGestures(surface, id, {
      targetAt: element => element.closest<HTMLElement>('[data-rail-marker]')?.dataset.railMarker ?? 'rail',
      beginPan: target => {
        active = target === 'rail' ? selected : Number(target)
        origin = points[active]?.value
        onpanstart?.()
        onselect(active)
      },
      pan: (_x, _y, point) => place(active, point.x),
      tap: (target, point) => {
        if (target === 'rail') place(selected, point.x)
        else onselect(Number(target))
      },
      finish: commit => {
        if (commit || origin === undefined) return
        if (onpancancel) onpancancel()
        else onchange(active, origin)
      },
      nudge: (target, x, _y, coarse) => {
        const index = Number(target)
        const point = points[index]
        if (point === undefined || x === 0) return
        onselect(index)
        onchange(index, clamp(point.value + x * (coarse ? 0.1 : 0.025)))
      },
    })
  })
</script>

<div
  class="color-rail"
  role="group"
  aria-label={label}
>
  <div
    class="color-rail-labels"
    aria-hidden="true"
  >
    <span>{startLabel}</span>
    <strong>{label}</strong>
    <span>{endLabel}</span>
  </div>
  <div
    class="color-rail-surface"
    bind:this={surface}
  >
    <div
      class="color-rail-track"
      bind:this={track}
      style:--spectrum={spectrum}
    >
      {#each points as point, index (index)}
        <button
          type="button"
          class:selected={index === selected}
          class:below={index % 2 === 1}
          data-rail-marker={index}
          aria-label={point.label}
          aria-pressed={index === selected}
          title={point.label}
          style:--point-color={point.color}
          style:left={`${point.value * 100}%`}
          onclick={() => onselect(index)}><Icon name={point.icon} /><span aria-hidden="true"></span></button
        >
      {/each}
    </div>
  </div>
</div>

<style>
  .color-rail {
    min-width: 0;
    padding: 0.35rem 0.8rem 0.1rem;
    border-block: 1px solid var(--ui-frame-line-soft);
    background: radial-gradient(ellipse at 50% 15%, rgb(77 64 106 / 24%), transparent 80%), rgb(7 7 15 / 52%);
  }
  .color-rail-labels {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 0.35rem;
    color: var(--color-ink-muted);
    font-size: 0.73rem;
  }
  .color-rail-labels strong {
    color: #e4d7b6;
    font-weight: 650;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .color-rail-labels :last-child {
    text-align: end;
  }
  .color-rail-surface {
    position: relative;
    display: grid;
    align-items: center;
    min-height: 3.55rem;
    padding-inline: 0.65rem;
    cursor: ew-resize;
    touch-action: none;
  }
  .color-rail-track {
    position: relative;
    height: 0.48rem;
    border: 1px solid #8b795d;
    border-radius: 0.2rem;
    background: repeating-linear-gradient(90deg, transparent 0 calc(10% - 1px), rgb(21 16 29 / 45%) calc(10% - 1px) 10%), var(--spectrum);
    box-shadow:
      0 0 0 2px #1b1728,
      0 0 0 3px #594e66,
      0 0.2rem 0.45rem #090811;
  }
  .color-rail-track::before,
  .color-rail-track::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 0.52rem;
    aspect-ratio: 1;
    translate: 0 -50%;
    rotate: 45deg;
    background: #262034;
    border: 1px solid #af9a77;
    pointer-events: none;
  }
  .color-rail-track::before {
    left: -0.3rem;
  }
  .color-rail-track::after {
    right: -0.3rem;
  }
  .color-rail-track button {
    position: absolute;
    z-index: 1;
    top: 0;
    display: grid;
    place-items: center;
    width: 1.5rem;
    aspect-ratio: 1;
    translate: -50% -82%;
    border: 1px solid color-mix(in srgb, var(--point-color) 60%, #75618b);
    border-radius: 50% 50% 42% 42%;
    background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--point-color) 25%, #302139), #161323 75%);
    box-shadow: 0 0.18rem 0.3rem #090811;
    cursor: grab;
    transition:
      scale 150ms ease,
      box-shadow 150ms ease;
  }
  .color-rail-track button.below {
    top: auto;
    bottom: 0;
    translate: -50% 82%;
    border-radius: 42% 42% 50% 50%;
  }
  .color-rail-track button > span {
    position: absolute;
    left: 50%;
    bottom: -0.2rem;
    width: 0.33rem;
    aspect-ratio: 1;
    translate: -50%;
    rotate: 45deg;
    border: 1px solid #645465;
    background: var(--point-color);
    pointer-events: none;
  }
  .color-rail-track button.below > span {
    top: -0.2rem;
    bottom: auto;
  }
  .color-rail-track button:global(:focus-visible),
  .color-rail-track button:hover,
  .color-rail-track button.selected {
    z-index: 2;
    border-color: var(--point-color);
    box-shadow:
      0 0 0.6rem color-mix(in srgb, var(--point-color) 55%, transparent),
      0 0.12rem 0.4rem #0a0714;
  }
  .color-rail-track button:hover {
    scale: 1.12;
  }
  .color-rail-track button:active {
    cursor: grabbing;
  }
  .color-rail-track button :global(ui-icon) {
    --ui-icon-size: 1.02rem;
    pointer-events: none;
  }
</style>
