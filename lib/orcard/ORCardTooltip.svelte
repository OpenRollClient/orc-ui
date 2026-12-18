<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import './outline.css'
  import type { IOrcCardView } from './view'

  import MediaBackground from '../MediaBackground.svelte'

  import { cardDisplay } from './display'
  import ORCardBanner from './ORCardBanner.svelte'
  import ORCardCorner from './ORCardCorner.svelte'
  import ORCardPaperSurface from './ORCardPaperSurface.svelte'
  import { cardTheme } from './variants'

  // ORCard · TOOLTIP — the SMALL sibling of the Horizontal book-page: shown when
  // hovering a wikilink like [[creatures/slug|Name]]. Same language — 3:4 art
  // with a torn PAPER panel carrying ink — but built for HALF-SIZE rendering:
  // the base font is ~2× the horizontal's fraction so name/chips/description
  // stay readable in a small floating overlay.

  interface Props {
    entity: ICardPresentation
    kind: string
    view: IOrcCardView
  }

  let { entity, kind, view }: Props = $props()
  const display = cardDisplay()

  const theme = $derived(cardTheme(entity))
</script>

<div
  data-card-drag-face
  class="aspect-[6/1.9] w-full"
  style="container-type: inline-size"
>
  <div
    data-orc-card-outline
    data-orc-card-kind={kind}
    data-full-art={display.fullArt ? '' : undefined}
    class="relative flex h-full w-full overflow-hidden rounded-[0.45em] border-[0.1em] {theme.outline.border} bg-zinc-950 text-[3.666667cqw] shadow-2xl shadow-black/70"
  >
    <div
      data-orc-card-art
      class="absolute inset-y-0 left-0 w-[calc(23.75%+1.4em)]"
    >
      <MediaBackground
        image={view.image}
        alt={display.name ? view.name : ''}
      />
    </div>

    {#if display.badges}
      <ORCardBanner
        text={theme.banner.text}
        masked={theme.banner.masked}
        border={theme.outline.border}
        ink={theme.outline.text}
        class="absolute top-[0.5em] left-0 z-10 py-[0.08em] pr-[0.4em] pl-[0.5em] text-[0.55em] tracking-[0.14em]"
      />
    {/if}

    <!-- torn PAPER content panel: texture masked by the tear; ink unmasked -->
    <div
      data-orc-card-copy
      class="absolute inset-y-0 right-0 left-[23.75%]"
    >
      {#if !display.fullArt}<ORCardPaperSurface height={31.666667} />{/if}
      <div class="relative flex h-full min-w-0 flex-col pl-[1.6em]">
        <div class="flex items-start justify-between gap-[0.4em] pt-[0.4em] pr-[0.5em]">
          {#if display.name}
            <div class="min-w-0">
              <h3 class="truncate text-[1.15em] leading-none tracking-wide uppercase {view.nameMasked ? 'font-runic text-amber-700' : 'font-modesto text-zinc-900'}">
                {view.name}
              </h3>
              <!-- the fixed C5 underline, horizontal -->
              <span class="mt-[0.15em] block h-[0.16em] w-[2.2em] rounded-full {view.nameMasked ? 'bg-amber-600' : 'bg-red-600'}"></span>
            </div>
          {/if}
          {#if display.badges}
            <ORCardCorner
              corner={theme.corner}
              class="h-[1.5em] w-[1.4em] shrink-0 shadow-md"
            />
          {/if}
        </div>

        <!-- two chips of ink -->
        {#if display.stats}
          <div class="flex flex-wrap items-center gap-[0.25em] pt-[0.2em] pr-[0.5em]">
            {#each theme.chips.slice(0, 2) as c, i (i)}
              <span
                data-orc-card-stat
                class="rounded-[0.15em] border px-[0.25em] text-[0.58em] font-bold uppercase {c.masked ? 'border-amber-700/50 font-runic text-amber-700' : 'border-zinc-800/40 text-zinc-800'}"
                >{c.text}</span
              >
            {/each}
          </div>
        {/if}

        <!-- a couple of description lines -->
        {#if display.description}
          <p class="orc-tip-desc min-h-0 flex-1 overflow-hidden pt-[0.25em] pr-[0.5em] text-[0.74em] leading-[1.25] {view.desc.obscured ? 'font-runic text-amber-800/80' : 'text-zinc-800'}">
            {view.desc.text !== '' ? view.desc.text : view.flavor}
          </p>
        {/if}

        {#if display.credits}
          <div class="flex items-center justify-end gap-[0.5em] bg-gradient-to-t from-black/10 to-transparent py-[0.22em] pr-[0.5em]">
            <span
              data-orc-card-credit
              class="truncate text-[0.4em] leading-none tracking-[0.12em] text-zinc-700/70 uppercase">© OpenRollClient · Art: {view.artists}</span
            >
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  /* Fade the last line so truncation reads as intentional rather than cut. */
  .orc-tip-desc {
    mask-image: linear-gradient(to bottom, black 62%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, black 62%, transparent 100%);
  }
</style>
