<script lang="ts">
  import { Flags } from '@openrollclient/flags'

  import { EUiInputDensity, EUiInputFlags } from '../input/types.js'
  import { textFocus } from '../host.js'

  import './textarea.css'

  interface Props {
    value?: string
    placeholder?: string
    density?: number
    flags?: number
    id?: string
    name?: string
    describedBy?: string
    rows?: number
    readonly?: boolean
    oninput?: (value: string) => void
  }

  let {
    value = $bindable(''),
    placeholder = '',
    density = EUiInputDensity.Comfortable,
    flags = EUiInputFlags.None,
    id = '',
    name = '',
    describedBy = '',
    rows = 4,
    readonly = false,
    oninput,
  }: Props = $props()

  const invalid = $derived(Flags.has(flags, EUiInputFlags.Invalid) ? 1 : 0)
  const disabled = $derived(Flags.has(flags, EUiInputFlags.Disabled) ? 1 : 0)
  // This id is not only the label target — the text-focus seam keys the input
  // trunk's focus entry on it. A module counter is safe only while `ssr = false`
  // holds app-wide; `$props.id()` is not conditional on that.
  const fallbackId = $props.id()
  const focusId = $derived(id === '' ? fallbackId : id)

  function emit(): void {
    oninput?.(value)
  }
</script>

<ui-textarea
  data-density={density}
  data-invalid={invalid}
  data-disabled={disabled}
>
  <textarea
    id={focusId}
    {name}
    {rows}
    {readonly}
    bind:value
    {placeholder}
    disabled={disabled === 1}
    aria-invalid={invalid === 1}
    aria-describedby={describedBy === '' ? undefined : describedBy}
    oninput={emit}
    use:textFocus={focusId}></textarea>
</ui-textarea>
