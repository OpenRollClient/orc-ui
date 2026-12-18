<script
  lang="ts"
  module
>
  export interface IUiPolarMarker {
    azimuth: number
    elevation: number
    color: string
    intensity: number
    directional?: boolean
    mark?: string
  }
</script>

<script lang="ts">
  import type { Snippet } from 'svelte'

  interface IVector2<T=number> {x:T;y:T}

  import { attachViewportGestures } from '../viewport.js'

  interface Props {
    markers: readonly IUiPolarMarker[]
    selected: number
    label: string
    scene?: Snippet
    size?: string
    onselect: (index: number) => void
    onposition: (index: number, azimuth: number, elevation: number) => void
  }

  let { markers, selected, label, scene, size = '23rem', onselect, onposition }: Props = $props()
  const id = $props.id()
  const radius = 40
  let disc = $state<HTMLDivElement>()
  const positions = $derived(
    markers.map(marker => {
      const angle = (marker.azimuth * Math.PI) / 180
      const distance = radius * (1 - Math.max(0, Math.min(90, marker.elevation)) / 90)
      return { x: 50 + Math.sin(angle) * distance, y: 50 - Math.cos(angle) * distance }
    }),
  )

  $effect(() => {
    if (disc === undefined) return undefined
    const host = disc
    let dragged = 0
    let origin: IUiPolarMarker | undefined
    function move(index: number, point: IVector2<number>): void {
      const bounds = host.getBoundingClientRect()
      const scale = (Math.min(bounds.width, bounds.height) * radius) / 100
      if (scale === 0) return
      const x = (point.x - bounds.left - bounds.width / 2) / scale
      const y = (point.y - bounds.top - bounds.height / 2) / scale
      const r = Math.hypot(x, y)
      const bearing = r < 0.02 ? (markers[index]?.azimuth ?? 0) : (Math.round((Math.atan2(x, -y) * 180) / Math.PI) + 360) % 360
      onposition(index, bearing, Math.round(90 * (1 - Math.min(1, r))))
    }

    return attachViewportGestures(host, id, {
      targetAt: element => element.closest<HTMLElement>('[data-polar-marker]')?.dataset.polarMarker ?? 'field',
      beginPan: target => {
        dragged = target === 'field' ? selected : Number(target)
        origin = markers[dragged]
        onselect(dragged)
      },
      pan: (_x, _y, point) => move(dragged, point),
      tap: (target, point) => {
        if (target === 'field') move(selected, point)
        else onselect(Number(target))
      },
      finish: commit => {
        if (!commit && origin !== undefined) onposition(dragged, origin.azimuth, origin.elevation)
      },
    })
  })
</script>

<div
  class="polar-disc"
  bind:this={disc}
  style:--ui-polar-size={size}
  role="img"
  aria-label={label}
>
  {#if scene}{@render scene()}{/if}
  <svg
    viewBox="0 0 100 100"
    aria-hidden="true"
  >
    <circle
      cx="50"
      cy="50"
      r={radius}
      class="horizon"
    />
    <circle
      cx="50"
      cy="50"
      r="28"
    />
    <path d="M50 10v13m0 54v13M10 50h13m54 0h13" />
    <text
      x="50"
      y="7">N</text
    >
    <text
      x="96"
      y="52">E</text
    >
    <text
      x="50"
      y="98">S</text
    >
    <text
      x="4"
      y="52">W</text
    >
  </svg>
  {#each positions as position, index (index)}
    {@const marker = markers[index]}
    {#if marker}
      <span
        class="polar-marker"
        class:selected={index === selected}
        class:directional={marker.directional === true}
        data-polar-marker={index}
        style:left={position.x + '%'}
        style:top={position.y + '%'}
        style:--polar-color={marker.color}
        style:--polar-glow={`${0.3 + Math.sqrt(marker.intensity) * 0.38}rem`}
        aria-hidden="true">{marker.mark ?? index + 1}</span
      >
    {/if}
  {/each}
</div>

<style>
  .polar-disc {
    position: relative;
    display: grid;
    place-items: center;
    width: min(100%, var(--ui-polar-size));
    aspect-ratio: 1;
    margin-inline: auto;
    isolation: isolate;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    background: radial-gradient(ellipse at center, color-mix(in srgb, var(--color-action) 20%, transparent), transparent 67%);
  }
  svg {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  circle,
  path {
    fill: none;
    stroke: var(--ui-frame-line);
    stroke-width: 0.4;
    opacity: 0.45;
  }
  .horizon {
    stroke: var(--color-action-text);
    stroke-dasharray: 1 1.4;
    opacity: 0.7;
  }
  text {
    fill: var(--color-ink-muted);
    font: 4px var(--font-ui);
    text-anchor: middle;
  }
  .polar-marker {
    position: absolute;
    display: grid;
    place-items: center;
    width: 1.7rem;
    aspect-ratio: 1;
    border: 1px solid var(--polar-color);
    border-radius: 50%;
    color: #211c2c;
    background: radial-gradient(circle at 40% 33%, #fff9de 4%, var(--polar-color) 55%, color-mix(in srgb, var(--polar-color) 55%, #39284a));
    box-shadow: 0 0 var(--polar-glow) var(--polar-color);
    translate: -50% -50%;
    font: 700 0.72rem var(--font-ui);
    cursor: grab;
  }
  .polar-marker.directional {
    border-radius: 0.3rem;
  }
  .polar-marker.selected {
    z-index: 1;
    outline: 1px solid var(--color-ink);
    outline-offset: 3px;
  }
  .polar-marker:active {
    cursor: grabbing;
  }
</style>
