<script lang="ts">
  import { EUiInputDensity } from '../input/types.js'
  import UILabel from '../label/UILabel.svelte'

  import './toggle.css'

  interface Props {
    id?: string
    describedBy?: string
    checked?: number
    density?: number
    disabled?: number
    label?: string
    onchange?: (checked: number) => void
  }

  let { id = '', describedBy = '', checked = $bindable(0), density = EUiInputDensity.Comfortable, disabled = 0, label = '', onchange }: Props = $props()

  // A standalone switch owns its label; an external field supplies its id. When there is visible text it becomes the accessible name through a
  // real `<label for>` — so the name a screen reader reads and the words on screen
  // cannot drift apart, and the text is clickable. `aria-label` only stands in
  // when a caller renders the switch bare.
  const uid = $props.id()
  const inputId = $derived(id === '' ? uid : id)

  function toggle(): void {
    if (disabled === 1) return
    checked = checked === 1 ? 0 : 1
    onchange?.(checked)
  }
</script>

<ui-toggle
  data-on={checked}
  data-density={density}
  data-disabled={disabled}
>
  <button
    id={inputId}
    type="button"
    role="switch"
    aria-checked={checked === 1}
    aria-describedby={describedBy === '' ? undefined : describedBy}
    aria-label={label === '' && id === '' ? 'Toggle' : undefined}
    disabled={disabled === 1}
    onclick={toggle}
  >
    <ui-toggle-thumb></ui-toggle-thumb>
  </button>
  {#if label !== ''}
    <label for={inputId}><UILabel>{label}</UILabel></label>
  {/if}
</ui-toggle>
