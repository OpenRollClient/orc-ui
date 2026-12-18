<script lang="ts">
  import { cardDisplay } from './display'
  import './footer.css'

  // The small, non-intrusive copyright footer every ORCard carries. Sizes are in
  // `em` so the strip scales with the card's container-driven base font size.
  // `paper` renders the INK edition for the book-page variants: no hard bar —
  // right-aligned ink that sits on a linear fade to transparent, composing with
  // the parchment instead of striping it.
  interface Props {
    artists: string
    paper?: boolean
    overlay?: boolean
  }

  let { artists, paper = false, overlay = false }: Props = $props()
  const display = cardDisplay()
</script>

{#if display.credits}
  {#if overlay}
    <orc-card-credit>© OpenRollClient · Art: {artists}</orc-card-credit>
  {:else if paper}
    <div
      data-orc-card-credit
      class="flex items-center justify-end bg-gradient-to-l from-black/12 via-black/5 to-transparent px-[0.8em] py-[0.35em] text-[0.62em] leading-none tracking-[0.14em] text-zinc-700/80 uppercase"
    >
      <span>© OpenRollClient · Art: {artists}</span>
    </div>
  {:else}
    <div
      data-orc-card-credit
      class="flex items-center justify-center gap-[0.4em] border-t border-white/10 bg-black/55 px-[0.8em] py-[0.3em] text-[0.6em] leading-none tracking-wide text-zinc-400 uppercase backdrop-blur"
    >
      <span>© OpenRollClient · Art: {artists}</span>
    </div>
  {/if}
{/if}
