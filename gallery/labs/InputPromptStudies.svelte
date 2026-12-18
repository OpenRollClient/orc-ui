<script lang="ts">
  import type { IUiInputBundle } from '@openrollclient/ui'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { INPUT_DEVICES, inputLegend, loadInputBundle } from '@openrollclient/ui'
  import { EUiInputDevice, EUiInputIconFlags } from '@openrollclient/ui'
  import { UIInputButton } from '@openrollclient/ui'
  import { UIInputIcon } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'

  import ShowcaseSection from './ShowcaseSection.svelte'
  import './input-prompts.css'

  const complete = EUiInputIconFlags.Container | EUiInputIconFlags.Glyph
  const layers = [
    { flags: complete, label: 'Complete' },
    { flags: EUiInputIconFlags.Container, label: 'Container' },
    { flags: EUiInputIconFlags.Glyph, label: 'Glyph' },
  ]

  let device = $state<EUiInputDevice>(EUiInputDevice.Xbox)
  let bundle = $state<IUiInputBundle | null>(null)
  let failure = $state(0)
  let layer = $state(complete)
  let monochrome = $state(0)
  let size = $state(72)
  let activations = $state(0)

  const selected = $derived(INPUT_DEVICES.find(option => option.id === device))
  const flags = $derived(layer | (monochrome === 1 ? EUiInputIconFlags.Monochrome : EUiInputIconFlags.None))
  const primary = $derived(device === EUiInputDevice.Keyboard ? 'e' : device === EUiInputDevice.PlayStation ? 'face-cross' : 'face-a')
  const back = $derived(device === EUiInputDevice.Keyboard ? 'esc' : device === EUiInputDevice.PlayStation ? 'face-circle' : 'face-b')
  const home = $derived(device === EUiInputDevice.Keyboard ? 'tab' : 'home')
  const usage = $derived(`<UIInputIcon device={EUiInputDevice.${EUiInputDevice[device]}} input="${primary}" label="Interact" size={48} />`)

  $effect(() => {
    const requested = device
    let active = true
    bundle = null
    failure = 0
    loadInputBundle(requested)
      .then(loaded => {
        if (active) bundle = loaded
      })
      .catch(() => {
        if (active) failure = 1
      })
    return (): void => {
      active = false
    }
  })
</script>

