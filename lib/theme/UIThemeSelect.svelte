<script lang="ts">
  import { EUiInputDensity } from '../input/types.js'
  import UIDropdown from '../input/UIDropdown.svelte'
  let {options:choices,theme,onchange}:{options:{value:number;label:string}[];theme:number;onchange:(value:number)=>void}=$props()

  import './theme-select.css'

  const options = $derived(choices.map(option => ({ value: String(option.value), label: option.label })))

  function select(raw: string): void {
    const option = choices.find(option => String(option.value) === raw)
    if (option) onchange(option.value)
  }
</script>

<ui-theme-select>
  <UIDropdown
    {options}
    value={String(theme)}
    labelPrefix="Theme: "
    density={EUiInputDensity.Compact}
    onchange={select}
  />
</ui-theme-select>
