<script lang="ts">
  import type { IUiSelectOption } from './types'

  import { tick } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiButtonDensity, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'
  import UIIconButton from '../button/UIIconButton.svelte'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import UILabel from '../label/UILabel.svelte'
  import { pushDismissLayer } from '../parts/dismiss.js'
  import { topLayer } from '../parts/top-layer.js'
  import { joinDescriptions, tooltipDescription } from '../tooltip/description.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { dropdownLayer } from './dropdown-layer'
  import './input.css'
  import './dropdown-layer.css'
  import { EUiInputDensity, EUiInputFlags, EUiInputKind } from './types'
  import UIInput from './UIInput.svelte'

  interface IUIDropdownOptions {
    options: readonly IUiSelectOption[]
    value?: string
    placeholder?: string
    /** Text before the selected value, confined to the control face. */
    labelPrefix?: string
    label?: string
    /** Art shown inside the control, ahead of the label, so the outline wraps it. */
    icon?: string
    iconName?: number
    iconAppearance?: number
    density?: number
    flags?: number
    id?: string
    describedBy?: string
    /** Invoke a browser API that needs the selection's user gesture. */
    onpick?: (value: string) => void
    onchange?: (value: string) => void
  }

  let {
    options,
    value = $bindable(''),
    placeholder = '',
    labelPrefix = '',
    label = '',
    icon = '',
    iconName = -1,
    iconAppearance = EUiIconAppearance.Painted,
    density = EUiInputDensity.Comfortable,
    flags = EUiInputFlags.None,
    id = '',
    describedBy = '',
    onpick,
    onchange,
  }: IUIDropdownOptions = $props()

  let open = $state(0)
  let visited = $state(false)
  $effect(() => {
    if (open === 1) visited = true
  })
  let query = $state('')
  let menuElement = $state<HTMLElement>()
  let opener: HTMLElement | undefined
  const tooltip = tooltipDescription()

  const disabled = $derived(Flags.has(flags, EUiInputFlags.Disabled) ? 1 : 0)
  const searchable = $derived(Flags.has(flags, EUiInputFlags.Searchable) ? 1 : 0)
  const up = $derived(Flags.has(flags, EUiInputFlags.MenuUp) ? 1 : 0)
  const selected = $derived(options.find(option => option.value === value))
  const empty = $derived(value === '' ? 1 : 0)
  const shown = $derived(query === '' ? options : options.filter(option => option.label.toLowerCase().includes(query.toLowerCase())))

  function toggle(event: MouseEvent): void {
    if (disabled === 1) return
    if (open === 1) {
      close()
      return
    }
    opener = event.currentTarget instanceof HTMLElement ? event.currentTarget : undefined
    open = 1
  }

  function close(): void {
    const returnFocus = menuElement?.contains(menuElement.ownerDocument.activeElement) === true
    open = 0
    query = ''
    if (returnFocus && opener?.isConnected) opener.focus({ preventScroll: true })
    opener = undefined
  }

  // Escape while open, through the shared stack rather than a listener of our
  // own — an open menu is the top layer, so it takes the key before whatever
  // window is hosting it, without either side knowing the other exists.
  $effect(() => {
    if (open === 0) return
    return pushDismissLayer(close)
  })

  async function pick(option: IUiSelectOption): Promise<void> {
    close()
    // Locale/renderer observers must see no native popover during their commit.
    if (menuElement?.matches(':popover-open') === true) menuElement.hidePopover()
    onpick?.(option.value)
    await tick()
    value = option.value
    onchange?.(option.value)
  }
</script>

<ui-input
  data-kind={EUiInputKind.Select}
  data-density={density}
  data-disabled={disabled}
  data-open={open}
  data-empty={empty}
  data-up={up}
>
  {#if icon !== '' || iconName !== -1}
    <Icon
      src={icon}
      name={iconName}
      appearance={iconAppearance}
    />
  {/if}
  <button
    type="button"
    class="face"
    {id}
    aria-label={label === '' ? undefined : `${label}: ${selected?.label ?? placeholder}`}
    aria-describedby={joinDescriptions(describedBy, tooltip?.describedBy)}
    aria-expanded={open === 1}
    disabled={disabled === 1}
    onclick={toggle}
  >
    {labelPrefix}{selected?.label ?? placeholder}
  </button>
  <UIIconButton
    name={EUiIconName.Chevron}
    {iconAppearance}
    label="Open"
    disabled={disabled === 1}
    onclick={toggle}
  />
  {#if open === 1}
    <button
      type="button"
      class="scrim"
      use:topLayer
      data-orc-input="window"
      aria-label="Close"
      onclick={close}
    ></button>
  {/if}
  {#if open === 1 || visited}
    <ui-input-menu
      bind:this={menuElement}
      data-orc-input="window"
      use:dropdownLayer={{ up, open }}
    >
      <UIVisualRoot kind={EUiVisualRoot.Face} />
      <UIVisualRoot kind={EUiVisualRoot.Overlay} />
      <ui-input-menu-content>
        {#if searchable === 1}
          <UIInput
            bind:value={query}
            kind={EUiInputKind.Search}
            flags={EUiInputFlags.Clearable}
            density={EUiInputDensity.Compact}
            placeholder="Filter"
          />
        {/if}
        {#each shown as option (option.value)}
          <UIButton
            intent={EUiButtonIntent.Ghost}
            density={EUiButtonDensity.Compact}
            label={option.label}
            onclick={() => void pick(option)}
          >
            <UILabel>{option.label}</UILabel>
            {#if option.value === value}
              <Icon
                name={EUiIconName.Check}
                appearance={iconAppearance}
                label="Selected"
              />
            {/if}
          </UIButton>
        {:else}
          <UILabel>No matches</UILabel>
        {/each}
      </ui-input-menu-content>
    </ui-input-menu>
  {/if}
</ui-input>
