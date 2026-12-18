<script lang="ts">
  import { UNID } from './reveal'

  // Shared top-left kind ribbon (school / size / slot). Empty `text` renders
  // nothing — items with no slot skip the ribbon. `masked` runicizes in place.

  interface Props {
    text: string
    masked?: boolean
    border: string
    ink: string
    class?: string
  }

  let { text, masked = false, border, ink, class: className = '' }: Props = $props()
</script>

{#if text !== ''}
  <div class="border-y border-r bg-zinc-950/85 font-black tracking-[0.16em] uppercase {masked ? `font-runic ${UNID.border} ${UNID.text}` : `${border} ${ink}`} {className}">
    {text}
  </div>
{/if}
