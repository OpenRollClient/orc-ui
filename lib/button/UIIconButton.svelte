<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IGameIconSprite } from '../icon/atlas.js'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance } from '../icon/types.js'

  import { EUiButtonAppearance, EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from './types'
  import UIButton from './UIButton.svelte'

  interface IUIIconButtonOptions {
    name?: number
    sprite?: IGameIconSprite
    iconAppearance?: number
    appearance?: number
    intent?: number
    density?: number
    flags?: number
    clip?: number
    pressed?: number
    expanded?: boolean
    controls?: string
    disabled?: boolean
    focusableWhenDisabled?: boolean
    label?: string
    describedBy?: string
    onclick?: (e: MouseEvent) => void
    overlay?: Snippet
  }

  let {
    name = -1,
    sprite,
    iconAppearance = EUiIconAppearance.Painted,
    appearance = EUiButtonAppearance.Standard,
    intent = EUiButtonIntent.Ghost,
    density = EUiButtonDensity.Compact,
    flags = EUiButtonFlags.None,
    clip = 0,
    pressed,
    expanded,
    controls,
    disabled = false,
    focusableWhenDisabled = false,
    label = '',
    describedBy = '',
    onclick,
    overlay,
  }: IUIIconButtonOptions = $props()
</script>

<!-- Both OMITTED when absent: UIButton declares `onclick?` and `overlay?`, so a
     missing key is a state it already implements — and it renders `{#if overlay}`,
     which a no-op default would turn permanently true. -->
<UIButton
  {appearance}
  {intent}
  {density}
  {clip}
  flags={EUiButtonFlags.Icon | flags}
  {disabled}
  {focusableWhenDisabled}
  {...pressed === undefined ? {} : { pressed }}
  {...expanded === undefined ? {} : { expanded }}
  {...controls === undefined ? {} : { controls }}
  {label}
  {describedBy}
  {...onclick === undefined ? {} : { onclick }}
  {...overlay === undefined ? {} : { overlay }}
>
  <Icon
    {name}
    {...sprite ? { sprite } : {}}
    {label}
    appearance={iconAppearance}
  />
</UIButton>
