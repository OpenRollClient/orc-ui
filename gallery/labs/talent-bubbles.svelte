<script lang="ts">
  import type { UiIconName } from '@openrollclient/ui'
  import type {
    IUiTalentHexOption,
    UiTalentBubbleShape,
    UiTalentBubbleState,
    UiTalentBubbleTier,
    UiTalentBubbleUsage,
    UiTalentBubbleVariant,
    UiTalentNameplateTone,
  } from '@openrollclient/ui'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { UISlider } from '@openrollclient/ui'
  import {
    EUiTalentBubbleShape,
    EUiTalentBubbleState,
    EUiTalentBubbleTier,
    EUiTalentBubbleUsage,
    EUiTalentBubbleVariant,
    EUiTalentNameplateTone,
    UITalentBubble,
    UITalentNameplate,
  } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  import './talent-bubbles-lab.css'

  interface IVariantEntry {
    variant: UiTalentBubbleVariant
    name: string
    blurb: string
  }

  interface IShapeEntry {
    shape: UiTalentBubbleShape
    name: string
    icon: UiIconName
  }

  interface IStateEntry {
    state: UiTalentBubbleState
    name: string
  }

  interface IUsageSpecimen {
    id: string
    label: string
    tag: string
    caption: string
    usage: UiTalentBubbleUsage
    state: UiTalentBubbleState
    variant: UiTalentBubbleVariant
    shape: UiTalentBubbleShape
    icon: UiIconName
  }

  interface IToggleSpecimen {
    id: string
    label: string
    variant: UiTalentBubbleVariant
    shape: UiTalentBubbleShape
    icon: UiIconName
  }

  interface ITierEntry {
    tier: UiTalentBubbleTier
    name: string
  }

  interface IToneEntry {
    tone: UiTalentNameplateTone
    name: string
    label: string
    tag: string
  }

  const VARIANTS: readonly IVariantEntry[] = [
    {
      variant: EUiTalentBubbleVariant.Astrolabe,
      name: 'Astrolabe',
      blurb: 'Engraved observatory hairlines, orbital meridian dashes, cardinal compass finials.',
    },
    {
      variant: EUiTalentBubbleVariant.Forged,
      name: 'Forged',
      blurb: 'Heavy cast-iron mitered bevel facets, corner rivets, deep obsidian recessed well.',
    },
    {
      variant: EUiTalentBubbleVariant.Prism,
      name: 'Prism',
      blurb: 'Split crystalline facets catching directional arcane light, four-point starlight mounts.',
    },
  ]

  const SHAPES: readonly IShapeEntry[] = [
    { shape: EUiTalentBubbleShape.Medallion, name: 'Medallion', icon: EUiIconName.Magic },
    { shape: EUiTalentBubbleShape.Octagon, name: 'Octagon', icon: EUiIconName.Defense },
    { shape: EUiTalentBubbleShape.Hex, name: 'Hex', icon: EUiIconName.HexGrid },
    { shape: EUiTalentBubbleShape.Diamond, name: 'Diamond', icon: EUiIconName.Achievement },
  ]

  const STATES: readonly IStateEntry[] = [
    { state: EUiTalentBubbleState.Default, name: 'Default' },
    { state: EUiTalentBubbleState.Active, name: 'Active' },
    { state: EUiTalentBubbleState.Selected, name: 'Selected' },
    { state: EUiTalentBubbleState.Locked, name: 'Locked' },
  ]

  const USAGE_SPECIMENS: readonly IUsageSpecimen[] = [
    {
      id: 'required',
      label: 'Keystone Pact',
      tag: 'REQ',
      caption: 'Required · Crown',
      usage: EUiTalentBubbleUsage.Required,
      state: EUiTalentBubbleState.Default,
      variant: EUiTalentBubbleVariant.Forged,
      shape: EUiTalentBubbleShape.Octagon,
      icon: EUiIconName.Holy,
    },
    {
      id: 'optional',
      label: 'Astral Drift',
      tag: 'OPT',
      caption: 'Optional · Filigree',
      usage: EUiTalentBubbleUsage.Optional,
      state: EUiTalentBubbleState.Default,
      variant: EUiTalentBubbleVariant.Astrolabe,
      shape: EUiTalentBubbleShape.Medallion,
      icon: EUiIconName.Feather,
    },
    {
      id: 'standard',
      label: 'Iron Resolve',
      tag: '2/3',
      caption: 'Standard · Default',
      usage: EUiTalentBubbleUsage.Standard,
      state: EUiTalentBubbleState.Default,
      variant: EUiTalentBubbleVariant.Forged,
      shape: EUiTalentBubbleShape.Medallion,
      icon: EUiIconName.Defense,
    },
    {
      id: 'active',
      label: 'Arcane Surge',
      tag: 'LIT',
      caption: 'State · Active',
      usage: EUiTalentBubbleUsage.Standard,
      state: EUiTalentBubbleState.Active,
      variant: EUiTalentBubbleVariant.Prism,
      shape: EUiTalentBubbleShape.Diamond,
      icon: EUiIconName.Lightning,
    },
    {
      id: 'selected',
      label: 'Soul Anchor',
      tag: 'FOCUS',
      caption: 'State · Selected',
      usage: EUiTalentBubbleUsage.Standard,
      state: EUiTalentBubbleState.Selected,
      variant: EUiTalentBubbleVariant.Astrolabe,
      shape: EUiTalentBubbleShape.Octagon,
      icon: EUiIconName.Mind,
    },
    {
      id: 'locked',
      label: 'Elder Seal',
      tag: 'LVL 12',
      caption: 'State · Locked',
      usage: EUiTalentBubbleUsage.Standard,
      state: EUiTalentBubbleState.Locked,
      variant: EUiTalentBubbleVariant.Forged,
      shape: EUiTalentBubbleShape.Hex,
      icon: EUiIconName.Spells,
    },
  ]

  const TOGGLE_SPECIMENS: readonly IToggleSpecimen[] = [
    {
      id: 'darkvision',
      label: 'Darkvision',
      variant: EUiTalentBubbleVariant.Astrolabe,
      shape: EUiTalentBubbleShape.Medallion,
      icon: EUiIconName.Visibility,
    },
    {
      id: 'ward',
      label: 'Arcane Ward',
      variant: EUiTalentBubbleVariant.Forged,
      shape: EUiTalentBubbleShape.Octagon,
      icon: EUiIconName.Defense,
    },
    {
      id: 'shadowstep',
      label: 'Shadowstep',
      variant: EUiTalentBubbleVariant.Prism,
      shape: EUiTalentBubbleShape.Diamond,
      icon: EUiIconName.Movement,
    },
  ]

  const STANCE_OPTIONS: readonly IUiTalentHexOption[] = [
    { id: 'bastion', label: 'Bastion', icon: EUiIconName.Defense },
    { id: 'might', label: 'Might', icon: EUiIconName.Strength },
    { id: 'fleet', label: 'Fleet', icon: EUiIconName.Agility },
  ]

  const ELEMENT_OPTIONS: readonly IUiTalentHexOption[] = [
    { id: 'fire', label: 'Fire', icon: EUiIconName.Fire },
    { id: 'cold', label: 'Cold', icon: EUiIconName.Cold },
    { id: 'lightning', label: 'Lightning', icon: EUiIconName.Lightning },
    { id: 'thunder', label: 'Thunder', icon: EUiIconName.Thunder },
  ]

  const ATTUNEMENT_OPTIONS: readonly IUiTalentHexOption[] = [
    { id: 'magic', label: 'Arcane', icon: EUiIconName.Magic },
    { id: 'fire', label: 'Pyre', icon: EUiIconName.Fire },
    { id: 'cold', label: 'Frost', icon: EUiIconName.Cold },
    { id: 'lightning', label: 'Storm', icon: EUiIconName.Lightning },
    { id: 'holy', label: 'Radiant', icon: EUiIconName.Holy },
    { id: 'mind', label: 'Psionic', icon: EUiIconName.Mind },
  ]

  const TIERS: readonly ITierEntry[] = [
    { tier: EUiTalentBubbleTier.Keystone, name: 'Keystone' },
    { tier: EUiTalentBubbleTier.Major, name: 'Major' },
    { tier: EUiTalentBubbleTier.Minor, name: 'Minor' },
  ]

  const NAMEPLATE_TONES: readonly IToneEntry[] = [
    { tone: EUiTalentNameplateTone.Neutral, name: 'Neutral', label: 'Iron Resolve', tag: '2/3' },
    { tone: EUiTalentNameplateTone.Arcane, name: 'Arcane', label: 'Spellweave', tag: 'ACTIVE' },
    { tone: EUiTalentNameplateTone.Required, name: 'Required', label: 'Oathbound', tag: 'REQ' },
    { tone: EUiTalentNameplateTone.Optional, name: 'Optional', label: 'Side Trail', tag: 'OPT' },
    { tone: EUiTalentNameplateTone.Companion, name: 'Companion', label: 'Orky Guide', tag: 'ORKY' },
  ]

  let previewShape = $state<UiTalentBubbleShape>(EUiTalentBubbleShape.Medallion)
  let previewState = $state<UiTalentBubbleState>(EUiTalentBubbleState.Default)
  let vectorSize = $state(92)

  let toggleMap = $state<Record<string, 0 | 1>>({
    darkvision: 1,
    ward: 0,
    shadowstep: 1,
  })
  let toggleReceipt = $state('Click any toggle bubble to test illumination and aria-pressed state.')

  let stanceId = $state('bastion')
  let elementId = $state('fire')
  let attunementId = $state('magic')
  let hexReceipt = $state('Click any perimeter hex pip directly, or click the center medallion to cycle.')

  function formatPixels(value: number): string {
    return `${value}px`
  }

  function handleToggle(specimen: IToggleSpecimen, next: 0 | 1): void {
    toggleMap = { ...toggleMap, [specimen.id]: next }
    toggleReceipt = `${specimen.label} -> ${next === 1 ? 'ON (Active)' : 'OFF (Dormant)'}`
  }

  function optionLabel(options: readonly IUiTalentHexOption[], id: string): string {
    return options.find(item => item.id === id)?.label ?? id
  }

  function handleStanceSelect(id: string, option: IUiTalentHexOption): void {
    stanceId = id
    hexReceipt = `Combat Stance -> ${option.label}`
  }

  function handleElementSelect(id: string, option: IUiTalentHexOption): void {
    elementId = id
    hexReceipt = `Elemental Mastery -> ${option.label}`
  }

  function handleAttunementSelect(id: string, option: IUiTalentHexOption): void {
    attunementId = id
    hexReceipt = `Arcane Attunement -> ${option.label}`
  }
