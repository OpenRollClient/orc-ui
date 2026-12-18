<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiTooltipContent, EUiTooltipSide } from '../tooltip/types.js'
  import UITooltip from '../tooltip/UITooltip.svelte'

  import { EAbilityCardKind } from './ability'
  import { EOrcCardDisplayFlags, provideCardDisplay } from './display'
  import ORCardAbility from './ORCardAbility.svelte'
  import ORCardContained from './ORCardContained.svelte'
  import ORCardCreature from './ORCardCreature.svelte'
  import ORCardFeel from './ORCardFeel.svelte'
  import ORCardHorizontal from './ORCardHorizontal.svelte'
  import ORCardIllustration from './ORCardIllustration.svelte'
  import ORCardItem from './ORCardItem.svelte'
  import ORCardSmall from './ORCardSmall.svelte'
  import ORCardSpell from './ORCardSpell.svelte'
  import ORCardThumb from './ORCardThumb.svelte'
  import ORCardTooltip from './ORCardTooltip.svelte'
  import ORCardTrait from './ORCardTrait.svelte'


  import { isCollectionCardKind } from './variants'

  import './outline.css'

  // Only the host resolves game state and visibility. Accept a seat-safe presentation.
  interface Props { entity:ICardPresentation; flags?:number; tinyTrigger?:Snippet<[Snippet,string]>; fallback?:Snippet; variant?:string; paperOverlay?:Snippet; portraitVideo?:{url?:string|URL} }
  let {entity,variant='card',flags=EOrcCardDisplayFlags.None,tinyTrigger,fallback,paperOverlay,portraitVideo}:Props=$props()
  provideCardDisplay(()=>flags)
  const kind=$derived(entity.kind)
  const abilityFace=$derived(['class','trait','background','race'].includes(kind))
  const familyFace=$derived(abilityFace||kind==='creature'||(kind==='board-card'&&entity.creature!==undefined)||kind==='item'||kind==='spell')
  let pointerInside = $state(false)
  let focusInside = $state(false)
  const source=$derived(entity)
  const view=$derived(entity.view)
</script>

{#snippet face(variant: string)}
  {#if variant === 'tiny' && !familyFace}
    <ORCardIllustration
      {view}
      {kind}
      {variant}
    />
  {:else if kind === 'unknown'}
    <div
      data-card-drag-face
      class="flex aspect-[3/4.5] w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-[10px] text-zinc-500"
    >
      Unsupported entity
    </div>
  {:else if Flags.has(flags, EOrcCardDisplayFlags.IllustrationOnly)}
    <ORCardIllustration
      {view}
      {kind}
      {variant}
    />
  {:else if (kind === 'creature' && variant !== 'contained' && variant !== 'thumb') || (kind === 'board-card' && entity.creature !== undefined)}
    <ORCardCreature
      {entity}
      {view}
      {variant}
      {portraitVideo}
    />
  {:else if (kind === 'board-card' && variant !== 'horizontal' && variant !== 'horizontal-compact') || kind === 'attribute'}
    <ORCardSmall
      entity={source}
      {kind}
      {view}
      large={variant === 'large'}
      {...fallback === undefined ? {} : { fallback }}
    />
  {:else if kind === 'feel'}
    <ORCardFeel
      entity={source}
      {view}
      large={variant === 'large'}
    />
  {:else if variant === 'thumb'}
    <ORCardThumb {kind} />
  {:else if abilityFace && variant !== 'contained'}
    <ORCardAbility
      {entity}
      {view}
      kind={kind === 'class' ? EAbilityCardKind.Class : kind === 'background' ? EAbilityCardKind.Background : kind === 'race' ? EAbilityCardKind.Race : EAbilityCardKind.Trait}
      {variant}
    />
  {:else if kind === 'item' && variant !== 'contained'}
    <ORCardItem
      {entity}
      {view}
      {variant}
    />
  {:else if kind === 'spell' && variant !== 'contained'}
    <ORCardSpell
      {entity}
      {view}
      {variant}
    />
  {:else if variant === 'small' || ((variant === 'card' || variant === 'large') && isCollectionCardKind(kind))}
    <ORCardSmall
      entity={source}
      {kind}
      {view}
      large={variant === 'large'}
    />
  {:else if variant === 'tooltip'}
    <ORCardTooltip
      {entity}
      {kind}
      {view}
    />
  {:else if variant === 'horizontal' || variant === 'horizontal-compact'}
    <ORCardHorizontal
      {entity}
      {kind}
      {view}
      compact={variant === 'horizontal-compact'}
      {paperOverlay}
    />
  {:else if variant === 'contained'}
    <ORCardContained
      {entity}
      {kind}
      {view}
    />
  {:else if kind === 'spell'}
    <ORCardSpell
      {entity}
      {view}
    />
  {:else if kind === 'item'}
    <ORCardItem
      {entity}
      {view}
    />
  {:else if kind === 'race'}
    <ORCardTrait
      {entity}
      {view}
      domain="race"
    />
  {/if}
{/snippet}

{#if variant === 'tiny'}
  <orc-tiny-card
    data-card-drag-face
    role="group"
    onpointerenter={(event: PointerEvent) => (pointerInside = event.pointerType !== 'touch')}
    onpointerleave={() => (pointerInside = false)}
    onfocusin={() => (focusInside = true)}
    onfocusout={() => (focusInside = false)}
  >
    <UITooltip
      content={EUiTooltipContent.Card}
      side={EUiTooltipSide.Right}
    >
      {#snippet children({ describedBy })}
        {#snippet illustration()}{@render face('tiny')}{/snippet}
        {#if tinyTrigger}
          {@render tinyTrigger(illustration, describedBy)}
        {:else}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard focus reveals the card details) -->
          <span
            class="orc-tiny-face"
            role="img"
            tabindex="0"
            aria-label={Flags.has(flags, EOrcCardDisplayFlags.HideName) ? undefined : view.name}
            aria-describedby={describedBy}>{@render illustration()}</span
          >
        {/if}
      {/snippet}
      {#snippet tip()}
        <div class="orc-tiny-preview">
          {#if pointerInside || focusInside}
            {#if familyFace || Flags.has(flags, EOrcCardDisplayFlags.IllustrationOnly)}
              {@render face('tooltip')}
            {:else}
              <ORCardTooltip
                entity={source}
                {kind}
                {view}
              />
            {/if}
          {/if}
        </div>
      {/snippet}
    </UITooltip>
  </orc-tiny-card>
{:else}
  {@render face(variant)}
{/if}