<ui-input-studies>
  <ui-input-study-header>
    <ui-lab-kicker>Painted Obsidian · Input prompts</ui-lab-kicker>
    <h1>A familiar sign. A shared material.</h1>
    <p>Choose a device to explore its complete set. Painted containers and crisp symbols compose into one prompt; keyboard keys keep their square silhouette.</p>
  </ui-input-study-header>

  <ui-input-study-controls aria-label="Input prompt device">
    {#each INPUT_DEVICES as option (option.id)}
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}
        pressed={device === option.id ? 1 : 0}
        onclick={() => {
          device = option.id
          activations = 0
        }}>{option.label}</UIButton
      >
    {/each}
  </ui-input-study-controls>

  <ShowcaseSection
    id="input-gallery"
    title={selected?.label ?? 'Input prompts'}
    description="One device at a time. Face buttons, shoulders, triggers, sticks, navigation and device-specific controls."
    code={usage}
  >
    <ui-input-study-controls>
      <ui-input-study-control>
        <span>Layers</span>
        {#each layers as choice (choice.flags)}
          <UIButton
            intent={EUiButtonIntent.Ghost}
            density={EUiButtonDensity.Compact}
            pressed={layer === choice.flags ? 1 : 0}
            onclick={() => (layer = choice.flags)}>{choice.label}</UIButton
          >
        {/each}
      </ui-input-study-control>
      <ui-input-study-control>
        <span>Size</span>
        {#each [32, 48, 72, 96] as pixels (pixels)}
          <UIButton
            intent={EUiButtonIntent.Ghost}
            density={EUiButtonDensity.Compact}
            pressed={size === pixels ? 1 : 0}
            onclick={() => (size = pixels)}>{pixels}</UIButton
          >
        {/each}
      </ui-input-study-control>
      <UIButton
        intent={EUiButtonIntent.Ghost}
        density={EUiButtonDensity.Compact}
        pressed={monochrome}
        onclick={() => (monochrome = monochrome === 1 ? 0 : 1)}>Theme ink</UIButton
      >
    </ui-input-study-controls>

    {#if bundle !== null}
      <ui-input-study-summary
        >{bundle.inputs.length} prompts · {Object.keys(bundle.containers.frames).length} reusable {Object.keys(bundle.containers.frames).length === 1 ? 'container' : 'containers'} · {Object.keys(
          bundle.glyphs.frames,
        ).length} glyphs</ui-input-study-summary
      >
      <ui-input-study-gallery>
        {#each bundle.inputs as entry (entry.id)}
          <ui-input-study-card>
            <ui-input-study-art
              ><UIInputIcon
                {device}
                input={entry.id}
                label={inputLegend(entry.id)}
                {size}
                {flags}
              /></ui-input-study-art
            >
            <span>{inputLegend(entry.id)}</span>
          </ui-input-study-card>
        {/each}
      </ui-input-study-gallery>
    {:else}
      <p role="status">{failure === 1 ? 'This device could not load. Choose another device, then return to retry.' : 'Loading device prompts…'}</p>
    {/if}
  </ShowcaseSection>

  <ShowcaseSection
    id="input-layers"
    title="Compose once, reuse everywhere"
    description="The container holds the painted material. A white mask supplies the symbol and takes either its familiar color or the theme’s ink."
  >
    <ui-input-study-equation>
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input={primary}
          label="Container only"
          size={112}
          flags={EUiInputIconFlags.Container}
        /><span>Container</span></ui-input-study-example
      >
      <b aria-hidden="true">+</b>
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input={primary}
          label="Glyph only"
          size={112}
          flags={EUiInputIconFlags.Glyph}
        /><span>Glyph</span></ui-input-study-example
      >
      <b aria-hidden="true">=</b>
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input={primary}
          label="Composed prompt"
          size={112}
        /><span>Composed</span></ui-input-study-example
      >
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input={primary}
          label="Monochrome prompt"
          size={112}
          flags={complete | EUiInputIconFlags.Monochrome}
        /><span>Theme ink</span></ui-input-study-example
      >
    </ui-input-study-equation>
  </ShowcaseSection>

  <ShowcaseSection
    id="input-buttons"
    title="Prompts in controls"
    description="Use a prompt beside an action, compose it inside a button, or give an icon-only control an accessible name."
    code={'<UIInputButton {device} input="' + primary + '" label="Interact" onclick={interact}><UILabel>Interact</UILabel></UIInputButton>'}
  >
    <ui-input-study-actions>
      <UIInputButton
        {device}
        input={primary}
        label="Interact"
        intent={EUiButtonIntent.Commit}
        onclick={() => (activations += 1)}><UILabel>Interact</UILabel></UIInputButton
      >
      <UIInputButton
        {device}
        input={back}
        label="Back"
        onclick={() => (activations += 1)}><UILabel>Back</UILabel></UIInputButton
      >
      <UIInputButton
        {device}
        input={home}
        label="Open menu"
        onclick={() => (activations += 1)}
      />
      <UIInputButton
        {device}
        input={primary}
        label="Unavailable action"
        disabled><UILabel>Unavailable</UILabel></UIInputButton
      >
      <ui-input-study-hint
        ><UIInputIcon
          {device}
          input={primary}
          label={inputLegend(primary)}
          size={36}
        /><span>Inspect object</span></ui-input-study-hint
      >
    </ui-input-study-actions>
    <ui-input-study-summary role="status">{activations === 0 ? 'Activate a control to try it.' : `Controls activated ${activations} ${activations === 1 ? 'time' : 'times'}.`}</ui-input-study-summary>
  </ShowcaseSection>

  <ShowcaseSection
    id="input-density"
    title="At a glance"
    description="Compare small hints with larger prompts, a held state and a readable fallback for an unassigned binding."
  >
    <ui-input-study-actions>
      {#each [24, 32, 48, 64, 96] as pixels (pixels)}
        <ui-input-study-example
          ><UIInputIcon
            {device}
            input={primary}
            label={inputLegend(primary)}
            size={pixels}
          /><span>{pixels}px</span></ui-input-study-example
        >
      {/each}
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input={primary}
          label="Held prompt"
          size={64}
          flags={complete | EUiInputIconFlags.Pressed}
        /><span>Held</span></ui-input-study-example
      >
      <ui-input-study-example
        ><UIInputIcon
          {device}
          input="unassigned"
          label="Unassigned binding"
          size={64}
        /><span>Fallback</span></ui-input-study-example
      >
    </ui-input-study-actions>
  </ShowcaseSection>

  {#if device === EUiInputDevice.Keyboard}
    <ShowcaseSection
      id="input-chords"
      title="Keyboard combinations"
      description="Square keycaps distinguish keyboard hints from controller prompts."
    >
      <ui-input-study-actions>
        <ui-input-study-hint
          ><UIInputIcon
            {device}
            input="ctrl"
            label="Control"
          /><span aria-hidden="true">+</span><UIInputIcon
            {device}
            input="e"
            label="E"
          /><span>Quick interact</span></ui-input-study-hint
        >
        <ui-input-study-hint
          ><UIInputIcon
            {device}
            input="arrow-left"
            label="Left arrow"
          /><UIInputIcon
            {device}
            input="arrow-right"
            label="Right arrow"
          /><span>Previous / next</span></ui-input-study-hint
        >
        <ui-input-study-hint
          ><UIInputIcon
            {device}
            input="esc"
            label="Escape"
          /><span>Close</span></ui-input-study-hint
        >
      </ui-input-study-actions>
    </ShowcaseSection>
  {/if}
</ui-input-studies>
