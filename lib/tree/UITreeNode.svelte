<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiTreeNode, IUiTreeNodeControl, IUiTreePlace, IUiTreeWords } from './types'

  import { Flags } from '@openrollclient/flags'

  import UIBadge from '../badge/UIBadge.svelte'
  import UILockBadge from '../badge/UILockBadge.svelte'
  import { EUiNewMarkFlags } from '../deck/types.js'
  import UINewMark from '../deck/UINewMark.svelte'
  import UIStateMark from '../deck/UIStateMark.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EUiTreeDialogFlags, EUiTreeState } from './types'

  interface Props {
    node: IUiTreeNode
    art?: Snippet<[IUiTreeNode]> | undefined
    control?: IUiTreeNodeControl | undefined
    place: IUiTreePlace
    selected: number
    branchTone: number
    words: IUiTreeWords
    onPick: (slug: string, anchor: HTMLButtonElement) => void
  }

  let { node, art, control, place, selected, branchTone, words, onPick }: Props = $props()

  const stateWord = $derived([words.held, words.granted, words.available, words.locked, '', '', ''][node.state] ?? '')
  const name = $derived([node.label, stateWord, node.isNew === 1 ? words.fresh : '', node.badge, node.readOnly ? node.lockLabel : ''].filter(part => part !== '').join(', '))

  function pick(event: MouseEvent): void {
    if (event.currentTarget instanceof HTMLButtonElement) onPick(node.slug, event.currentTarget)
  }
</script>

<ui-tree-node
  data-slug={node.slug}
  data-state={node.state}
  data-read-only={node.readOnly ? 1 : undefined}
  data-show-caption={node.showCaption ? 1 : undefined}
  data-side={place.side}
  data-depth={place.depth === 1 ? 1 : 2}
  data-branch={branchTone}
  data-new={node.isNew}
  data-selected={selected}
  data-caption={place.y < 50 ? 'up' : 'down'}
  style="--tree-x: {place.x}; --tree-y: {place.y}"
>
  {#if control?.slug === node.slug}
    {@render control.render()}
  {:else}
    <button
      type="button"
      disabled={node.passive === true || (node.lockLabel !== '' && !node.readOnly)}
      title={node.readOnly ? name : undefined}
      aria-pressed={selected === 1}
      aria-label={name}
      aria-haspopup={node.dialog.id === '' ? undefined : 'dialog'}
      aria-expanded={node.dialog.id === '' ? undefined : Flags.has(node.dialog.flags, EUiTreeDialogFlags.Expanded)}
      aria-controls={Flags.has(node.dialog.flags, EUiTreeDialogFlags.Expanded) ? node.dialog.id : undefined}
      onclick={pick}
    >
      <UIVisualRoot kind={EUiVisualRoot.Face} />
      <UIVisualRoot kind={EUiVisualRoot.Content}>
        {#if node.state === EUiTreeState.Open || (node.lockLabel !== '' && !node.readOnly)}
          <ui-tree-plus aria-hidden="true"></ui-tree-plus>
        {:else if node.state === EUiTreeState.Group || node.readOnly}
          <ui-tree-total aria-hidden="true">{node.shortLabel || node.badge}</ui-tree-total>
        {:else if node.icon >= 0}
          <Icon name={node.icon} />
        {:else if art}
          {@render art(node)}
        {/if}
      </UIVisualRoot>
      <UIVisualRoot kind={EUiVisualRoot.Overlay}>
        {#if node.state !== EUiTreeState.Plain && node.state !== EUiTreeState.Held && node.state !== EUiTreeState.Open && node.state !== EUiTreeState.Group}
          <UIStateMark state={node.state} />
        {/if}
        {#if node.isNew === 1}
          <UINewMark
            label={words.fresh}
            flags={EUiNewMarkFlags.Ring}
          />
        {/if}
      </UIVisualRoot>
      {#if node.badge !== '' && !node.readOnly && node.state !== EUiTreeState.Group}
        {#if node.badgeTone >= 0}
          <span
            class="tree-node-badge"
            aria-hidden="true"><UIBadge tone={node.badgeTone}>{node.badge}</UIBadge></span
          >
        {:else}
          <ui-tree-count>{node.badge}</ui-tree-count>
        {/if}
      {/if}
      <ui-tree-caption>
        {#if node.group !== ''}
          <small>{node.group}</small>
        {/if}
        <span>{node.label}</span>
        {#if node.lockLabel !== ''}<UILockBadge label={node.lockLabel} />{/if}
      </ui-tree-caption>
    </button>
  {/if}
</ui-tree-node>
