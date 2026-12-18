<script lang="ts">
  import type { IUiInputBundle } from './types'

  import { Flags } from '@openrollclient/flags'

  import { inputGlyphStyle, inputLegend, inputSpriteStyle, loadInputBundle, loadInputTextures } from './atlas'
  import { EUiInputDevice, EUiInputIconFlags } from './types'
  import './input-prompt.css'

  interface IUiInputIconOptions {
    device: EUiInputDevice
    input: string
    label?: string
    size?: number
    flags?: number
  }

  let { device, input, label = '', size = 48, flags = EUiInputIconFlags.Container | EUiInputIconFlags.Glyph }: IUiInputIconOptions = $props()
  let bundle = $state<IUiInputBundle | null>(null)
  let failed = $state(0)
  const composition = $derived(bundle?.inputs.find(entry => entry.id === input))
  const ready = $derived(bundle !== null && composition !== undefined)

  $effect(() => {
    const selected = device
    let active = true
    bundle = null
    failed = 0
    loadInputBundle(selected)
      .then(async loaded => {
        await loadInputTextures(loaded)
        if (active) bundle = loaded
      })
      .catch(() => {
        if (active) failed = 1
      })
    return (): void => {
      active = false
    }
  })
</script>

<ui-input-icon
  data-device={device}
  data-input={input}
  data-ready={ready ? '1' : '0'}
  data-failed={failed}
  data-monochrome={Flags.has(flags, EUiInputIconFlags.Monochrome) ? '1' : '0'}
  data-pressed={Flags.has(flags, EUiInputIconFlags.Pressed) ? '1' : '0'}
  style={`--ui-input-size: ${size}px`}
  role={label === '' ? undefined : 'img'}
  aria-label={label === '' ? undefined : label}
  aria-hidden={label === '' ? true : undefined}
>
  {#if bundle !== null && composition !== undefined}
    {#if Flags.has(flags, EUiInputIconFlags.Container)}
      <ui-input-container style={inputSpriteStyle(bundle, bundle.containers, composition.container)}></ui-input-container>
    {/if}
    {#if Flags.has(flags, EUiInputIconFlags.Glyph)}
      <ui-input-glyph style={`${inputSpriteStyle(bundle, bundle.glyphs, composition.glyph)} ${inputGlyphStyle(composition)}`}></ui-input-glyph>
    {/if}
  {:else}
    <ui-input-fallback>{inputLegend(input)}</ui-input-fallback>
  {/if}
</ui-input-icon>
