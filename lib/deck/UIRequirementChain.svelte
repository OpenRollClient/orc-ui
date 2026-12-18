<script lang="ts">
  import type { IUiRequirementStep } from './types'

  import { Flags } from '@openrollclient/flags'

  import { EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import { EUiTreeState } from '../tree/types.js'

  import { EUiRequirementActionFlags } from './types'
  import UIStateMark from './UIStateMark.svelte'
  import './requirement-chain.css'

  interface Props {
    label: string
    requirements: readonly IUiRequirementStep[]
    actionLabel?: string
    cancelLabel?: string
    actionFlags?: number
    onConfirm?: () => void
    onCancel?: () => void
  }

  let { label, requirements, actionLabel = '', cancelLabel = '', actionFlags = EUiRequirementActionFlags.None, onConfirm, onCancel }: Props = $props()

  function confirmIntent(): number {
    if (Flags.has(actionFlags, EUiRequirementActionFlags.Destructive)) return EUiButtonIntent.Destroy
    return EUiButtonIntent.Commit
  }

  function stepIndent(depth: number): number {
    if (!Number.isFinite(depth)) return 0
    return Math.max(0, Math.min(depth, 4))
  }

  function confirm(): void {
    onConfirm?.()
  }

  function cancel(): void {
    onCancel?.()
  }
</script>

{#if requirements.length > 0}
  <ui-requirement-chain
    role="group"
    aria-label={label}
  >
    <strong>{label}</strong>
    <ol>
      {#each requirements as requirement (requirement.id)}
        <li
          data-state={requirement.state}
          style:--requirement-depth={stepIndent(requirement.depth)}
        >
          <UIStateMark state={requirement.state} />
          <ui-requirement-name>{requirement.label}</ui-requirement-name>
          <small data-blocked={requirement.state === EUiTreeState.Locked ? 1 : 0}>{requirement.stateLabel}</small>
        </li>
      {/each}
    </ol>
    {#if Flags.has(actionFlags, EUiRequirementActionFlags.Confirm) || Flags.has(actionFlags, EUiRequirementActionFlags.Cancel)}
      <ui-requirement-actions>
        {#if Flags.has(actionFlags, EUiRequirementActionFlags.Cancel)}<UIButton
            intent={EUiButtonIntent.Quiet}
            onclick={cancel}>{cancelLabel}</UIButton
          >{/if}
        {#if Flags.has(actionFlags, EUiRequirementActionFlags.Confirm)}<UIButton
            intent={confirmIntent()}
            onclick={confirm}>{actionLabel}</UIButton
          >{/if}
      </ui-requirement-actions>
    {/if}
  </ui-requirement-chain>
{/if}
