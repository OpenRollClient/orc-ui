<script lang="ts">
  import { EUiMeterMotionFlags } from '@openrollclient/ui'
  import { UIMeter } from '@openrollclient/ui'
  import { UIProgressRing } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const FULL = EUiMeterMotionFlags.Animate | EUiMeterMotionFlags.Trail | EUiMeterMotionFlags.Flash | EUiMeterMotionFlags.Pulse
  const SOFT = EUiMeterMotionFlags.Animate | EUiMeterMotionFlags.Flash

  let mp = $state(7)
  let hp = $state(14)
  let stamina = $state(18)
  let lowHp = $state(3)
  let charge = $state(9)
  let ap = $state(3)
  let ring = $state(8)
  let beat = 0

  $effect(() => {
    const handle = setInterval(() => {
      beat += 1
      if (beat % 6 === 0) hp = hp <= 4 ? 20 : hp - (3 + (beat % 3) * 2)
      if (beat % 4 === 0) mp = mp <= 1 ? 18 : mp - 3
      stamina = stamina <= 0 ? 20 : stamina - 1
      if (beat % 5 === 0) lowHp = lowHp >= 5 ? 1 : lowHp + 2
      if (beat % 3 === 0) charge = charge >= 10 ? 0 : charge + 2
      if (beat % 2 === 0) ap = ap >= 5 ? 0 : ap + 1
      ring = ring >= 12 ? 0 : ring + 1
    }, 700)
    return (): void => clearInterval(handle)
  })
</script>

<ShowcaseSection
  id="meters"
  title="Meters"
  description="Left: still. Right: the same bars driving themselves — motion is a component parameter (Animate, Trail, Flash, Pulse), so any value change animates on its own."
  code={'<UIMeter value={hp} max={20} tone={EUiTone.Ok} label="HP" motion={EUiMeterMotionFlags.Animate | EUiMeterMotionFlags.Trail | EUiMeterMotionFlags.Flash} />'}
>
  <ui-lab-group-label>Bars — still · animated</ui-lab-group-label>
  <div class="grid w-full max-w-3xl grid-cols-2 gap-x-8 gap-y-3">
    <UIMeter
      value={0}
      max={20}
      label="Empty"
    />
    <UIMeter
      value={stamina}
      max={20}
      label="Drain"
      motion={SOFT}
    />
    <UIMeter
      value={7}
      max={20}
      tone={EUiTone.Info}
      label="MP"
    />
    <UIMeter
      value={mp}
      max={20}
      tone={EUiTone.Info}
      label="MP"
      motion={FULL}
    />
    <UIMeter
      value={14}
      max={20}
      tone={EUiTone.Ok}
      label="HP"
    />
    <UIMeter
      value={hp}
      max={20}
      tone={EUiTone.Ok}
      label="HP"
      motion={FULL}
      motionMs={450}
    />
    <UIMeter
      value={18}
      max={20}
      tone={EUiTone.Warn}
      label="Stamina"
    />
    <UIMeter
      value={stamina}
      max={20}
      tone={EUiTone.Warn}
      label="Stamina"
      motion={SOFT}
      motionMs={550}
    />
    <UIMeter
      value={3}
      max={20}
      tone={EUiTone.Danger}
      label="HP"
    />
    <UIMeter
      value={lowHp}
      max={20}
      tone={EUiTone.Danger}
      label="HP"
      motion={FULL}
    />
    <UIMeter
      value={9}
      max={10}
      tone={EUiTone.Rare}
      label="Charge"
    />
    <UIMeter
      value={charge}
      max={10}
      tone={EUiTone.Rare}
      label="Charge"
      motion={SOFT}
    />
  </div>

  <ui-lab-group-label>Segmented — still · animated</ui-lab-group-label>
  <div class="grid w-full max-w-3xl grid-cols-2 gap-x-8 gap-y-3">
    <UIMeter
      value={3}
      max={5}
      segments={5}
      tone={EUiTone.Info}
      label="AP"
    />
    <UIMeter
      value={ap}
      max={5}
      segments={5}
      tone={EUiTone.Info}
      label="AP"
      motion={SOFT}
    />
    <UIMeter
      value={5}
      max={5}
      segments={5}
      tone={EUiTone.Rare}
      label="AP"
    />
    <UIMeter
      value={5 - ap}
      max={5}
      segments={5}
      tone={EUiTone.Rare}
      label="AP"
      motion={FULL}
    />
  </div>

  <ui-lab-group-label>Rings — still · animated</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-4">
    <UIProgressRing
      value={25}
      max={100}><span>25%</span></UIProgressRing
    >
    <UIProgressRing
      value={60}
      max={100}
      tone={EUiTone.Ok}><span>60%</span></UIProgressRing
    >
    <UIProgressRing
      value={100}
      max={100}
      tone={EUiTone.Warn}><span>100%</span></UIProgressRing
    >
    <UIProgressRing
      value={ring}
      max={12}
      size={64}
      tone={EUiTone.Info}><span>{ring}/12</span></UIProgressRing
    >
  </div>

  <ui-lab-group-label>Broken input</ui-lab-group-label>
  <div class="w-full max-w-md">
    <UIMeter
      value={12}
      max={0}
      label="Broken"
    />
  </div>
</ShowcaseSection>
