<script lang="ts">
  import { formatFixed, formatPercent, formatUnit } from '@openrollclient/ui'
  import { EUiSliderLabelFont, EUiSliderLabelLayout } from '@openrollclient/ui'
  import { UISlider } from '@openrollclient/ui'
  import { UIStepper } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
  import './lab.css'

  import './sliders.css'

  let variant = $state(0.5)
  let bare = $state(50)
  let stepped = $state(30)
  let labeled = $state(60)
  let ones = $state(1)
  let fives = $state(20)

  let uiScale = $state(1)
  let gridOverlay = $state(0.35)
  let fogIntensity = $state(0.6)
  let zoomSpeed = $state(0.07)
  let panSpeed = $state(0.4)
  let damping = $state(12)
  let dollyT = $state(0.5)
  let yaw = $state(-45)
  let targetX = $state(-12.5)
  let reach = $state(3)
  let cadence = $state(250)
  let bandwidth = $state(2.5)
  let tier = $state(1)

  const TIER_NAMES = ['Economy', 'Mainstream', 'Detail', 'Epic']
  const tierName = (value: number): string => TIER_NAMES[value] ?? ''

  const percent = formatPercent()
  const percentTenth = formatPercent(1)
  const degrees = formatUnit('°')
  const tiles = formatUnit(' tiles')
  const metres = formatUnit('m', 1)
  const millis = formatUnit('ms')
  const times = formatUnit('×', 1)
  const twoPlaces = formatFixed(2)
  const threePlaces = formatFixed(3)
</script>

<ShowcaseSection
  id="slider-variants"
  title="Label layout & fonts"
  description="One shared slider, used by default across the app. Inline labels align settings rows; Top preserves a label above the track. Values remain inside the track in every variant. Theme font roles change only the label."
  code={'<UISlider label="Zoom speed" bind:value={zoomSpeed} />\n\n<UISlider label="Responsiveness" labelLayout={EUiSliderLabelLayout.Top} labelFont={EUiSliderLabelFont.Display} bind:value={damping} />'}
>
  <ui-lab-slider-variants>
    <ui-lab-control>
      <ui-lab-label>Default · inline / UI</ui-lab-label>
      <UISlider
        label="Horizontal"
        ariaLabel="Default inline horizontal"
        bind:value={variant}
        min={0}
        max={1}
        step={0.05}
        format={percent}
      />
    </ui-lab-control>
    <ui-lab-control>
      <ui-lab-label>Top / UI</ui-lab-label>
      <UISlider
        label="Horizontal"
        ariaLabel="Top UI horizontal"
        labelLayout={EUiSliderLabelLayout.Top}
        bind:value={variant}
        min={0}
        max={1}
        step={0.05}
        format={percent}
      />
    </ui-lab-control>
    <ui-lab-control>
      <ui-lab-label>Inline / display</ui-lab-label>
      <UISlider
        label="Horizontal"
        ariaLabel="Inline display horizontal"
        labelFont={EUiSliderLabelFont.Display}
        bind:value={variant}
        min={0}
        max={1}
        step={0.05}
        format={percent}
      />
    </ui-lab-control>
    <ui-lab-control>
      <ui-lab-label>Top / display</ui-lab-label>
      <UISlider
        label="Responsiveness"
        ariaLabel="Top display responsiveness"
        labelLayout={EUiSliderLabelLayout.Top}
        labelFont={EUiSliderLabelFont.Display}
        bind:value={damping}
        min={4}
        max={25}
        step={1}
      />
    </ui-lab-control>
    <ui-lab-control>
      <ui-lab-label>Inline / lore</ui-lab-label>
      <UISlider
        label="Horizontal"
        ariaLabel="Inline lore horizontal"
        labelFont={EUiSliderLabelFont.Lore}
        bind:value={variant}
        min={0}
        max={1}
        step={0.05}
        format={percent}
      />
    </ui-lab-control>
    <ui-lab-control>
      <ui-lab-label>Inline / arcane</ui-lab-label>
      <UISlider
        label="Horizontal"
        ariaLabel="Inline arcane horizontal"
        labelFont={EUiSliderLabelFont.Arcane}
        bind:value={variant}
        min={0}
        max={1}
        step={0.05}
        format={percent}
      />
    </ui-lab-control>
  </ui-lab-slider-variants>
</ShowcaseSection>

<ShowcaseSection
  id="sliders"
  title="Sliders"
  description="A native range control with a slim thumb, quiet action fill and an inset value. Labels are inline in the UI font by default; labelLayout and labelFont select a stacked label or another theme font. The stepper shares the same control tokens."
  code={'<UISlider bind:value={reach} min={0} max={100} step={1} label="Reach" onchange={(value) => …} />'}
