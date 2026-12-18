<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import type { Snippet } from 'svelte'

  import './outline.css'
  import type { IOrcCardView } from './view'

  import MediaBackground from '../MediaBackground.svelte'

  import { cardDisplay } from './display'
  import ORCardBanner from './ORCardBanner.svelte'
  import ORCardCorner from './ORCardCorner.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardPaperSurface from './ORCardPaperSurface.svelte'
  import { cardTheme } from './variants'

  // ORCard · HORIZONTAL — the landscape variant as a BOOK PAGE: the artwork
  // bleeds across the whole card and a torn PAPER panel (the grimoire's
  // paper-y + torn-edge alpha masks) carries the content where the black
  // gradient used to. Ink turns dark on paper; masked pieces keep the runic
  // forgotten-language but in a deeper unidentified gold that reads on paper.
  // The name keeps the fixed red C5 underline (gold when masked).
  //
  // SCALING: horizontal cards are ~2× wider than tall, so the base font is a
  // smaller cqw fraction to keep glyph sizes in line with the vertical cards.

  interface Props {
    entity: ICardPresentation
    kind: string
    view: IOrcCardView
    compact?: boolean
    paperOverlay?: Snippet | undefined
  }

  let { entity, kind, view, compact = false, paperOverlay }: Props = $props()
  const display = cardDisplay()

  const theme = $derived(cardTheme(entity))
</script>

<div
  data-card-drag-face
  class="horizontal-card"
  data-compact={compact ? '' : undefined}
>
  <div
    {@attach display.hover}
    data-orc-card-outline
    data-orc-card-kind={kind}
    data-full-art={display.fullArt ? '' : undefined}
    class="group relative flex h-full w-full overflow-hidden rounded-[0.7em] border-[0.12em] {theme.outline.border} bg-zinc-950 text-[2.2cqw] shadow-2xl shadow-black/50"
  >
    <!-- art at its TRUE 3:4 portrait ratio: card is 5 wide × 2.4 tall, so a
         full-height 3:4 box is exactly 36% wide — no crop, no stretch -->
    <div
      data-orc-card-art
      class="absolute inset-y-0 left-0 w-[calc(36%+1.4em)]"
    >
      <MediaBackground
        image={view.image}
        alt={display.name ? view.name : ''}
      />
    </div>

    {#if display.badges && !compact}
      <ORCardBanner
        text={theme.banner.text}
        masked={theme.banner.masked}
        border={theme.outline.border}
        ink={theme.outline.text}
        class="absolute top-[0.8em] left-0 z-10 py-[0.12em] pr-[0.55em] pl-[0.8em] text-[0.68em]"
      />
    {/if}

    <div
      data-orc-card-copy
      class="absolute inset-y-0 right-0 left-[36%]"
    >
      {#if !display.fullArt}<ORCardPaperSurface height={compact ? '100cqh' : 48} />{/if}
      <div class="paper-content relative flex h-full min-w-0 flex-col pl-[1.6em]">
        <div class="paper-heading flex items-start justify-between gap-[0.6em] pt-[0.7em] pr-[0.8em] pb-[0.2em]">
          {#if display.name}
            <div class="min-w-0">
              <h3 class="truncate text-[1.7em] leading-none tracking-wide uppercase {view.nameMasked ? 'font-runic text-amber-700' : 'font-modesto text-zinc-900'}">
                {view.name}
              </h3>
              <!-- the fixed C5 underline, horizontal -->
              <span class="mt-[0.25em] block h-[0.22em] w-[3em] rounded-full {view.nameMasked ? 'bg-amber-600' : 'bg-red-600'}"></span>
            </div>
          {/if}
          {#if display.badges && !compact}
            <ORCardCorner
              corner={theme.corner}
              class="h-[2.6em] w-[2.4em] shrink-0 shadow-md"
            />
          {/if}
        </div>

        <!-- chips: dark ink on paper -->
        {#if display.stats && !compact}
          <div class="flex flex-wrap items-center gap-[0.35em] pr-[0.8em]">
            {#each theme.chips as c, i (i)}
              <span
                data-orc-card-stat
                class="rounded-[0.2em] border px-[0.35em] text-[0.75em] font-bold uppercase {c.masked ? 'border-amber-700/50 font-runic text-amber-700' : 'border-zinc-800/40 text-zinc-800'}"
                >{c.text}</span
              >
            {/each}
          </div>
        {/if}

        <!-- description in ink -->
        {#if display.description && !compact}
          <p class="orc-h-desc min-h-0 flex-1 overflow-hidden pt-[0.4em] pr-[0.8em] pb-[0.3em] text-[0.85em] leading-[1.3] {view.desc.obscured ? 'font-runic text-amber-800/80' : 'text-zinc-800'}">
            {view.desc.text !== '' ? view.desc.text : view.flavor}
          </p>
        {/if}

        {#if !compact}
          <ORCardFooter
            artists={view.artists}
            paper
          />
        {/if}
        {@render paperOverlay?.()}
      </div>
    </div>
  </div>
</div>

<style>
  .horizontal-card {
    inline-size: 100%;
    aspect-ratio: 5 / 2.4;
    container-type: inline-size;
  }

  .horizontal-card[data-compact] {
    --card-paper-tear-ratio: 0.34;
    --card-paper-background-size: cover;
    block-size: var(--orc-card-compact-height, 4.5rem);
    aspect-ratio: auto;
    container-type: size;
  }

  [data-compact] :global(orc-card-paper-surface) {
    --card-paper-join: calc(var(--card-paper-tear-width) * 0.64);
  }

  [data-compact] .paper-content {
    padding-inline-start: 0.65rem;
  }

  [data-compact] .paper-heading {
    padding-block-start: 0.5rem;
    padding-inline-end: 0.4rem;
  }

  [data-compact] h3 {
    font-size: clamp(0.76rem, 7cqw, 1rem);
  }

  /* Fade the last line so truncation reads as intentional rather than cut. */
  .orc-h-desc {
    mask-image: linear-gradient(to bottom, black 72%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, black 72%, transparent 100%);
  }
</style>
