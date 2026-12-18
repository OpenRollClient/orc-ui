<script lang="ts">
  import type { IUiSelectOption } from '@openrollclient/ui'

  import { UICheck } from '@openrollclient/ui'
  import { EUiFieldLayout } from '@openrollclient/ui'
  import { UIField } from '@openrollclient/ui'
  import { formatPercent, formatUnit } from '@openrollclient/ui'
  import { EUiInputDensity, EUiInputFlags, EUiInputKind } from '@openrollclient/ui'
  import { UIDropdown } from '@openrollclient/ui'
  import { UIInput } from '@openrollclient/ui'
  import { UINumber } from '@openrollclient/ui'
  import { UISlider } from '@openrollclient/ui'
  import { UIStepper } from '@openrollclient/ui'
  import { UITextarea } from '@openrollclient/ui'
  import { UIToggle } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
  import './lab.css'

  let name = $state('')
  let query = $state('')
  let command = $state('')
  let compact = $state('')
  let secret = $state('')
  let notes = $state('')
  let remember = $state(0)
  let size = $state('')
  const sizeOptions: IUiSelectOption[] = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
    { value: 'huge', label: 'Huge' },
  ]
  let tier = $state('')

  let back = $state(18)
  let height = $state(12.5)
  let fov = $state(45)
  let lookHeight = $state(0.8)
  let cols = $state(40)
  let bounded = $state(4)
  let compactCount = $state(2)
  let negative = $state(-12.25)
  let lockedNumber = $state(7)
  let invalidNumber = $state(999)
  const dollyRows = [
    { key: 'a', label: 'A · close' },
    { key: 'b', label: 'B · low bow' },
    { key: 'c', label: 'C · high bow' },
    { key: 'd', label: 'D · far' },
  ] as const
  const dolly = $state({
    a: { back: 9, up: 7, fov: 34 },
    b: { back: 14, up: 10, fov: 40 },
    c: { back: 22, up: 16, fov: 46 },
    d: { back: 30, up: 24, fov: 52 },
  })

  let worldDetail = $state('')
  let revealPolicy = $state('')
  let uiScale = $state(1)
  let ambientOcclusion = $state(0)
  let extension = $state(1)
  let extendReach = $state(3)
  let mapUrl = $state('')
  let seatCount = $state(6)
  const detailOptions: IUiSelectOption[] = [
    { value: 'greybox', label: 'Grey boxes only' },
    { value: 'hero', label: 'Buildings' },
    { value: 'full', label: 'Buildings + scenery' },
  ]
  const revealOptions: IUiSelectOption[] = [
    { value: 'wait', label: 'Wait for the board' },
    { value: 'early', label: 'Reveal early' },
  ]
  const percent = formatPercent()
  const tiles = formatUnit(' tiles')
</script>

<ShowcaseSection
  id="inputs"
  title="Fields"
  description="UIField owns label, hint, and error. UIInput is text, search, or code. Glass and terminal are not looks."
  code={'<UIField label="Name">{#snippet children(field)}<UIInput bind:value id={field.id} describedBy={field.describedBy} />{/snippet}</UIField>'}
