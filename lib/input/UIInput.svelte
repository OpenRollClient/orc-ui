<script
  lang="ts"
  module
>
  let nextInputId = 0
</script>

<script lang="ts">
  import type { FullAutoFill } from 'svelte/elements'

  import { Flags } from '@openrollclient/flags'

  import UIIconButton from '../button/UIIconButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { joinDescriptions, tooltipDescription } from '../tooltip/description.js'
  import { textFocus } from '../host.js'
  import { workspaceInputFocus } from '../host.js'

  import './input.css'
  import { uiInputLabels } from './labels.js'
  import { EUiInputDensity, EUiInputFlags, EUiInputKind } from './types.js'
  import { UI_INPUT_WORDS } from './words.js'

  interface IUIInputOptions {
    value?: string
    placeholder?: string
    kind?: number
    density?: number
    flags?: number
    id?: string
    name?: string
    describedBy?: string
    /** Accessible name for an input no UIField labels — a bare search or email well. */
    label?: string
    windowId?: string
    autocomplete?: FullAutoFill
    min?: string
    max?: string
    step?: number
    oninput?: (value: string) => void
    onchange?: (value: string) => void
  }

  let {
    value = $bindable(''),
    placeholder = '',
    kind = EUiInputKind.Text,
    density = EUiInputDensity.Comfortable,
    flags = EUiInputFlags.None,
    id = '',
    name = '',
    describedBy = '',
    label = '',
    windowId = '',
    autocomplete = '',
    min = '',
    max = '',
    step,
    oninput,
    onchange,
  }: IUIInputOptions = $props()

  const invalid = $derived(Flags.has(flags, EUiInputFlags.Invalid) ? 1 : 0)
  const tooltip = tooltipDescription()
  const labels = uiInputLabels()
  const clearLabel = $derived(labels?.clear ?? UI_INPUT_WORDS.clear.en)
  const searchLabel = $derived(labels?.search ?? UI_INPUT_WORDS.search.en)
  const disabled = $derived(Flags.has(flags, EUiInputFlags.Disabled) ? 1 : 0)
  const clearable = $derived(Flags.has(flags, EUiInputFlags.Clearable) ? 1 : 0)
  const search = $derived(kind === EUiInputKind.Search ? 1 : 0)
  const code = $derived(kind === EUiInputKind.Code ? 1 : 0)
  const autofocus = $derived(Flags.has(flags, EUiInputFlags.Autofocus) ? 1 : 0)
  const required = $derived(Flags.has(flags, EUiInputFlags.Required) ? 1 : 0)
  let control = $state<HTMLInputElement>()
  const nativeType = $derived(inputType(kind))
  nextInputId += 1
  const fallbackId = `ui-input-${nextInputId}`
  const focusId = $derived(id === '' ? fallbackId : id)
  const windowFocus = $derived.by(() => {
    const target = { windowId, fieldId: focusId }
    return windowId === '' ? undefined : (node: HTMLInputElement): (() => void) | undefined => workspaceInputFocus(node, target)?.destroy
  })

  $effect(() => {
    if (autofocus === 1) control?.focus()
  })

  function inputType(inputKind: number): string {
    switch (inputKind) {
      case EUiInputKind.Password:
        return 'password'
      case EUiInputKind.Email:
        return 'email'
      case EUiInputKind.Search:
        return 'search'
      case EUiInputKind.Date:
        return 'date'
      case EUiInputKind.Time:
        return 'time'
      case EUiInputKind.Color:
        return 'color'
      default:
        return 'text'
    }
  }

  function emit(): void {
    oninput?.(value)
  }

  function clear(): void {
    if (disabled === 1) return
    value = ''
    emit()
  }
</script>

<ui-input
  data-kind={kind}
  data-density={density}
  data-invalid={invalid}
  data-disabled={disabled}
  data-clearable={clearable}
>
  {#if search === 1}
    <Icon
      name={EUiIconName.Search}
      label={searchLabel}
    />
  {/if}
  <input
    {@attach windowFocus}
    bind:this={control}
    type={nativeType}
    inputmode={kind === EUiInputKind.Number ? 'decimal' : undefined}
    id={focusId}
    {name}
    bind:value
    {placeholder}
    min={min === '' ? undefined : min}
    max={max === '' ? undefined : max}
    {step}
    autocomplete={autocomplete === '' ? undefined : autocomplete}
    spellcheck={code === 1 ? false : undefined}
    disabled={disabled === 1}
    required={required === 1}
    aria-label={label === '' ? undefined : label}
    aria-invalid={invalid === 1}
    aria-describedby={joinDescriptions(describedBy, tooltip?.describedBy)}
    oninput={emit}
    onchange={() => onchange?.(value)}
    use:textFocus={focusId}
  />
  {#if clearable === 1 && value !== '' && disabled === 0}
    <UIIconButton
      name={EUiIconName.Close}
      label={clearLabel}
      onclick={clear}
    />
  {/if}
</ui-input>
