<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiButtonDensity, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import Icon from '../icon/Icon.svelte'

  import { EUiListRowFlags } from './types'
  import './list.css'

  interface Props {
    title: string
    /** The line under the title. Empty hides it. */
    meta?: string
    /** A small pill after the title — a mark the row wears. */
    tag?: string
    /** A trailing figure — a level, a count. */
    figure?: string
    icon?: number
    /** The idle face of a pickable row; armed always wears Commit. */
    intent?: number
    armed?: number
    disabled?: number
    /** `EUiListRowFlags`. */
    flags?: number
    /** The whole row becomes the control. */
    onPick?: () => void
    /** Trailing controls, outside the pick. */
    actions?: Snippet
    /** Extra body under the meta line — chips, a note. */
    children?: Snippet
  }

  let { title, meta = '', tag = '', figure = '', icon = -1, intent = EUiButtonIntent.Quiet, armed = 0, disabled = 0, flags = EUiListRowFlags.None, onPick, actions, children }: Props = $props()

  const framed = $derived(Flags.has(flags, EUiListRowFlags.Framed) ? 1 : 0)
</script>

{#snippet item()}
  <ui-list-row-item>
    {#if icon >= 0}<Icon name={icon} />{/if}
    <ui-list-row-body>
      <strong>{title}</strong>
      {#if meta !== ''}<span>{meta}</span>{/if}
      {#if children}<ui-list-row-extra>{@render children()}</ui-list-row-extra>{/if}
    </ui-list-row-body>
    {#if tag !== ''}<em>{tag}</em>{/if}
    {#if figure !== ''}<span>{figure}</span>{/if}
  </ui-list-row-item>
{/snippet}

<ui-list-row
  role="listitem"
  data-armed={armed}
  data-framed={framed}
>
  {#if onPick}
    <UIButton
      density={EUiButtonDensity.Compact}
      intent={armed === 1 ? EUiButtonIntent.Commit : intent}
      disabled={disabled === 1}
      label={title}
      onclick={onPick}
    >
      {@render item()}
    </UIButton>
  {:else}
    {@render item()}
  {/if}
  {#if actions}
    <ui-list-row-actions>{@render actions()}</ui-list-row-actions>
  {/if}
</ui-list-row>
