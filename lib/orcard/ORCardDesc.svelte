<script lang="ts">
  import type { Snippet } from 'svelte'

  import { UNID } from './reveal'

  // The mechanic DESCRIPTION box — always the same height RELATIVE to the card.
  // The label row renders first and is never clipped ("prioritise labels"); the
  // description text fills the remainder and truncates when it overflows. When
  // `obscured` the text arrives already RUNICIZED: it renders in the runes font
  // with the unidentified gold — a page in a forgotten language, not a blank.
  // All sizes are `em` so the box grows/shrinks with the card's base font size.

  interface Props {
    text: string
    obscured?: boolean
    labels?: Snippet
  }

  let { text, obscured = false, labels }: Props = $props()
</script>

<div class="flex h-[6.2em] shrink-0 flex-col gap-[0.4em] rounded-[0.6em] border {obscured ? 'border-amber-500/25' : 'border-white/10'} bg-black/62 p-[0.6em] backdrop-blur-sm">
  {#if labels}
    <div class="flex flex-wrap items-center gap-[0.4em]">{@render labels()}</div>
  {/if}
  <p class="orc-desc-text min-h-0 flex-1 overflow-hidden text-[0.8em] leading-[1.28] {obscured ? `font-runic ${UNID.textSoft}` : 'text-zinc-200'}">{text}</p>
</div>

<style>
  /* Fade the last line so truncation reads as intentional rather than cut. */
  .orc-desc-text {
    mask-image: linear-gradient(to bottom, black 78%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, black 78%, transparent 100%);
  }
</style>
