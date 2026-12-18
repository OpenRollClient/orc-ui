<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiTreeState } from '../tree/types.js'

  import { EUiNewMarkFlags } from './types'
  import UINewMark from './UINewMark.svelte'
  import UIStateMark from './UIStateMark.svelte'
  import './deck-row.css'

  interface Props {
    name: string
    kind: string
    value?: string
    state?: number
    stateLabel?: string
    selected?: number
    isNew?: number
    newLabel?: string
    canRemove?: number
    removeLabel?: string
    onSelect?: () => void
    onRemove?: () => void
    art?: Snippet
  }

  let { name, kind, value = '', state = EUiTreeState.Held, stateLabel = '', selected = 0, isNew = 0, newLabel = '', canRemove = 0, removeLabel = '', onSelect, onRemove, art }: Props = $props()

  function remove(): void {
    onRemove?.()
  }

  function visibleWords(word: string): boolean {
    return word !== ''
  }

  function freshLabel(): string {
    if (isNew === 1) return newLabel
    return ''
  }

  const accessibleName = $derived([name, kind, value, stateLabel, freshLabel()].filter(visibleWords).join(', '))
</script>

<ui-deck-row
  data-state={state}
  data-selected={selected}
  data-new={isNew}
>
  <button
    type="button"
    aria-label={accessibleName}
    aria-pressed={selected === 1}
    onclick={onSelect}
  >
    <ui-deck-row-art aria-hidden="true"
      >{#if art}{@render art()}{:else}<Icon name={EUiIconName.Card} />{/if}</ui-deck-row-art
    >
    <ui-deck-row-body><small>{kind}</small><strong>{name}</strong></ui-deck-row-body>
    {#if value !== ''}<ui-deck-row-value>{value}</ui-deck-row-value>{/if}
    <UIStateMark {state} />
    {#if isNew === 1}<UINewMark
        label={newLabel}
        flags={EUiNewMarkFlags.Badge | EUiNewMarkFlags.Inline}
      />{/if}
  </button>
  {#if canRemove === 1}<ui-deck-row-remove
      ><UIButton
        intent={EUiButtonIntent.Quiet}
        label={removeLabel}
        onclick={remove}
        ><Icon
          name={EUiIconName.Subtract}
          size={14}
        /></UIButton
      ></ui-deck-row-remove
    >{/if}
</ui-deck-row>