</script>

<svelte:head><title>ORC · Talent bubbles lab</title></svelte:head>

<ShowcaseSection
  id="talent-variants"
  title="Design variants — Astrolabe · Forged · Prism"
  description="Three distinct procedural dark-fantasy craft families across Keystone (116px), Major (84px), and Minor (60px) tiers. Switch shape and state live to inspect how every bezel, facet, and paired nameplate responds."
  code={'<UITalentBubble variant={EUiTalentBubbleVariant.Astrolabe} tier={EUiTalentBubbleTier.Keystone} icon={EUiIconName.Magic} label="Arcane Nexus" tag="CORE" showNameplate={1} />'}
>
  <div class="talent-lab-toolbar">
    <div class="talent-lab-control-group">
      <span class="talent-lab-control-label">Shape</span>
      {#each SHAPES as entry (entry.shape)}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}
          pressed={previewShape === entry.shape ? 1 : 0}
          onclick={() => (previewShape = entry.shape)}
        >
          {entry.name}
        </UIButton>
      {/each}
    </div>
    <div class="talent-lab-control-group">
      <span class="talent-lab-control-label">State</span>
      {#each STATES as entry (entry.state)}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}
          pressed={previewState === entry.state ? 1 : 0}
          onclick={() => (previewState = entry.state)}
        >
          {entry.name}
        </UIButton>
      {/each}
    </div>
  </div>

  <div class="talent-lab-variant-grid">
    {#each VARIANTS as entry (entry.variant)}
      <figure class="talent-lab-card">
        <figcaption class="talent-lab-card-head">
          <strong>{entry.name}</strong>
          <span>{entry.blurb}</span>
        </figcaption>
        <div class="talent-lab-tier-row">
          <UITalentBubble
            variant={entry.variant}
            shape={previewShape}
            tier={EUiTalentBubbleTier.Keystone}
            state={previewState}
            icon={EUiIconName.Magic}
            label="Keystone"
            tag="HUB"
            showNameplate={1}
          />
          <UITalentBubble
            variant={entry.variant}
            shape={previewShape}
            tier={EUiTalentBubbleTier.Major}
            state={previewState}
            icon={EUiIconName.Weapon}
            label="Major"
            tag="2/3"
            showNameplate={1}
          />
          <UITalentBubble
            variant={entry.variant}
            shape={previewShape}
            tier={EUiTalentBubbleTier.Minor}
            state={previewState}
            icon={EUiIconName.Trait}
            label="Minor"
            showNameplate={1}
          />
        </div>
      </figure>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="talent-shapes"
  title="Geometry shapes & procedural vector scaling"
  description="Every frame is computed from pure math in a normalized SVG coordinate space, keeping edges, bevels, and inlays razor-sharp at any projected scale from 48px to 180px. Includes portrait object-fit: contain framing for Orky and character art."
  code={'<UITalentBubble shape={EUiTalentBubbleShape.Hex} size={124} imageSrc="https://openrollclient.com/ui/home-logo.webp" portrait={1} label="Orky" tag="ORKY" nameplateTone={EUiTalentNameplateTone.Companion} showNameplate={1} />'}
>
  <div class="talent-lab-slider-bar">
    <UISlider
      label="Procedural diameter"
      min={48}
      max={180}
      step={2}
      format={formatPixels}
      stops={['48px', '84px', '116px', '148px', '180px']}
      bind:value={vectorSize}
    />
  </div>

  <div class="talent-lab-stage-row">
    {#each SHAPES as entry (entry.shape)}
      <UITalentBubble
        variant={EUiTalentBubbleVariant.Prism}
        shape={entry.shape}
        size={vectorSize}
        icon={entry.icon}
        label={entry.name}
        tag={`${vectorSize}px`}
        showNameplate={1}
      />
    {/each}
    <UITalentBubble
      variant={EUiTalentBubbleVariant.Astrolabe}
      shape={EUiTalentBubbleShape.Medallion}
      size={vectorSize}
      imageSrc="https://openrollclient.com/ui/home-logo.webp"
      imageAlt="Orky emblem"
      portrait={1}
      label="Orky"
      tag="ORKY"
      nameplateTone={EUiTalentNameplateTone.Companion}
      showNameplate={1}
    />
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="talent-usage"
  title="Usage & tree semantics"
  description="Required nodes carry a gilded double collar and top keystone crown; Optional nodes wear recessed notched rims with breathing filigree brackets; Locked nodes recede into forged iron with a subtle lock emblem."
  code={'<UITalentBubble usage={EUiTalentBubbleUsage.Required} shape={EUiTalentBubbleShape.Octagon} icon={EUiIconName.Holy} label="Keystone Pact" tag="REQ" showNameplate={1} />'}
>
  <div class="talent-lab-stage-row">
    {#each USAGE_SPECIMENS as specimen (specimen.id)}
      <div class="talent-lab-specimen">
        <UITalentBubble
          variant={specimen.variant}
          shape={specimen.shape}
          usage={specimen.usage}
          state={specimen.state}
          icon={specimen.icon}
          label={specimen.label}
          tag={specimen.tag}
          showNameplate={1}
        />
        <span class="talent-lab-specimen-caption">{specimen.caption}</span>
      </div>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="talent-interactive"
  title="Interactive toggles & hex options"
  description="Toggle bubbles illuminate their inner bezel, activation sheen, and status pip with aria-pressed. HexOptions bubbles anchor beveled perimeter pips along the hex facets — click any pip directly or click the center to cycle."
  code={'<UITalentBubble usage={EUiTalentBubbleUsage.HexOptions} options={ELEMENT_OPTIONS} selectedOptionId={elementId} onSelectOption={handleElementSelect} label="Elemental" showNameplate={1} />'}
>
  <div class="talent-lab-split">
    <div class="talent-lab-interactive-pane">
      <div class="talent-lab-card-head">
        <strong>Toggle nodes</strong>
        <span>Click to toggle activation sheen, illuminated bezel, and live status pip.</span>
      </div>
      <div class="talent-lab-interactive-row">
        {#each TOGGLE_SPECIMENS as specimen (specimen.id)}
          {@const isPressed = toggleMap[specimen.id] ?? 0}
          <UITalentBubble
            variant={specimen.variant}
            shape={specimen.shape}
            usage={EUiTalentBubbleUsage.Toggle}
            pressed={isPressed}
            icon={specimen.icon}
            label={specimen.label}
            tag={isPressed === 1 ? 'ON' : 'OFF'}
            showNameplate={1}
            onToggle={next => handleToggle(specimen, next)}
          />
        {/each}
      </div>
      <output
        class="talent-lab-status"
        aria-live="polite">{toggleReceipt}</output
      >
    </div>

    <div class="talent-lab-interactive-pane">
      <div class="talent-lab-card-head">
        <strong>Hex options nodes</strong>
        <span>3, 4, and 6 perimeter option pips with active facet edge lighting.</span>
      </div>
      <div class="talent-lab-interactive-row">
        <UITalentBubble
          variant={EUiTalentBubbleVariant.Forged}
          usage={EUiTalentBubbleUsage.HexOptions}
          tier={EUiTalentBubbleTier.Major}
          options={STANCE_OPTIONS}
          selectedOptionId={stanceId}
          label="Stance"
          tag={optionLabel(STANCE_OPTIONS, stanceId)}
          showNameplate={1}
          onSelectOption={handleStanceSelect}
        />
        <UITalentBubble
          variant={EUiTalentBubbleVariant.Prism}
          usage={EUiTalentBubbleUsage.HexOptions}
          tier={EUiTalentBubbleTier.Major}
          options={ELEMENT_OPTIONS}
          selectedOptionId={elementId}
          label="Element"
          tag={optionLabel(ELEMENT_OPTIONS, elementId)}
          showNameplate={1}
          onSelectOption={handleElementSelect}
        />
        <UITalentBubble
          variant={EUiTalentBubbleVariant.Astrolabe}
          usage={EUiTalentBubbleUsage.HexOptions}
          tier={EUiTalentBubbleTier.Keystone}
          options={ATTUNEMENT_OPTIONS}
          selectedOptionId={attunementId}
          label="Attunement"
          tag={optionLabel(ATTUNEMENT_OPTIONS, attunementId)}
          showNameplate={1}
          onSelectOption={handleAttunementSelect}
        />
      </div>
      <output
        class="talent-lab-status"
        aria-live="polite">{hexReceipt}</output
      >
    </div>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="talent-nameplates"
  title="Talent nameplates"
  description="Double-clipped chamfered dark-fantasy plaques with a top collar notch connecting upward to their medallion, forged 1px hairlines, top specular highlight bevel, and optional inline tags across all tiers and semantic tones."
  code={'<UITalentNameplate label="Orky Guide" tag="ORKY" tier={EUiTalentBubbleTier.Keystone} tone={EUiTalentNameplateTone.Companion} />'}
>
  <div class="talent-lab-nameplate-matrix">
    {#each TIERS as tierEntry (tierEntry.tier)}
      <div class="talent-lab-nameplate-row">
        <span class="talent-lab-row-tag">{tierEntry.name}</span>
        {#each NAMEPLATE_TONES as toneEntry (toneEntry.tone)}
          <UITalentNameplate
            tier={tierEntry.tier}
            tone={toneEntry.tone}
            label={toneEntry.label}
            tag={toneEntry.tag}
          />
        {/each}
      </div>
    {/each}

    <div class="talent-lab-nameplate-row">
      <span class="talent-lab-row-tag">States</span>
      <UITalentNameplate
        tone={EUiTalentNameplateTone.Arcane}
        state={EUiTalentBubbleState.Default}
        label="Default"
        tag="1/3"
      />
      <UITalentNameplate
        tone={EUiTalentNameplateTone.Arcane}
        state={EUiTalentBubbleState.Active}
        label="Active"
        tag="LIT"
      />
      <UITalentNameplate
        tone={EUiTalentNameplateTone.Required}
        state={EUiTalentBubbleState.Selected}
        label="Selected"
        tag="REQ"
      />
      <UITalentNameplate
        tone={EUiTalentNameplateTone.Neutral}
        state={EUiTalentBubbleState.Locked}
        label="Locked"
        tag="LOCK"
      />
      <UITalentNameplate
        tone={EUiTalentNameplateTone.Companion}
        collar={0}
        label="No collar"
        tag="ORKY"
      />
    </div>
  </div>
</ShowcaseSection>
