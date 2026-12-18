<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { joinDescriptions, tooltipDescription } from '../tooltip/description.js'
  import { EUiVisualRoot, EUiVisualRootFlags } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EUiButtonAppearance, EUiButtonClip, EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from './types'
  import './button.css'
  import './button-soft-bevel.css'

  interface IUIButtonOptions {
    id?: string
    appearance?: number
    intent?: number
    density?: number
    flags?: number
    clip?: number
    pressed?: number
    disabled?: boolean
    focusableWhenDisabled?: boolean
    loading?: boolean
    label?: string
    expanded?: boolean
    controls?: string
    describedBy?: string
    onclick?: (e: MouseEvent) => void
    overlay?: Snippet
    children?: Snippet
  }

  let {
    id,
    appearance = EUiButtonAppearance.Standard,
    intent = EUiButtonIntent.Commit,
    density = EUiButtonDensity.Comfortable,
    flags = EUiButtonFlags.None,
    clip = EUiButtonClip.None,
    pressed,
    disabled = false,
    focusableWhenDisabled = false,
    loading = false,
    label = '',
    expanded,
    controls,
    describedBy,
    onclick,
    overlay,
    children,
  }: IUIButtonOptions = $props()

  const tooltip = tooltipDescription()

  const icon = $derived(Flags.has(flags, EUiButtonFlags.Icon) ? 1 : 0)
  const submit = $derived(Flags.has(flags, EUiButtonFlags.Submit) ? 1 : 0)
  const highlight = $derived(Flags.has(flags, EUiButtonFlags.Highlighted) ? 1 : 0)
  const inviteFlags = $derived(highlight === 1 && !disabled && !loading ? EUiVisualRootFlags.None : EUiVisualRootFlags.Hidden)

  function handleClick(event: MouseEvent): void {
    if (disabled || loading) {
      event.preventDefault()
      return
    }
    onclick?.(event)
  }
</script>

<ui-button
  data-appearance={appearance}
  data-intent={`${intent}`}
  data-density={`${density}`}
  data-icon={`${icon}`}
  data-highlight={highlight === 1 ? '1' : '0'}
  data-clip={`${clip}`}
  data-disabled={disabled || loading ? '1' : '0'}
  data-loading={loading ? '1' : '0'}
>
  <button
    {id}
    type={submit === 1 ? 'submit' : 'button'}
    onclick={handleClick}
    disabled={loading || (disabled && !focusableWhenDisabled)}
    aria-disabled={disabled && focusableWhenDisabled ? true : undefined}
    aria-label={label === '' ? undefined : label}
    aria-pressed={pressed === undefined ? undefined : pressed === 1}
    aria-expanded={expanded}
    aria-controls={controls}
    aria-describedby={joinDescriptions(describedBy, tooltip?.describedBy)}
    aria-busy={loading ? true : undefined}
  >
    <UIVisualRoot kind={EUiVisualRoot.Face}>
      <ui-visual-face>
        <i></i><i></i><i></i>
        <i></i><i></i><i></i>
        <i></i><i></i><i></i>
      </ui-visual-face>
    </UIVisualRoot>
    <UIVisualRoot kind={EUiVisualRoot.Content}>
      {#if children}
        {@render children()}
      {/if}
    </UIVisualRoot>
    {#if overlay}
      <UIVisualRoot kind={EUiVisualRoot.Overlay}>
        {@render overlay()}
      </UIVisualRoot>
    {/if}
    <UIVisualRoot
      kind={EUiVisualRoot.Invite}
      flags={inviteFlags}
    >
      <ui-button-invite>
        <ui-button-hand></ui-button-hand>
      </ui-button-invite>
    </UIVisualRoot>
  </button>
</ui-button>
