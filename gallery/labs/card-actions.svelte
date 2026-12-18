<script lang="ts">
  import type { IUiCardAction, UiCardActionsAppearance, UiCardActionsShape } from '@openrollclient/ui'





  import { EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { EUiCardActionsAppearance, EUiCardActionsShape } from '@openrollclient/ui'
  import { UICardActions } from '@openrollclient/ui'
  import { UIQuickMenuCards } from '@openrollclient/ui'
  import { UISlotCard } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { UIDropdown } from '@openrollclient/ui'
  import { ORCard } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  import './card-actions-lab.css'

  const finishes = [
    { label: 'Default', appearance: EUiCardActionsAppearance.Default },
    { label: 'Variant 1', appearance: EUiCardActionsAppearance.Variant1 },
    { label: 'Variant 2', appearance: EUiCardActionsAppearance.Variant2 },
  ]
  const modes = [
    { label: 'Default mode', palette: 'default' },
    { label: 'Edit mode', palette: 'crimson' },
    { label: 'Painting mode', palette: 'lagoon' },
  ]
  const counts = Array.from({ length: 8 }, (_, index) => ({ label: String(index + 1), value: String(index + 1) }))
  const shapes = [
    { label: 'Auto', value: '0' },
    { label: 'Hexagon', value: '6' },
    { label: 'Octagon', value: '8' },
  ]
  const faces = [
    { label: 'Icon and label', value: 'both' },
    { label: 'Icon only', value: 'icon' },
    { label: 'Label only', value: 'label' },
    { label: 'Shape only', value: 'shape' },
  ]
  const actionSamples = [
    { id: 'apply', label: 'Apply', icon: EUiIconName.Check, tip: 'Apply this card' },
    { id: 'inspect', label: 'Inspect', icon: EUiIconName.ScrollSearch, tip: 'Inspect the card details' },
    { id: 'pin', label: 'Pin', icon: EUiIconName.Marker, tip: 'Pin to favorites' },
    { id: 'copy', label: 'Copy', icon: EUiIconName.Copy, tip: 'Create a duplicate' },
    { id: 'share', label: 'Share', icon: EUiIconName.Share, tip: 'Copy a share link' },
    { id: 'move', label: 'Move', icon: EUiIconName.EditorMove, tip: 'Move to a different slot' },
    { id: 'hide', label: 'Hide', icon: EUiIconName.Visibility, tip: 'Hide from the quick menu' },
    { id: 'remove', label: 'Remove', icon: EUiIconName.Remove, tip: 'Remove from this list' },
  ]
  import {items,feels as TIME_OF_DAY_ENTRIES} from './cards.js'
  const feels=TIME_OF_DAY_ENTRIES.filter(entry=>entry.slug!=='mood.time.noon')
  const quickCards = feels.map(entry => ({ id: entry.slug, label: entry.name.en }))
  const cardChoices = TIME_OF_DAY_ENTRIES.filter(entry => ['mood.time.dawn', 'mood.time.noon', 'mood.time.red-moon-night'].includes(entry.slug))
  const cardActions: IUiCardAction[] = cardChoices.map(entry => ({
    id: entry.slug,
    label: entry.name.en,
    card: { entity: entry.entity },
  }))
  const mixedActions: IUiCardAction[] = [
    { id: 'clear', label: 'Clear', icon: { name: EUiIconName.Remove }, showLabel: true, tooltip: { text: 'Clear the demo choice' } },
    ...cardActions.filter(action => action.id !== 'mood.time.noon'),
  ]

  let count = $state('3')
  let shape = $state('0')
  let faceStyle = $state('both')
  let tooltips = $state(true)
  let pulse = $state(true)
  let equipped = $state('')
  let selected = $state('')
  let applied = $state('')
  let pinned = $state('')
  let receipt = $state('')
  let sampleSelection = $state<Record<string, string>>({})
  let cardSelection = $state('')
  let mixedSelection = $state('')

  const armedCards = $derived(cardActions.map(action => ({ ...action, pressed: action.id === cardSelection })))
  const armedMixed = $derived(mixedActions.map(action => ({ ...action, pressed: action.id === mixedSelection })))
  let slotReceipt = $state('')
  let quickReceipt = $state('')
  const geometry = $derived(Number(shape) as UiCardActionsShape)
  const actions = $derived(
    actionSamples.slice(0, Number(count)).map((sample): IUiCardAction => ({
      id: sample.id,
      label: sample.label,
      showLabel: faceStyle === 'both' || faceStyle === 'label',
      ...(faceStyle === 'both' || faceStyle === 'icon' ? { icon: { name: sample.icon } } : {}),
      ...(tooltips ? { tooltip: { text: sample.tip } } : {}),
      ...(sample.id === 'remove' ? { intent: EUiButtonIntent.Destroy } : {}),
    })),
  )

  function quickActions(id: string): IUiCardAction[] {
    return [
      { id: 'apply', label: 'Apply', icon: { name: EUiIconName.Check }, showLabel: true, tooltip: { text: 'Apply to the demo board' }, disabled: id === applied },
      { id: 'inspect', label: 'Inspect', icon: { name: EUiIconName.ScrollSearch }, tooltip: { text: 'Inspect this Feel' } },
      { id: 'pin', label: 'Pin', icon: { name: EUiIconName.Marker }, tooltip: { text: 'Toggle favorite' }, pressed: id === pinned },
    ]
  }
</script>

<svelte:head><title>ORC · Card actions lab</title></svelte:head>

{#snippet sample(label: string, appearance: UiCardActionsAppearance, onpick?: (message: string) => void)}
  <UICardActions
    label={`${label} actions`}
    actions={actions.map(action => ({ ...action, pressed: sampleSelection[label] === action.id }))}
    shape={geometry}
    {appearance}
    motion={{ pulse }}
    onaction={id => {
      sampleSelection[label] = id
      onpick?.(`${label} · ${actions.find(action => action.id === id)?.label ?? id}`)
    }}
  />
{/snippet}

<ShowcaseSection
  id="card-actions"
  title="Card actions"
  description="One outline shares its area across the actions. The first action takes the top position when there are three or more."
  code={'<UICardActions label="Card actions" {actions} {onaction} shape={EUiCardActionsShape.Auto} appearance={EUiCardActionsAppearance.Default} />'}
>
  <div class="card-action-lab-controls">
    <UIDropdown
      label="Action count"
      labelPrefix="Actions · "
      options={counts}
      bind:value={count}
    />
    <UIDropdown
      label="Outline"
      labelPrefix="Outline · "
      options={shapes}
      bind:value={shape}
    />
    <UIDropdown
      label="Action face"
      labelPrefix="Face · "
      options={faces}
      bind:value={faceStyle}
    />
    <UIButton
      intent={EUiButtonIntent.Quiet}
      pressed={tooltips ? 1 : 0}
      onclick={() => (tooltips = !tooltips)}>Tooltips</UIButton
    >
    <UIButton
      intent={EUiButtonIntent.Quiet}
      pressed={pulse ? 1 : 0}
      onclick={() => (pulse = !pulse)}>Idle motion</UIButton
    >
  </div>
  <div class="card-action-lab-finishes">
    {#each finishes as finish (finish.appearance)}
      <figure>
        <figcaption>{finish.label}</figcaption>
        {@render sample(finish.label, finish.appearance, message => (receipt = message))}
      </figure>
    {/each}
  </div>
  <output
    class="card-action-lab-status"
    aria-live="polite">{receipt || 'Choose an action to test its hit area.'}</output
  >
</ShowcaseSection>

<ShowcaseSection
  id="card-action-modes"
  title="Game modes"
  description="Compare the same Variant 2 control in each game mode."
>
  <div class="card-action-lab-finishes">
    {#each modes as mode (mode.palette)}
      <figure data-ui-mode-preview={mode.palette}>
        <figcaption>{mode.label}</figcaption>
        {@render sample(mode.label, EUiCardActionsAppearance.Variant2)}
      </figure>
    {/each}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="card-choices"
  title="ORCard choices"
  description="Choose a card directly, or mix cards and actions in one control."
>
  <div class="card-action-lab-pickers">
    <figure>
      <figcaption>Cards</figcaption>
      <UICardActions
        label="Choose a Feel card"
        actions={armedCards}
        size="24rem"
        onaction={id => (cardSelection = id)}
      />
      <output
        class="card-action-lab-status"
        aria-live="polite"
      >
        {cardActions.find(action => action.id === cardSelection)?.label ?? 'Choose a card'}
      </output>
    </figure>
    <figure>
      <figcaption>Cards and actions</figcaption>
      <UICardActions
        label="Choose or clear a Feel card"
        actions={armedMixed}
        size="24rem"
        appearance={EUiCardActionsAppearance.Variant2}
        onaction={id => (mixedSelection = id === 'clear' ? '' : id)}
      />
      <output
        class="card-action-lab-status"
        aria-live="polite"
      >
        {mixedActions.find(action => action.id === mixedSelection)?.label ?? 'Choose a card'}
      </output>
    </figure>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="slot-cards"
  title="Slot cards"
  description="Hover or focus a card to reveal its actions. Selecting a card keeps them visible."
>
  <div class="card-action-lab-cards">
    {#each items as item (item.slug)}
      <UISlotCard
        label={item.name}
        selected={equipped === item.slug}
        onpick={() => (equipped = equipped === item.slug ? '' : item.slug)}
      >
        <ORCard
          entity={item.entity}
          variant="small"
        />
        {#snippet actions()}
          <UICardActions
            label={`Actions for ${item.name}`}
            appearance={EUiCardActionsAppearance.Variant1}
            size="100%"
            actions={[
              { id: 'equip', label: 'Equip', icon: { name: EUiIconName.Check }, showLabel: true, tooltip: { text: 'Equip this item in the demo' } },
              { id: 'inspect', label: 'Inspect', icon: { name: EUiIconName.ScrollSearch }, showLabel: true, tooltip: { text: 'Inspect this item' } },
            ]}
            onaction={id => {
              if (id === 'equip') equipped = item.slug
              slotReceipt = `${id === 'equip' ? 'Equipped' : 'Inspected'} · ${item.name}`
            }}
          />
        {/snippet}
      </UISlotCard>
    {/each}
    <UISlotCard
      label="Empty slot"
      onpick={() => (slotReceipt = 'Picked the empty slot')}
    />
  </div>
  <output
    class="card-action-lab-status"
    aria-live="polite">{slotReceipt || (equipped ? `Selected · ${items.find(item => item.slug === equipped)?.name}` : 'Pick a slot or use its actions.')}</output
  >
</ShowcaseSection>

<ShowcaseSection
  id="quick-menu-cards"
  title="Quick menu cards"
  description="Select a Feel to keep its controls in view, then apply, inspect, or pin it."
>
  <div class="card-action-lab-menu">
    <UIQuickMenuCards
      cards={quickCards}
      label="Feels"
      {selected}
      onpick={id => (selected = selected === id ? '' : id)}
    >
      {#snippet face(card)}
        {@const feel = feels.find(entry => entry.slug === card.id)}
        {#if feel}<ORCard
            entity={feel.entity}
            variant="small"
          />{/if}
      {/snippet}
      {#snippet actions(card)}
        <UICardActions
          label={`Actions for ${card.label}`}
          actions={quickActions(card.id)}
          size="100%"
          onaction={id => {
            if (id === 'apply') applied = card.id
            if (id === 'pin') pinned = pinned === card.id ? '' : card.id
            quickReceipt = `${card.label} · ${id === 'pin' ? (pinned ? 'Pinned' : 'Unpinned') : id === 'apply' ? 'Applied' : 'Inspected'}`
          }}
        />
      {/snippet}
    </UIQuickMenuCards>
    <output
      class="card-action-lab-status"
      aria-live="polite">{quickReceipt || 'Choose a Feel to apply.'}</output
    >
  </div>
</ShowcaseSection>
