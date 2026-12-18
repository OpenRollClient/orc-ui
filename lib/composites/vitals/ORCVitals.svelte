<script lang="ts">
  import type { IOrcVitalsResource } from './types'

  import './vitals.css'

  import { EUiMeterMotionFlags } from '../../meter/types.js'
  import UIMeter from '../../meter/UIMeter.svelte'
  import { EUiTone } from '../../tone.js'

  interface Props {
    hp: number
    hpMax: number
    resources: IOrcVitalsResource[]
    hpLabel?: string
  }

  const { hp, hpMax, resources, hpLabel = 'HP' }: Props = $props()

  const HP_MOTION = EUiMeterMotionFlags.Animate | EUiMeterMotionFlags.Trail | EUiMeterMotionFlags.Flash | EUiMeterMotionFlags.Pulse
  const RESOURCE_MOTION = EUiMeterMotionFlags.Animate | EUiMeterMotionFlags.Flash
</script>

<orc-vitals>
  {#if hpMax > 0}
    <UIMeter
      value={hp}
      max={hpMax}
      label={hpLabel}
      tone={EUiTone.Danger}
      motion={HP_MOTION}
    />
  {/if}
  {#each resources as resource (resource.resource)}
    {#if resource.maximum > 0}
      <UIMeter
        value={resource.value}
        max={resource.maximum}
        label={resource.label}
        tone={EUiTone.Info}
        motion={RESOURCE_MOTION}
      >
        {#if resource.suffix !== ''}{resource.value.toFixed(0)}{resource.suffix}{:else}{resource.value}/{resource.maximum}{/if}
      </UIMeter>
    {/if}
  {/each}
</orc-vitals>
