<script
  lang="ts"
  module
>
  export interface IUiTintWheelPoint {
    hue: number
    strength: number
    color: string
  }
</script>

<script lang="ts">
  import { attachViewportGestures } from '../viewport.js'

  let {
    label,
    point,
    onchange,
    onpanstart,
    oncancel,
  }: {
    label: string
    point: IUiTintWheelPoint
    onchange: (hue: number, strength: number) => void
    onpanstart?: () => void
    oncancel?: () => void
  } = $props()

  const id = $props.id()
  let face: HTMLDivElement
  const marker = $derived({
    x: Math.sin(point.hue * 2 * Math.PI) * point.strength,
    y: -Math.cos(point.hue * 2 * Math.PI) * point.strength,
  })

  function change(x: number, y: number): void {
    const radius = Math.hypot(x, y)
    const hue = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1
    onchange(radius < 0.03 ? point.hue : hue, radius < 0.03 ? 0 : Math.min(1, radius))
  }

  $effect(() => {
    if (!face) return undefined
    let initial: IUiTintWheelPoint | undefined
    function place(x: number, y: number): void {
      const bounds = face.getBoundingClientRect()
      const radius = Math.min(bounds.width, bounds.height) / 2
      if (radius === 0) return
      change((x - bounds.left - radius) / radius, (y - bounds.top - radius) / radius)
    }
    return attachViewportGestures(face, id, {
      targetAt: () => 'spectrum',
      beginPan: () => {
        initial = point
        onpanstart?.()
      },
      pan: (_x, _y, position) => place(position.x, position.y),
      tap: (_target, position) => place(position.x, position.y),
      finish: commit => {
        if (commit || initial === undefined) return
        if (oncancel) oncancel()
        else onchange(initial.hue, initial.strength)
      },
      nudge: (_target, x, y, coarse) => {
        const step = coarse ? 0.15 : 0.04
        change(marker.x + x * step, marker.y + y * step)
      },
    })
  })
</script>

<div class="tint-compass">
  <div
    class="compass-face"
    bind:this={face}
    role="group"
    aria-label={label}
  >
    <button
      type="button"
      aria-label={label}
      title={label}
      style:left={50 + marker.x * 50 + '%'}
      style:top={50 + marker.y * 50 + '%'}
      style:--gem-color={point.color}
    ></button>
  </div>
</div>

<style>
  .tint-compass {
    width: min(100%, 6.2rem);
    aspect-ratio: 1;
    padding: 0.38rem;
    border: 1px solid #ba986d;
    border-radius: 50%;
    background: repeating-conic-gradient(from 0deg, #9a8262 0deg 1deg, transparent 1deg 30deg), #241a30;
    box-shadow:
      inset 0 0 0 2px #292038,
      0 0 0 2px #120e21,
      0 0.28rem 0.74rem #0b0816;
  }
  .compass-face {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 1px solid #f0dcbb;
    background: radial-gradient(circle closest-side, white, transparent), conic-gradient(#f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    box-shadow: inset 0 0 0.56rem #170f3d73;
    cursor: crosshair;
    touch-action: none;
  }
  .compass-face > button {
    width: 0.94rem;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 2px solid #f9ecd5;
    position: absolute;
    translate: -50% -50%;
    background: var(--gem-color);
    box-shadow:
      0 0 0 1px #32243c,
      0 0 0.38rem #120d21;
    cursor: grab;
  }
  .compass-face > button:active {
    cursor: grabbing;
  }
  .compass-face > button:focus-visible {
    outline: 2px solid #ffe0a4;
    outline-offset: 2px;
  }
</style>
