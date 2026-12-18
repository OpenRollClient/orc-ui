<script lang="ts">
  import { Flags } from '@openrollclient/flags'

  import { joinDescriptions, tooltipDescription } from '../tooltip/description.js'
  import { textFocus } from '../host.js'

  import { EUiInputDensity, EUiInputFlags, EUiInputKind } from './types'
  import './input.css'

  interface IUINumberOptions {
    value: number
    min?: number
    max?: number
    step?: number
    density?: number
    flags?: number
    id?: string
    name?: string
    describedBy?: string
    placeholder?: string
    onchange?: (value: number) => void
  }

  let {
    value = $bindable(0),
    min = Number.NEGATIVE_INFINITY,
    max = Number.POSITIVE_INFINITY,
    step = 1,
    density = EUiInputDensity.Comfortable,
    flags = EUiInputFlags.None,
    id = '',
    name = '',
    describedBy = '',
    placeholder = '',
    onchange,
  }: IUINumberOptions = $props()

  const invalid = $derived(Flags.has(flags, EUiInputFlags.Invalid) ? 1 : 0)
  const tooltip = tooltipDescription()
  const disabled = $derived(Flags.has(flags, EUiInputFlags.Disabled) ? 1 : 0)
  const uid = $props.id()
  const focusId = $derived(id === '' ? uid : id)

  // A half-typed field ("", "-", "1e") must never reach the host — that is what
  // used to wedge a live camera mid-keystroke. The draft holds the keystrokes;
  // only a finite parse commits, and the bounds land on blur so typing "5" on the
  // way to "50" is not clamped out from under the caller.
  let draft = $state(String(value))
  let editing = 0

  $effect(() => {
    const next = value
    if (editing === 0) draft = String(next)
  })

  function clamp(input: number): number {
    return Math.min(Math.max(input, min), max)
  }

  function commit(next: number): void {
    if (next === value) return
    value = next
    onchange?.(next)
  }

  function oninput(event: Event): void {
    const source = event.currentTarget
    if (!(source instanceof HTMLInputElement)) return
    draft = source.value
    const parsed = Number(draft)
    if (draft.trim() === '' || !Number.isFinite(parsed)) return
    commit(parsed)
  }

  function onFocus(): void {
    editing = 1
  }

  function onBlur(): void {
    editing = 0
    const parsed = Number(draft)
    const next = draft.trim() !== '' && Number.isFinite(parsed) ? clamp(parsed) : value
    draft = String(next)
    commit(next)
  }
</script>

<ui-input
  data-kind={EUiInputKind.Number}
  data-density={density}
  data-invalid={invalid}
  data-disabled={disabled}
>
  <input
    type="number"
    id={focusId}
    {name}
    {step}
    {placeholder}
    min={Number.isFinite(min) ? min : undefined}
    max={Number.isFinite(max) ? max : undefined}
    value={draft}
    disabled={disabled === 1}
    aria-invalid={invalid === 1}
    aria-describedby={joinDescriptions(describedBy, tooltip?.describedBy)}
    {oninput}
    onfocus={onFocus}
    onblur={onBlur}
    use:textFocus={focusId}
  />
</ui-input>
