<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import type { Snippet } from 'svelte'

  import type { IOrcCardView } from './view'

  import MediaBackground from '../MediaBackground.svelte'

  import { cardDisplay } from './display'
  import './flavor.css'
  import ORCardArtFrame from './ORCardArtFrame.svelte'
  import ORCardBanner from './ORCardBanner.svelte'
  import ORCardCorner from './ORCardCorner.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardName from './ORCardName.svelte'
  import { cardTheme } from './variants'

  // ORCard · SMALL — the art-half of the full Caleuche card: bleed art, kind
  // ribbon, corner emblem, side name. No description panel. 6cqw so
  // chrome stays readable when the card is shrunk into a hand / list / grid.

  interface Props {
    entity: ICardPresentation
    kind: string
    view: IOrcCardView
    fallback?: Snippet
    large?: boolean
  }

  let { entity, kind, view, fallback, large = false }: Props = $props()
  const display = cardDisplay()

  const theme = $derived(cardTheme(entity))
</script>

<div
  data-card-drag-face
  data-orc-card-kind={kind}
  class="aspect-[3/4.5] w-full"
  style="container-type: inline-size"
>
  <ORCardArtFrame
    hover={display.hover}
    variant={large ? 'large' : 'small'}
    class="rounded-[1.2em] border-[0.25em] {theme.outline.border} bg-zinc-950 text-[6cqw] shadow-xl shadow-black/50"
  >
    {#snippet artwork()}
      <MediaBackground
        image={view.image}
        alt={display.name ? view.name : ''}
        eager={large}
        {fallback}
      />
    {/snippet}

    {#if display.badges}
      <ORCardBanner
        text={theme.banner.text}
        masked={theme.banner.masked}
        border={theme.outline.border}
        ink={theme.outline.text}
        class="absolute top-[1.2em] left-0 z-10 py-[0.15em] pr-[0.65em] pl-[0.95em] text-[0.72em]"
      />
    {/if}

    {#if display.badges}
      <ORCardCorner
        corner={theme.corner}
        class="absolute top-[0.6em] right-[0.6em] z-10 h-[2.6em] w-[2.4em]"
      />
    {/if}

    {#if display.name}
      <ORCardName
        name={view.name}
        masked={view.nameMasked}
        class="absolute bottom-[1.8em] left-[0.3em]"
      />
    {/if}
    {#if large && display.description && (view.flavor || view.desc.text)}
      <orc-card-flavor><p>{view.flavor || view.desc.text}</p></orc-card-flavor>
    {/if}
    <ORCardFooter
      artists={view.artists}
      overlay
    />
  </ORCardArtFrame>
</div>

<style>
  [data-orc-card-kind='dice'] :global([data-orc-card-art] ui-media) {
    background: radial-gradient(115% 110% at 54% 46%, color-mix(in srgb, var(--color-surface-raised) 72%, var(--color-void)) 0%, var(--color-void) 82%);
  }

  [data-orc-card-kind='dice'] :global([data-orc-card-art] ui-media > img) {
    box-sizing: border-box;
    padding: 3em 0.9em 4.5em 2.9em;
    object-fit: contain;
    object-position: center;
  }

  [data-orc-card-kind='dice'] :global([data-orc-card-art] ui-media[data-hover='1'] > img) {
    transform: scale(1.04);
  }
</style>