>
  <ui-lab-group-label>Slider</ui-lab-group-label>
  <div class="flex flex-col items-start gap-6">
    <ui-lab-control class="w-64">
      <UISlider bind:value={bare} />
      <ui-lab-readout>value = {bare}</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control class="w-64">
      <UISlider
        bind:value={stepped}
        min={0}
        max={90}
        step={10}
      />
      <ui-lab-readout>value = {stepped} · step 10</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control class="w-64">
      <UISlider
        bind:value={labeled}
        min={0}
        max={100}
        label="Reach"
      />
      <ui-lab-readout>value = {labeled}</ui-lab-readout>
    </ui-lab-control>
  </div>

  <ui-lab-group-label>Stepper</ui-lab-group-label>
  <div class="flex flex-col items-start gap-6">
    <ui-lab-control>
      <UIStepper bind:value={ones} />
      <ui-lab-readout>value = {ones} · step 1</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UIStepper
        bind:value={fives}
        min={0}
        max={20}
        step={5}
      />
      <ui-lab-readout>value = {fives} · step 5 · bounds 0–20</ui-lab-readout>
    </ui-lab-control>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="slider-formats"
  title="Readouts"
  description="A value and the words for it are two different things. The control keeps the look; the caller passes a pure format function, so the value never leaves its own scale — a 0-1 ratio stays a ratio and only reads as a percentage."
  code={'import { formatPercent, formatUnit, formatFixed } from \'@openrollclient/ui\'\n\n<UISlider bind:value={overlay} min={0} max={1} step={0.05} label="Grid overlay" format={formatPercent()} />'}
>
  <div class="grid gap-x-10 gap-y-6 md:grid-cols-2">
    <ui-lab-control>
      <UISlider
        bind:value={bare}
        label="No format"
      />
      <ui-lab-readout>default · <code>String(value)</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={uiScale}
        min={0.75}
        max={1.5}
        step={0.05}
        label="Scale UI"
        format={percent}
      />
      <ui-lab-readout>value = {uiScale} · <code>formatPercent()</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={gridOverlay}
        min={0}
        max={1}
        step={0.05}
        label="Grid overlay"
        format={percent}
      />
      <ui-lab-readout>value = {gridOverlay} · a 0–1 ratio read as percent</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={fogIntensity}
        min={0.1}
        max={1}
        step={0.01}
        label="Fog intensity"
        format={percentTenth}
      />
      <ui-lab-readout>value = {fogIntensity} · <code>formatPercent(1)</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={yaw}
        min={-180}
        max={180}
        step={1}
        label="Yaw"
        format={degrees}
      />
      <ui-lab-readout>value = {yaw} · <code>formatUnit('°')</code> · negatives keep their sign</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={targetX}
        min={-40}
        max={40}
        step={0.25}
        label="Target X"
        format={metres}
      />
      <ui-lab-readout>value = {targetX} · <code>formatUnit('m', 1)</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={dollyT}
        min={0}
        max={1}
        step={0.01}
        label="Dolly t"
        format={twoPlaces}
      />
      <ui-lab-readout>value = {dollyT} · <code>formatFixed(2)</code> · width holds while scrubbing</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={zoomSpeed}
        min={0.02}
        max={0.15}
        step={0.005}
        label="Zoom speed"
        format={threePlaces}
      />
      <ui-lab-readout>value = {zoomSpeed} · <code>formatFixed(3)</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={panSpeed}
        min={0.1}
        max={1}
        step={0.05}
        label="Key pan speed"
        format={times}
      />
      <ui-lab-readout>value = {panSpeed} · <code>formatUnit('×', 1)</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={damping}
        min={4}
        max={25}
        step={1}
        label="Responsiveness"
        labelLayout={EUiSliderLabelLayout.Top}
        labelFont={EUiSliderLabelFont.Display}
      />
      <ui-lab-readout>value = {damping} · an integer knob needs no format</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={cadence}
        min={0}
        max={1000}
        step={50}
        label="Tick cadence"
        format={millis}
      />
      <ui-lab-readout>value = {cadence} · <code>formatUnit('ms')</code></ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={bandwidth}
        min={0}
        max={10}
        step={0.5}
        label="Bandwidth"
        format={formatUnit(' MB/s', 1)}
      />
      <ui-lab-readout>value = {bandwidth} · an inline formatter is fine too</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UISlider
        bind:value={tier}
        min={0}
        max={TIER_NAMES.length - 1}
        step={1}
        label="Quality"
        format={tierName}
        stops={TIER_NAMES}
      />
      <ui-lab-readout>value = {tier} · <code>stops</code> names evenly spaced notches under the track</ui-lab-readout>
    </ui-lab-control>
  </div>

  <ui-lab-group-label>Stepper wears the same formats</ui-lab-group-label>
  <div class="flex flex-wrap items-start gap-8">
    <ui-lab-control>
      <UIStepper
        bind:value={reach}
        min={1}
        max={8}
        label="Reach"
        format={tiles}
      />
      <ui-lab-readout>value = {reach} · bounds 1–8</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UIStepper
        bind:value={uiScale}
        min={0.75}
        max={1.5}
        step={0.05}
        label="Scale UI"
        format={percent}
      />
      <ui-lab-readout>value = {uiScale} · shared with the slider above</ui-lab-readout>
    </ui-lab-control>
    <ui-lab-control>
      <UIStepper
        bind:value={dollyT}
        min={0}
        max={1}
        step={0.05}
        label="Dolly t"
        format={twoPlaces}
      />
      <ui-lab-readout>value = {dollyT} · fixed decimals never jitter the cell width</ui-lab-readout>
    </ui-lab-control>
  </div>
</ShowcaseSection>
