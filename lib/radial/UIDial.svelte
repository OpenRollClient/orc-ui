<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { attachViewportGestures } from '../viewport.js'

  let {
    label,
    icon,
    value,
    min = 0,
    max,
    step = 1,
    circular = false,
    format = String,
    onchange,
    onpanstart,
    oncancel,
  }: {
    label: string
    icon: number
    value: number
    min?: number
    max: number
    step?: number
    circular?: boolean
    format?: (value: number) => string
    onchange: (value: number) => void
    onpanstart?: () => void
    oncancel?: () => void
  } = $props()

  const id = $props.id()
  let face: HTMLDivElement
  const start = $derived(circular ? 0 : -135)
  const span = $derived(circular ? 360 : 270)
  const percent = $derived((value - min) / Math.max(step, max - min + Number(circular) * step))
  const angle = $derived(start + Math.max(0, Math.min(1, percent)) * span)
  const scrubWidth = 220
  const ticks = Array.from({ length: 13 }, (_, i) => i)

  $effect(() => {
    if (!face) return undefined
    let initial = 0
    function setStep(unit: number): void {
      const count = Math.round((max - min) / step) + 1
      const nearest = Math.round(unit)
      const index = circular ? ((nearest % count) + count) % count : Math.max(0, Math.min(count - 1, nearest))
      const next = Math.min(max, Number((min + index * step).toFixed(6)))
      if (next !== value) onchange(next)
    }
    function setFromAngle(x: number, y: number): void {
      const box = face.getBoundingClientRect()
      const dx = x - box.left - box.width / 2
      const dy = y - box.top - box.height / 2
      if (Math.hypot(dx, dy) < box.width * 0.13) return
      const degrees = (Math.atan2(dx, -dy) * 180) / Math.PI
      const fraction = circular ? ((degrees + 360) % 360) / span : Math.max(0, Math.min(1, (degrees - start) / span))
      setStep(fraction * ((max - min) / step + Number(circular)))
    }
    return attachViewportGestures(face, id, {
      targetAt: () => 'dial',
      beginPan: () => {
        initial = value
        onpanstart?.()
      },
      pan: x => setStep((initial - min) / step + (x / scrubWidth) * ((max - min) / step + Number(circular))),
      tap: (_target, point) => setFromAngle(point.x, point.y),
      finish: commit => {
        if (commit || value === initial) return
        if (oncancel) oncancel()
        else onchange(initial)
      },
    })
  })
</script>

<label class="dial">
  <span>{label}</span>
  <input
    type="range"
    {min}
    {max}
    {step}
    {value}
    aria-label={label}
    aria-valuetext={format(value)}
    oninput={event => onchange(event.currentTarget.valueAsNumber)}
  />
  <div
    class="dial-face"
    bind:this={face}
    style:--needle={angle + 'deg'}
    aria-hidden="true"
  >
    {#each ticks as tick (tick)}
      {#if !circular || tick !== 12}<i style:--tick={start + (tick * span) / 12 + 'deg'}></i>{/if}
    {/each}
    <div class="dial-needle"></div>
    <div class="dial-cap"><Icon name={icon} /></div>
  </div>
  <output>{format(value)}</output>
</label>

<style>
  .dial {
    min-width: 0;
    display: grid;
    justify-items: center;
    gap: 0.3rem;
    position: relative;
  }
  .dial > span {
    color: #cabcaa;
    font-size: 0.76rem;
    text-align: center;
  }
  .dial input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .dial-face {
    width: min(100%, 4rem);
    aspect-ratio: 1;
    position: relative;
    border-radius: 50%;
    display: grid;
    place-items: center;
    border: 1px solid #9a825e;
    background: radial-gradient(circle, #322540 37%, #120d21 40%, #2d2640 61%, #181123 69%);
    box-shadow:
      inset 0 0 0 2px #302438,
      0 0 0 2px #151020,
      0 0.3rem 0.6rem #090710aa;
    cursor: ew-resize;
    touch-action: none;
  }
  .dial:focus-within .dial-face {
    outline: 2px solid #e8c993;
    outline-offset: 3px;
  }
  .dial-face > i,
  .dial-needle {
    position: absolute;
    inset: 10%;
    rotate: var(--tick);
    pointer-events: none;
  }
  .dial-face > i::before,
  .dial-needle::before {
    content: '';
    position: absolute;
    left: calc(50% - 1px);
    top: 0;
    width: 2px;
    height: 0.26rem;
    background: #b09874;
    border-radius: 1px;
  }
  .dial-needle {
    inset: 8%;
    rotate: var(--needle);
  }
  .dial-needle::before {
    width: 0.31rem;
    height: 0.31rem;
    left: calc(50% - 0.15rem);
    rotate: 45deg;
    background: #fff1c7;
    box-shadow: 0 0 0.42rem #e0ad75;
  }
  .dial-cap {
    display: grid;
    place-items: center;
    width: 49%;
    aspect-ratio: 1;
    border: 1px solid #867351;
    border-radius: 50%;
    background: radial-gradient(circle at 40% 30%, #53405c, #21182c);
    pointer-events: none;
  }
  .dial-cap :global(ui-icon) {
    --ui-icon-size: 1.16rem;
  }
  .dial output {
    color: #eedbbc;
    font-size: 0.79rem;
    font-variant-numeric: tabular-nums;
  }
</style>
