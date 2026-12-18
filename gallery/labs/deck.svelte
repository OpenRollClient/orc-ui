<script lang="ts">
  import { EUiRequirementActionFlags } from '@openrollclient/ui'
  import { UIBudgetMeter } from '@openrollclient/ui'
  import { UIDeckRow } from '@openrollclient/ui'
  import { UIDeckTile } from '@openrollclient/ui'
  import { UILevelBanner } from '@openrollclient/ui'
  import { UIRequirementChain } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiTreeState } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface ITile {
    key: string
    name: string
    kind: string
    state: number
    stateLabel: string
    cost: string
    reason: string
    isNew: number
    canAdd: number
    icon: number
  }

  const TILES: readonly ITile[] = [
    { key: 'held', name: 'Fighter', kind: 'Class', state: EUiTreeState.Held, stateLabel: 'Held', cost: 'Level 2', reason: '', isNew: 0, canAdd: 0, icon: EUiIconName.Weapon },
    { key: 'granted', name: 'Second Wind', kind: 'Trait', state: EUiTreeState.Granted, stateLabel: 'Granted', cost: '', reason: '', isNew: 0, canAdd: 0, icon: EUiIconName.Achievement },
    { key: 'available', name: 'Great Weapon Master', kind: 'Feat', state: EUiTreeState.Available, stateLabel: 'Available', cost: '', reason: '', isNew: 0, canAdd: 1, icon: EUiIconName.Weapon },
    {
      key: 'locked',
      name: 'Eldritch Knight',
      kind: 'Subclass',
      state: EUiTreeState.Locked,
      stateLabel: 'Locked',
      cost: '',
      reason: 'Needs Fighter level 3',
      isNew: 0,
      canAdd: 0,
      icon: EUiIconName.Wand,
    },
    { key: 'new', name: 'Action Surge', kind: 'Trait', state: EUiTreeState.Granted, stateLabel: 'Granted', cost: '', reason: '', isNew: 1, canAdd: 0, icon: EUiIconName.Dice },
    { key: 'cost', name: 'Athletics', kind: 'Skill', state: EUiTreeState.Available, stateLabel: 'Available', cost: 'Cost 1', reason: '', isNew: 0, canAdd: 1, icon: EUiIconName.Achievement },
  ]

  let added = $state<string[]>([])
  let message = $state('')
  let selected = $state('available')
  let removed = $state('')
  let chain = $state('')
</script>

<ShowcaseSection
  id="sec-1"
  title="Tiles"
  description="One card of the deck: state mark, kind, name, cost, the requirement a locked card waits for, the new mark and a quick add. An available tile shows the add button and no second plus."
>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
    {#each TILES as tile (tile.key)}
      {@const held = added.includes(tile.key)}
      <UIDeckTile
        name={tile.name}
        kind={tile.kind}
        state={held ? EUiTreeState.Held : tile.state}
        stateLabel={held ? 'Held' : tile.stateLabel}
        cost={tile.cost}
        reason={tile.reason}
        isNew={tile.isNew}
        newLabel="New"
        canAdd={held ? 0 : tile.canAdd}
        addLabel={`Add to deck: ${tile.name}`}
        icon={tile.icon}
        selected={selected === tile.key ? 1 : 0}
        onSelect={() => {selected = tile.key; message = 'Selected ' + tile.name}}
        onSecondary={() => (message = 'Inspect ' + tile.name)}
        onAdd={() => {added = [...added, tile.key]; message = 'Added ' + tile.name}}
      />
    {/each}
  </div>
  <output aria-live="polite">{message}</output>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Rows"
  description="The deck list: a held card with its remove, a granted card that cannot leave. Targets are at least 44 px on touch."
>
  <div class="flex max-w-md flex-col gap-1">
    <UIDeckRow
      name="Strength"
      kind="Attribute"
      value="16"
      stateLabel="Held"
      selected={1}
      isNew={1}
      newLabel="New"
      canRemove={1}
      removeLabel="Remove Strength"
      onSelect={() => (removed = '')}
      onRemove={() => (removed = 'Strength')}
    />
    <UIDeckRow
      name="Second Wind"
      kind="Trait"
      state={EUiTreeState.Granted}
      stateLabel="Granted"
      onSelect={() => (removed = '')}
    />
    <p class="mt-2 text-xs text-zinc-500">removed: {removed === '' ? '—' : removed}</p>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="sec-3"
  title="Budgets"
  description="A pool the cards spend from. The new mark shows a pool that grew with the level."
>
  <div class="flex max-w-md flex-col gap-2">
    <UIBudgetMeter
      label="Skills"
      used={2}
      limit={3}
      valueLabel="2 / 3"
      isNew={1}
      newLabel="New"
    />
    <UIBudgetMeter
      label="Cantrips"
      used={0}
      limit={0}
      valueLabel="0 / 0"
    />
    <UIBudgetMeter
      label="Spells"
      used={4}
      limit={4}
      valueLabel="4 / 4"
    />
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="sec-4"
  title="Requirement chain"
  description="What adding, replacing or removing a card pulls along. A card that leaves is marked; a locked one says what it waits for."
>
  <div class="flex max-w-xl flex-col gap-3">
    <UIRequirementChain
      label="This card needs other cards first. Add them too?"
      requirements={[
        { id: 'fighter', label: 'Fighter', state: EUiTreeState.Available, depth: 0, stateLabel: 'Add to deck' },
        { id: 'second-wind', label: 'Second Wind', state: EUiTreeState.Available, depth: 1, stateLabel: 'Add to deck' },
      ]}
      actionLabel="Add them all"
      cancelLabel="Cancel"
      actionFlags={EUiRequirementActionFlags.Confirm | EUiRequirementActionFlags.Cancel}
      onConfirm={() => (chain = 'added')}
      onCancel={() => (chain = 'cancelled')}
    />
    <UIRequirementChain
      label="This card takes the place of another. Cards that depend on that one leave too."
      requirements={[
        { id: 'leaves:human', label: 'Human', state: EUiTreeState.Locked, depth: 0, stateLabel: 'Leaves the deck' },
        { id: 'elf', label: 'Elf', state: EUiTreeState.Available, depth: 0, stateLabel: 'Add to deck' },
      ]}
      actionLabel="Replace"
      cancelLabel="Cancel"
      actionFlags={EUiRequirementActionFlags.Confirm | EUiRequirementActionFlags.Cancel | EUiRequirementActionFlags.Destructive}
      onConfirm={() => (chain = 'replaced')}
      onCancel={() => (chain = 'cancelled')}
    />
    <p class="text-xs text-zinc-500">chain: {chain === '' ? '—' : chain}</p>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="sec-5"
  title="Level banner"
  description="What a level up changes: the numbers that grew, and the sentence that says new options are marked."
>
  <div class="max-w-xl">
    <UILevelBanner
      title="Level up"
      changes={['Your deck is open. New options are marked.']}
      growth={[
        { label: 'Fighter', from: '1', to: '2' },
        { label: 'Hit points', from: '12', to: '20' },
      ]}
    />
  </div>
</ShowcaseSection>