>
  <ui-input-lab>
    <UIField
      label="Name"
      hint="Caller localizes the placeholder."
    >
      {#snippet children(field)}
        <UIInput
          bind:value={name}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Character name"
        />
      {/snippet}
    </UIField>

    <UIField label="Search">
      {#snippet children(field)}
        <UIInput
          bind:value={query}
          id={field.id}
          describedBy={field.describedBy}
          kind={EUiInputKind.Search}
          flags={EUiInputFlags.Clearable}
          placeholder="Items, spells, creatures"
        />
      {/snippet}
    </UIField>

    <UIField
      label="Command"
      hint="Code kind: monospace, no spell check."
    >
      {#snippet children(field)}
        <UIInput
          bind:value={command}
          id={field.id}
          describedBy={field.describedBy}
          kind={EUiInputKind.Code}
          autocomplete="off"
          placeholder="/roll 2d20+3"
        />
      {/snippet}
    </UIField>

    <UIField label="Password">
      {#snippet children(field)}
        <UIInput
          bind:value={secret}
          id={field.id}
          describedBy={field.describedBy}
          kind={EUiInputKind.Password}
          autocomplete="new-password"
          placeholder="••••••••"
        />
      {/snippet}
    </UIField>

    <UIField label="Compact">
      {#snippet children(field)}
        <UIInput
          bind:value={compact}
          id={field.id}
          describedBy={field.describedBy}
          density={EUiInputDensity.Compact}
          placeholder="Compact density"
        />
      {/snippet}
    </UIField>

    <UIField label="Disabled">
      {#snippet children(field)}
        <UIInput
          id={field.id}
          describedBy={field.describedBy}
          flags={EUiInputFlags.Disabled}
          value="Cannot edit"
        />
      {/snippet}
    </UIField>

    <UIField
      label="Invalid"
      error="This name is taken."
    >
      {#snippet children(field)}
        <UIInput
          value="already-used"
          id={field.id}
          describedBy={field.describedBy}
          flags={field.invalid === 1 ? EUiInputFlags.Invalid : EUiInputFlags.None}
        />
      {/snippet}
    </UIField>

    <UIField
      label="Size"
      hint="One control kind per field."
    >
      {#snippet children(field)}
        <UIDropdown
          bind:value={size}
          options={sizeOptions}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Pick a size"
        />
      {/snippet}
    </UIField>

    <UIField
      label="Tier"
      error="A tier is required."
    >
      {#snippet children(field)}
        <UIDropdown
          bind:value={tier}
          options={sizeOptions}
          id={field.id}
          describedBy={field.describedBy}
          flags={field.invalid === 1 ? EUiInputFlags.Invalid : EUiInputFlags.None}
          placeholder="Pick a tier"
        />
      {/snippet}
    </UIField>

    <UICheck
      bind:checked={remember}
      label="Remember this name"
    />

    <UIField
      label="Notes"
      hint="Vertical resize only."
    >
      {#snippet children(field)}
        <UITextarea
          bind:value={notes}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Journal, report, or flavor"
        />
      {/snippet}
    </UIField>
  </ui-input-lab>
</ShowcaseSection>

<ShowcaseSection
  id="numbers"
  title="Numbers"
  description="A figure is not text: UINumber binds a number, reads right-aligned and tabular, and holds the keystrokes as a draft. Only a finite parse commits — a field mid-word (empty, a lone minus, a hanging exponent) never reaches the host. Bounds land on blur, so typing 5 on the way to 50 is not clamped out from under you."
  code={'<UINumber bind:value={dolly.a.back} step={0.5} onchange={applyDolly} />'}
>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-end gap-6">
      <ui-lab-control class="w-28">
        <ui-lab-label>Integer</ui-lab-label>
        <UINumber
          bind:value={cols}
          min={1}
        />
        <ui-lab-readout>{cols}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Decimal</ui-lab-label>
        <UINumber
          bind:value={height}
          step={0.5}
        />
        <ui-lab-readout>{height}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Negative</ui-lab-label>
        <UINumber
          bind:value={negative}
          step={0.25}
        />
        <ui-lab-readout>{negative}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Bounded 1–8</ui-lab-label>
        <UINumber
          bind:value={bounded}
          min={1}
          max={8}
        />
        <ui-lab-readout>{bounded} · type 99 and leave the field</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Compact</ui-lab-label>
        <UINumber
          bind:value={compactCount}
          density={EUiInputDensity.Compact}
          min={0}
          max={99}
        />
        <ui-lab-readout>{compactCount}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Disabled</ui-lab-label>
        <UINumber
          bind:value={lockedNumber}
          flags={EUiInputFlags.Disabled}
        />
        <ui-lab-readout>{lockedNumber}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-28">
        <ui-lab-label>Invalid</ui-lab-label>
        <UINumber
          bind:value={invalidNumber}
          flags={EUiInputFlags.Invalid}
        />
        <ui-lab-readout>{invalidNumber}</ui-lab-readout>
      </ui-lab-control>
      <ui-lab-control class="w-40">
        <ui-lab-label>Placeholder</ui-lab-label>
        <UINumber
          bind:value={fov}
          min={15}
          max={90}
          placeholder="Degrees"
        />
        <ui-lab-readout>{fov}</ui-lab-readout>
      </ui-lab-control>
    </div>

    <ui-lab-control>
      <ui-lab-label>A column of figures — the camera dolly grid</ui-lab-label>
      <div class="grid max-w-lg grid-cols-[minmax(0,1.2fr)_0.9fr_0.9fr_0.85fr] items-center gap-x-2 gap-y-1.5">
        <span></span>
        <ui-lab-label>Back</ui-lab-label>
        <ui-lab-label>Height</ui-lab-label>
        <ui-lab-label>FOV°</ui-lab-label>
        {#each dollyRows as row (row.key)}
          <ui-lab-label>{row.label}</ui-lab-label>
          <UINumber
            bind:value={dolly[row.key].back}
            step={0.5}
          />
          <UINumber
            bind:value={dolly[row.key].up}
            step={0.5}
          />
          <UINumber
            bind:value={dolly[row.key].fov}
            min={15}
            max={90}
          />
        {/each}
        <ui-lab-label>Look height</ui-lab-label>
        <span></span>
        <span></span>
        <UINumber
          bind:value={lookHeight}
          step={0.1}
        />
      </div>
      <ui-lab-readout>Tabular figures keep the four columns aligned while every one of them is edited.</ui-lab-readout>
    </ui-lab-control>

    <div class="flex flex-wrap items-end gap-6">
      <ui-lab-control>
        <ui-lab-label>Free typing</ui-lab-label>
        <div class="w-28">
          <UINumber
            bind:value={back}
            step={0.5}
          />
        </div>
      </ui-lab-control>
      <ui-lab-control>
        <ui-lab-label>Bounded nudging</ui-lab-label>
        <UIStepper
          bind:value={bounded}
          min={1}
          max={8}
          format={tiles}
        />
      </ui-lab-control>
      <ui-lab-readout class="max-w-sm">Same figure, two jobs. UINumber is for a value you know and type; UIStepper is for a short bounded range you nudge.</ui-lab-readout>
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="field-rows"
  title="Settings rows"
  description="The same UIField in its Row layout: the label becomes the title, the hint its explanation, and the control sits at the end of the line. One field, two layouts — a settings screen is not a second kit."
  code={'<UIField layout={EUiFieldLayout.Row} label="Reveal" hint="Hold the loading screen until the board is there.">\n  {#snippet children(field)}<UIDropdown bind:value={reveal} options={revealOptions} id={field.id} />{/snippet}\n</UIField>'}
>
  <div class="flex max-w-2xl flex-col gap-4">
    <UIField
      layout={EUiFieldLayout.Row}
      label="World detail"
      hint="Grey boxes reveal fastest — nothing is waited for. Scenery always streams in after."
    >
      {#snippet children(field)}
        <UIDropdown
          bind:value={worldDetail}
          options={detailOptions}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Buildings"
        />
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="Reveal"
      hint="Hold the loading screen until the board is really there, or drop it the moment boot ends."
    >
      {#snippet children(field)}
        <UIDropdown
          bind:value={revealPolicy}
          options={revealOptions}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Wait for the board"
        />
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="Scale UI"
      hint="HUD, type, and chrome. Follows the viewport; this slider multiplies it."
    >
      {#snippet children(field)}
        <div class="w-40">
          <UISlider
            bind:value={uiScale}
            min={0.75}
            max={1.5}
            step={0.05}
            format={percent}
            id={field.id}
            describedBy={field.describedBy}
          />
        </div>
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="Ambient occlusion"
      hint="Contact darkening — what makes a building sit ON the table instead of floating."
    >
      {#snippet children(field)}
        <UICheck
          bind:checked={ambientOcclusion}
          id={field.id}
        />
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="Seats"
      hint="Players the table admits before it locks."
    >
      {#snippet children(field)}
        <div class="w-20">
          <UINumber
            bind:value={seatCount}
            min={1}
            max={12}
            id={field.id}
            describedBy={field.describedBy}
          />
        </div>
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="Map image"
      error="That URL did not resolve to an image."
    >
      {#snippet children(field)}
        <div class="w-64">
          <UIInput
            bind:value={mapUrl}
            id={field.id}
            describedBy={field.describedBy}
            flags={field.invalid === 1 ? EUiInputFlags.Invalid : EUiInputFlags.None}
            placeholder="https://…/map.jpg"
          />
        </div>
      {/snippet}
    </UIField>

    <UIField
      layout={EUiFieldLayout.Row}
      label="No hint"
    >
      {#snippet children(field)}
        <UICheck
          bind:checked={remember}
          id={field.id}
        />
      {/snippet}
    </UIField>
  </div>

  <ui-lab-group-label>Controls that own their row</ui-lab-group-label>
  <div class="flex max-w-2xl flex-col gap-4">
    <div class="flex items-center justify-between gap-4">
      <UIToggle
        bind:checked={extension}
        label="Board extension"
      />
      <UIStepper
        bind:value={extendReach}
        min={1}
        max={8}
        label="Reach"
        format={tiles}
      />
    </div>
    <ui-lab-readout>
      A switch is its own label — the words are the hit area and the accessible name, so it never goes inside a field. The stepper is a group of two buttons, which no
      <code>&lt;label for&gt;</code> can point at. Both carry their own <code>label</code> instead.
    </ui-lab-readout>
  </div>
</ShowcaseSection>
