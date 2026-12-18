<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiTreeState } from '../tree/types.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'
  import { secondaryAction } from '../host.js'

  import './deck-tile.css'
  import UINewMark from './UINewMark.svelte'
  import UIStateMark from './UIStateMark.svelte'

  interface Props {
    name: string
    /** The kind of card in words, such as "Feat". */
    kind: string
    /** `EUiTreeState`. */
    state?: number
    /** A cost such as "2 pts". Empty hides it. */
    cost?: string
    /** `EUiIconName` shown when no `art` is given; negative draws none. */
    icon?: number
    /** The first unmet requirement, already in the viewer's language. Shown on a locked tile only. */
    reason?: string
    /** 1 = the card is absent from the baseline deck. */
    isNew?: number
    /** 1 = this is the selected card. */
    selected?: number
    /** 1 shows the quick add button. */
    canAdd?: number
    /** The state in words; it joins the accessible name next to the name, kind, cost and reason. */
    stateLabel?: string
    newLabel?: string
    addLabel?: string
    actionGlyph?: string
    onSelect?: () => void
    onAdd?: () => void
    onSecondary?: () => void
    art?: Snippet
  }

  let {
    name,
    kind,
    state = EUiTreeState.Available,
    cost = '',
    icon = -1,
    reason = '',
    isNew = 0,
    selected = 0,
    canAdd = 0,
    stateLabel = '',
    newLabel = '',
    addLabel = '',
    actionGlyph = '+',
    onSelect,
    onAdd,
    onSecondary,
    art,
  }: Props = $props()

  const waiting = $derived(state === EUiTreeState.Locked && reason !== '' ? reason : '')
  const accessibleName = $derived([name, kind, stateLabel, cost, isNew === 1 ? newLabel : '', waiting].filter(part => part !== '').join(', '))
</script>

<ui-deck-tile
  data-state={state}
  data-new={isNew}
  data-selected={selected}
  data-addable={canAdd}
>
  <button
    use:secondaryAction={() => onSecondary?.()}
    type="button"
    aria-pressed={selected === 1}
    aria-label={accessibleName}
    onclick={onSelect}
  >
    <UIVisualRoot kind={EUiVisualRoot.Face} />
    <UIVisualRoot kind={EUiVisualRoot.Content}>
      <ui-deck-tile-art>
        {#if art}
          {@render art()}
        {:else if icon >= 0}
          <Icon name={icon} />
        {:else}
          <Icon name={EUiIconName.Card} />
        {/if}
      </ui-deck-tile-art>
      <ui-deck-tile-body>
        <small>{kind}</small>
        <strong>{name}</strong>
        {#if waiting !== ''}
          <ui-deck-tile-reason>{waiting}</ui-deck-tile-reason>
        {/if}
      </ui-deck-tile-body>
    </UIVisualRoot>
    <UIVisualRoot kind={EUiVisualRoot.Overlay}>
      {#if state !== EUiTreeState.Available || canAdd !== 1}<UIStateMark {state} />{/if}
      {#if cost !== ''}
        <ui-deck-tile-cost>{cost}</ui-deck-tile-cost>
      {/if}
      {#if isNew === 1}
        <UINewMark label={newLabel} />
      {/if}
    </UIVisualRoot>
  </button>
  {#if canAdd === 1}
    <ui-deck-tile-add>
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}
        flags={EUiButtonFlags.Icon}
        label={addLabel}
        {...onAdd === undefined ? {} : { onclick: onAdd }}
      >
        <span aria-hidden="true">{actionGlyph}</span>
      </UIButton>
    </ui-deck-tile-add>
  {/if}
</ui-deck-tile>
