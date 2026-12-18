<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiPresetChoice, IUiPresetPickerWords } from './types'

  import UISlotCard from '../card-actions/UISlotCard.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiInputFlags, EUiInputKind } from '../input/types.js'
  import UIInput from '../input/UIInput.svelte'
  import { animateVisualList, visualListIntro, visualListOutro } from '../visual-root/list-sequence-motion.js'
  import { EUiTabFlags } from '../window/types.js'
  import UITabGroup from '../window/UITabGroup.svelte'

  import { EUiPresetFilter, EUiPresetSource } from './types'
  import './preset-picker.css'

  interface Props {
    choices: readonly IUiPresetChoice[]
    words: IUiPresetPickerWords
    favorites: readonly string[]
    selected: string
    current?: string
    onpick: (id: string) => void
    actions?: Snippet<[IUiPresetChoice]> | undefined
    create?: Snippet
    leading?: Snippet
    footer?: Snippet<[number]>
    status?: Snippet
    card?: Snippet<[IUiPresetChoice]>
    filter?: number
    search?: string
    showFilters?: boolean
  }

  let {
    choices,
    words,
    favorites,
    selected,
    current = '',
    onpick,
    actions,
    create,
    leading,
    footer,
    status,
    card,
    filter = $bindable<number>(EUiPresetFilter.All),
    search = $bindable(''),
    showFilters = true,
  }: Props = $props()
  const filters = $derived([
    { id: EUiPresetFilter.All, label: words.all, href: '', flags: EUiTabFlags.None },
    { id: EUiPresetFilter.Favorites, label: words.favorites, href: '', flags: EUiTabFlags.None },
    { id: EUiPresetFilter.Custom, label: words.custom, href: '', flags: EUiTabFlags.None },
  ])
  const activeFilter = $derived(showFilters ? filter : EUiPresetFilter.All)
  const visible = $derived(
    choices.filter(
      choice =>
        (activeFilter !== EUiPresetFilter.Favorites || favorites.includes(choice.id)) &&
        (activeFilter !== EUiPresetFilter.Custom || choice.source === EUiPresetSource.Custom) &&
        `${choice.label} ${choice.description}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
    ),
  )
</script>

<ui-preset-picker data-orc-card-flat>
  {#if showFilters}
    <UITabGroup
      data={filters}
      selected={filter}
      title={words.filters}
      transitionTabs={false}
      onSelect={id => (filter = id)}
    />
  {/if}
  <UIInput
    bind:value={search}
    kind={EUiInputKind.Search}
    flags={EUiInputFlags.Clearable}
    label={words.search}
    placeholder={words.search}
  />
  {@render status?.()}
  <ui-preset-grid
    data-visual-sequence-axis="vertical"
    use:animateVisualList
    in:visualListIntro
    out:visualListOutro
  >
    {#if create && activeFilter !== EUiPresetFilter.Favorites}{@render create()}{/if}
    {@render leading?.()}
    {#each visible as choice (choice.id)}
      <ui-preset-seat
        data-visual-sequence-item="self"
        data-visual-sequence-axis="vertical"
        data-selected={choice.id === selected ? 1 : 0}
        data-current={choice.id === current ? 1 : 0}
      >
        {#snippet seatActions()}{@render actions?.(choice)}{/snippet}
        <UISlotCard
          label={choice.label}
          selected={choice.id === selected}
          onpick={() => onpick(choice.id)}
          actions={actions === undefined ? undefined : seatActions}
        >
          {#if card}{@render card(choice)}{:else}<ui-preset-name>{choice.label}</ui-preset-name>{/if}
        </UISlotCard>
        {#if choice.id === current}<ui-preset-current aria-label={words.current}
            ><Icon
              name={EUiIconName.Check}
              size={18}
            /></ui-preset-current
          >{/if}
      </ui-preset-seat>
    {:else}
      <ui-preset-empty role="status">{words.empty}</ui-preset-empty>
    {/each}
  </ui-preset-grid>
  {@render footer?.(activeFilter)}
</ui-preset-picker>
