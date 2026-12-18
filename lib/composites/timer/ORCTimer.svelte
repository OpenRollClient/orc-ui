<script lang="ts">
  import './timer.css'
  import { EUiMeterMotionFlags } from '../../meter/types.js'
  import UIMeter from '../../meter/UIMeter.svelte'
  import { EUiTone } from '../../tone.js'

  interface Props {
    /** A timestamp in the same milliseconds as now(); the track is deadline minus mount time. */
    deadline: number
    now?: () => number
    label?: string
    onExpire?: () => void
  }

  const { deadline, now = Date.now, label = '', onExpire }: Props = $props()

  let remaining = $state(0)
  let total = $state(1)
  let expired = $state(0)

  $effect(() => {
    total = Math.max(deadline - now(), 1)
    expired = 0
    const tick = (): void => {
      remaining = Math.max(deadline - now(), 0)
      if (remaining === 0 && expired === 0) {
        expired = 1
        onExpire?.()
      }
    }
    tick()
    const handle = setInterval(tick, 250)
    return (): void => clearInterval(handle)
  })

  const clock = $derived.by(() => {
    const seconds = Math.ceil(remaining / 1000)
    const minutes = Math.floor(seconds / 60)
    return `${String(minutes)}:${String(seconds % 60).padStart(2, '0')}`
  })
</script>

<orc-timer>
  <UIMeter
    value={remaining}
    max={total}
    {label}
    tone={remaining < total * 0.25 ? EUiTone.Danger : EUiTone.Info}
    motion={EUiMeterMotionFlags.Animate}
    motionMs={250}
  >
    <span class="timer-clock">{clock}{label === '' ? '' : ` ${label}`}</span>
  </UIMeter>
</orc-timer>
