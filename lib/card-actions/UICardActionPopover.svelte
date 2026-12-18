<script lang="ts">
  import type { IUiCardAction } from './types'

  import { EUiButtonIntent } from '../button/types.js'
  import { EUiIconName } from '../icon/types.js'

  import { EUiCardActionsShape } from './types'
  import UICardActions from './UICardActions.svelte'

  let { id, label, actions, cancel, onaction }: { id: string; label: string; actions: readonly IUiCardAction[]; cancel: string; onaction: (id: string) => void } = $props()
  let popover: HTMLDivElement
  let visited = $state(false)
  const choices = $derived(actions.length === 1 ? [...actions, { id: 'cancel', label: cancel, icon: { name: EUiIconName.Close }, intent: EUiButtonIntent.Quiet, showLabel: true }] : actions)

  function choose(action: string): void {
    if (actions.find(choice => choice.id === action)?.dragSource !== undefined) return
    popover.hidePopover()
    if (action !== 'cancel') onaction(action)
  }
</script>

<div
  bind:this={popover}
  {id}
  class="card-action-popover"
  data-orc-input="window"
  popover="auto"
  style:position-anchor={'--card-actions-' + id}
  onbeforetoggle={event => {
    if (event.newState === 'open') visited = true
  }}
>
  {#if visited}
    <UICardActions
      {label}
      actions={choices}
      shape={EUiCardActionsShape.Octagon}
      size="100%"
      onaction={choose}
    />
  {/if}
</div>

<style>
  .card-action-popover {
    --wheel-width: min(13rem, 76vw, 76vh);
    --wheel-edge: calc(var(--wheel-width) / 2 + 0.75rem);
    position: fixed;
    inset: 0;
    margin: auto;
    inline-size: var(--wheel-width);
    block-size: fit-content;
    overflow: visible;
    border: 0;
    padding: 0;
    background: none;
    color: inherit;
    pointer-events: none;
    transition:
      display 180ms allow-discrete,
      overlay 180ms allow-discrete;
  }

  .card-action-popover:not(:popover-open) {
    --card-action-presence-opacity: 0;
    --card-action-presence-visibility: hidden;
    --card-action-presence-scale: 0.93;
  }

  @supports (top: anchor(center)) {
    .card-action-popover {
      inset: auto;
      top: clamp(var(--wheel-edge), anchor(center, 50%), calc(100% - var(--wheel-edge)));
      left: clamp(var(--wheel-edge), anchor(center, 50%), calc(100% - var(--wheel-edge)));
      margin: 0;
      translate: -50% -50%;
    }
  }
</style>
