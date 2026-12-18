<script lang="ts">
  import type { ObfuscationTheme } from './obfuscation.js'

  import { scrambleText } from './obfuscation.js'

  import './secret.css'
  import { EUiSecretScript } from './types'

  const SCRIPT_THEME: Record<number, ObfuscationTheme> = {
    [EUiSecretScript.Runic]: 'runic',
    [EUiSecretScript.Elven]: 'elven',
    [EUiSecretScript.Draconic]: 'draconic',
    [EUiSecretScript.Demonic]: 'demonic',
  }

  // A secret longer than this is prose that wraps, and a width floor would push it
  // past its container. Only single-line secrets — names, types, trait labels —
  // get one.
  const SINGLE_LINE_MAX = 48

  interface Props {
    text?: string
    script?: number
    revealed?: number
    /** Per-entity seed (`scrambleSeed(slug)`) so equal-length secrets differ. */
    seed?: number
    label?: string
  }

  let { text = '', script = EUiSecretScript.Runic, revealed = 1, seed = 0, label = '' }: Props = $props()

  const shown = $derived(revealed === 1 ? text : scrambleText(text, SCRIPT_THEME[script] ?? 'runic', seed))
  const widthFloor = $derived(text.length <= SINGLE_LINE_MAX ? text.length : 0)
</script>

<ui-secret
  data-script={`${script}`}
  data-revealed={`${revealed}`}
  style={`--ui-secret-len:${widthFloor}`}
>
  {#if label !== ''}
    <ui-secret-label>{label}</ui-secret-label>
  {/if}
  <ui-secret-text>{shown}</ui-secret-text>
</ui-secret>
