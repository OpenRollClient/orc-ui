<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '../button/types.js'
  import UIButton from '../button/UIButton.svelte'

  import { EUiInputDevice, EUiInputIconFlags } from './types'
  import UIInputIcon from './UIInputIcon.svelte'

  interface IUiInputButtonOptions {
    device: EUiInputDevice
    input: string
    label: string
    size?: number
    iconFlags?: number
    intent?: number
    pressed?: number
    disabled?: boolean
    onclick?: (event: MouseEvent) => void
    children?: Snippet
  }

  let {
    device,
    input,
    label,
    size = 40,
    iconFlags = EUiInputIconFlags.Container | EUiInputIconFlags.Glyph,
    intent = EUiButtonIntent.Quiet,
    pressed,
    disabled = false,
    onclick,
    children,
  }: IUiInputButtonOptions = $props()
</script>

<UIButton
  {label}
  {intent}
  {disabled}
  density={EUiButtonDensity.Compact}
  flags={children === undefined ? EUiButtonFlags.Icon : EUiButtonFlags.None}
  {...pressed === undefined ? {} : { pressed }}
  {...onclick === undefined ? {} : { onclick }}
>
  <UIInputIcon
    {device}
    {input}
    {size}
    flags={iconFlags}
  />
  {#if children}{@render children()}{/if}
</UIButton>
