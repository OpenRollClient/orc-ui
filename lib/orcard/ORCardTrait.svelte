<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import './outline.css'


  import type { IOrcCardView } from './view'


  import MediaBackground from '../MediaBackground.svelte'

  import { cardDisplay } from './display'

  import ORCardDesc from './ORCardDesc.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardName from './ORCardName.svelte'
  import { EOrcRevealFlags, UNID } from './reveal'

  // ORCard · TRAIT / RACE / BACKGROUND — base B1 Dossier. Full art, the shared
  // vertical side title, the mechanic description in a panel, flavor over the
  // art, a yellow PRESTIGE label + a requirements label. Each domain has its own
  // outline colour. Obscuring is FLAVOR: masked pieces runicize in place with
  // the unidentified gold.
  //
  // SCALING: outer div is a container; the inner card sets ONE base font size
  // (`4.5cqw`) and everything inside is `em`, so the card scales with its width.

  interface Props {
    entity: ICardPresentation
    view: IOrcCardView
    domain: 'trait' | 'race' | 'background'
  }

  let { entity, view, domain }: Props = $props()
  const display = cardDisplay()

  const outline = $derived(entity.theme?.outline ?? { border: 'border-violet-400/60', text: 'text-violet-200' })
  const label = $derived(domain.charAt(0).toUpperCase() + domain.slice(1))
  const showPrestige = $derived(view.has(EOrcRevealFlags.Prestige))
  const showRequirements = $derived(view.has(EOrcRevealFlags.Requirements))
  const prestige = $derived(entity.prestige ?? false)
  const hasRequirements = $derived(entity.requirements ?? false)
</script>

<div
  data-card-drag-face
  class="aspect-[3/4.5] w-full"
  style="container-type: inline-size"
>
  <div
    {@attach display.hover}
    data-orc-card-outline
    class="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.2em] border-[0.2em] {outline.border} bg-zinc-950 text-[4.5cqw] shadow-2xl shadow-black/50"
  >
    <div class="relative min-h-0 flex-1">
      <div class="absolute inset-0">
        <MediaBackground
          image={view.image}
          alt={display.name ? view.name : ''}
        />
      </div>
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-black/35"></div>

      <!-- domain (top-left) -->
      {#if display.badges}
        <div
          class="absolute top-[1.2em] left-0 border-y border-r bg-zinc-950/85 py-[0.15em] pr-[0.65em] pl-[0.95em] text-[0.72em] font-black tracking-[0.16em] uppercase {outline.border} {outline.text}"
        >
          {label}
        </div>
      {/if}

      <!-- flavor over the art -->
      {#if display.description && view.flavor !== ''}
        <orc-card-flavor><p>{view.flavor}</p></orc-card-flavor>
      {/if}

      <!-- vertical side title -->
      {#if display.name}
        <ORCardName
          name={view.name}
          masked={view.nameMasked}
          class="absolute bottom-[0.8em] left-[0.4em]"
        />
      {/if}
    </div>

    {#if display.description}
      <div class="flex flex-col gap-[0.4em] p-[0.6em] pt-0">
        <ORCardDesc
          text={view.desc.text}
          obscured={view.desc.obscured}
        >
          {#snippet labels()}
            {#if prestige}
              <span class="rounded-[0.2em] px-[0.4em] text-[0.8em] font-black tracking-wide uppercase {showPrestige ? 'bg-amber-300/20 text-amber-200' : `border font-runic ${UNID.chip}`}"
                >{showPrestige ? 'Prestige' : view.runic('prestige', 8)}</span
              >
            {/if}
            {#if hasRequirements}
              <span class="rounded-[0.2em] border px-[0.4em] text-[0.8em] font-bold uppercase {showRequirements ? 'border-white/25 text-zinc-200' : `font-runic ${UNID.chip}`}"
                >{showRequirements ? 'Requirements' : view.runic('requirements', 9)}</span
              >
            {/if}
          {/snippet}
        </ORCardDesc>
      </div>
    {/if}
    <ORCardFooter artists={view.artists} />
  </div>
</div>
