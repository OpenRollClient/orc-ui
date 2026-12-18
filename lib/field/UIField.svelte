<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiFieldSlot } from './types'

  import { EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import UITooltip from '../tooltip/UITooltip.svelte'

  import { EUiFieldLayout } from './types'
  import './field.css'

  interface Props {
    labelIcon?: Snippet
    label?: string
    help?: string
    hint?: string
    error?: string
    inputId?: string
    layout?: number
    children: Snippet<[IUiFieldSlot]>
  }

  let { labelIcon, label = '', help = '', hint = '', error = '', inputId = '', layout = EUiFieldLayout.Stack, children }: Props = $props()

  // `$props.id()` rather than a module counter: the counter is safe only while
  // `ssr = false` holds app-wide, and would hand the label a `for` that no longer
  // matches its input the day anyone turns rendering on.
  const uid = $props.id()
  const id = $derived(inputId === '' ? uid : inputId)
  const hintId = $derived(`${id}-hint`)
  const errorId = $derived(`${id}-error`)
  const describedBy = $derived([hint === '' ? '' : hintId, error === '' ? '' : errorId].filter(part => part !== '').join(' '))
  const invalid = $derived(error === '' ? 0 : 1)
  const slot = $derived({ id, describedBy, invalid })
</script>

<ui-field
  data-invalid={invalid}
  data-layout={layout}
>
  {#if label !== ''}
    <ui-field-label data-help={help === '' ? 0 : 1}>
      <label for={id}>{@render labelIcon?.()}{label}</label>
      {#if help !== ''}
        <UITooltip
          text={help}
          wrap={1}
        >
          <UIButton
            label={`About ${label}`}
            density={EUiButtonDensity.Compact}
            flags={EUiButtonFlags.Icon}
            intent={EUiButtonIntent.Quiet}>?</UIButton
          >
        </UITooltip>
      {/if}
    </ui-field-label>
  {/if}
  <ui-field-control>
    {@render children(slot)}
  </ui-field-control>
  {#if hint !== ''}
    <ui-field-hint id={hintId}>{hint}</ui-field-hint>
  {/if}
  {#if error !== ''}
    <ui-field-error id={errorId}>{error}</ui-field-error>
  {/if}
</ui-field>
