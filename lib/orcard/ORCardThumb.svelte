<script lang="ts">
  import './outline.css'
  import { THUMB_TINT } from './variants'

  // ORCard · THUMB — the optimistic-UI skeleton shown before a card's entity is
  // loaded. Needs only the KIND (a wikilink prefix is enough to pick the tint) —
  // no entity, no view. Shimmering blocks sketch the card anatomy so the swap to
  // the real card doesn't jump.

  interface Props {
    kind: string
    horizontal?: boolean
  }

  let { kind, horizontal = false }: Props = $props()

  const tint = $derived(THUMB_TINT[kind] ?? 'border-zinc-700')
</script>

<div
  data-card-drag-face
  class="w-full {horizontal ? 'aspect-[25/12]' : kind === 'class' || kind === 'trait' || kind === 'background' ? 'aspect-[3/4]' : 'aspect-[3/4.5]'}"
  style="container-type: inline-size"
>
  <div
    data-orc-card-outline
    class="relative flex h-full w-full animate-pulse flex-col overflow-hidden rounded-[1.2em] border-[0.2em] {tint} bg-zinc-950 {horizontal ? 'text-[2.2cqw]' : 'text-[4.5cqw]'}"
  >
    <div class="relative min-h-0 flex-1 bg-zinc-900/60">
      <!-- banner ghost -->
      <div class="absolute top-[1.2em] left-0 h-[1.2em] w-[6em] rounded-r-[0.3em] bg-zinc-800"></div>
      <!-- corner gem ghost -->
      <div class="absolute top-[0.8em] right-[0.8em] h-[3.5em] w-[3.2em] rounded-[0.6em] bg-zinc-800"></div>
      <!-- side name ghost -->
      <div class="absolute bottom-[0.8em] left-[0.6em] h-[9em] w-[1.6em] rounded-[0.4em] bg-zinc-800"></div>
    </div>
    <!-- desc panel ghost -->
    <div class="flex flex-col gap-[0.5em] p-[0.6em]">
      <div class="h-[0.7em] w-full rounded-full bg-zinc-800"></div>
      <div class="h-[0.7em] w-[85%] rounded-full bg-zinc-800"></div>
      <div class="h-[0.7em] w-[55%] rounded-full bg-zinc-800"></div>
    </div>
    <div class="h-[1.3em] bg-zinc-900"></div>
  </div>
</div>
