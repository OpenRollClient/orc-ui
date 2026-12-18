<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import './outline.css'
  import type { IOrcCardView } from './view'

  import { cardDisplay } from './display'
  import ORCard from './ORCard.svelte'
  import ORCardBrand from './ORCardBrand.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardGlossary from './ORCardGlossary.svelte'
  import { overflowFade } from './overflow-fade'
  import './overflow-fade.css'
  import './contained.css'
  import './paper-surface.css'
  import { cardTheme, glossaryFor } from './variants'

  interface Props {
    entity: ICardPresentation
    kind: string
    view: IOrcCardView
  }

  let { entity, kind, view }: Props = $props()
  const display = cardDisplay()

  const theme = $derived(cardTheme(entity))
  const glossary = $derived(glossaryFor(entity))
</script>

<div
  data-card-drag-face
  class="aspect-[1200/630] w-full"
  style="container-type: inline-size"
>
  <div
    data-orc-card-outline
    data-orc-card-kind={kind}
    class="relative flex h-full w-full overflow-hidden rounded-[0.6em] border-[0.12em] {theme.outline.border} text-[1.6cqw] shadow-2xl shadow-black/50"
    style="background-image: var(--orc-card-paper-texture, var(--orc-paper-paper-y, none)); background-size: cover; background-position: center;"
  >
    <!-- soft page vignette so the card and ink sit IN the page, not on top -->
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(0,0,0,0.14),transparent_55%)]"></div>

    <!-- the FULL base card, laid TILTED on the page -->
    <div class="relative my-auto ml-[2.2em] flex w-[24%] shrink-0 flex-col items-center">
      <div
        class="w-full drop-shadow-[0.5em_0.7em_1.1em_rgba(0,0,0,0.45)]"
        style="will-change: transform; transform: perspective(800px) rotateX(354deg) rotateY(12deg);;"
      >
        <ORCard
          {entity}
          flags={display.flags()}
        />
      </div>
    </div>

    {#if entity.brand}<ORCardBrand source={entity.brand} />{/if}

    <!-- the written record -->
    <div class="relative flex min-w-0 flex-1 flex-col pt-[1.6em] pl-[2.4em]">
      {#if display.name}
        <h2 class="truncate pr-[1.2em] text-[2.4em] leading-none tracking-wide uppercase {view.nameMasked ? 'font-runic text-amber-700' : 'font-modesto text-zinc-900'}">
          {view.name}
        </h2>
        <!-- the fixed C5 underline -->
        <span class="mt-[0.35em] block h-[0.28em] w-[4em] rounded-full {view.nameMasked ? 'bg-amber-600' : 'bg-red-600'}"></span>
      {/if}

      <!-- chips -->
      {#if display.stats}
        <div class="mt-[0.8em] flex flex-wrap items-center gap-[0.4em] pr-[1.2em]">
          {#each theme.chips as c, i (i)}
            <span
              class="rounded-[0.25em] border px-[0.45em] py-[0.1em] text-[0.85em] font-bold uppercase {c.masked ? 'border-amber-700/50 font-runic text-amber-700' : 'border-zinc-800/40 text-zinc-800'}"
              >{c.text}</span
            >
          {/each}
        </div>
      {/if}

      <!-- description in ink -->
      {#if display.description}
        <p
          use:overflowFade
          class="orc-og-desc mt-[0.7em] max-h-[7em] overflow-hidden pr-[1.6em] text-[1em] leading-[1.4] {view.desc.obscured ? 'font-runic text-amber-800/80' : 'text-zinc-800'}"
        >
          {view.desc.text !== '' ? view.desc.text : view.flavor}
        </p>
      {/if}

      <!-- GLOSSARY: every term on the card, spelled out -->
      {#if display.stats}
        <div class="mt-[0.9em] min-h-0 flex-1 overflow-hidden border-t border-zinc-800/20 pt-[0.7em]">
          <ORCardGlossary entries={glossary} />
        </div>
      {/if}

      <ORCardFooter
        artists={view.artists}
        paper
      />
    </div>
  </div>
</div>
