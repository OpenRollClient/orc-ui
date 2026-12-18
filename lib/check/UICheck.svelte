<script lang="ts">
  import UILabel from '../label/UILabel.svelte'

  import './check.css'

  interface Props {
    checked?: number
    disabled?: number
    label?: string
    id?: string
    describedBy?: string
    onchange?: (checked: number) => void
  }

  let { checked = $bindable(0), disabled = 0, label = '', id = '', describedBy, onchange }: Props = $props()

  // The label needs something to point at, and a caller that never passes an `id`
  // would otherwise leave the box with no accessible name at all. `$props.id()` is
  // unique per instance and stable across SSR and hydration.
  const fallbackId = $props.id()
  const inputId = $derived(id !== '' ? id : fallbackId)

  function flip(): void {
    if (disabled === 1) return
    checked = checked === 1 ? 0 : 1
    onchange?.(checked)
  }
</script>

<ui-check data-disabled={disabled}>
  <input
    id={inputId}
    type="checkbox"
    checked={checked === 1}
    disabled={disabled === 1}
    aria-describedby={describedBy}
    onchange={flip}
  />
  <ui-check-box></ui-check-box>
  {#if label !== ''}
    <label for={inputId}><UILabel>{label}</UILabel></label>
  {/if}
</ui-check>
