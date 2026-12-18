<script lang="ts">
  import type {ICardPresentation} from "./projection"

  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiMediaKind } from '../media/kind.js'
  import MediaBackground from '../MediaBackground.svelte'
  import UINineSlice from '../nine-slice/UINineSlice.svelte'

  import { isCreatureCardMasked } from './creature'
  import {requirePresentation} from './projection'

  import './creature.css'
  import './flavor.css'
  import { cardDisplay } from './display'
  import ORCardCreatureBadges from './ORCardCreatureBadges.svelte'
  import ORCardCreaturePaper from './ORCardCreaturePaper.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import './overflow-fade.css'
  import ORCardIllustration from './ORCardIllustration.svelte'
  import { overflowFade } from './overflow-fade'

  interface Props {
    entity: ICardPresentation | undefined
    view: IOrcCardView
    variant?: string
    portraitVideo?: {url?:string|URL} | undefined
  }

  let { entity, view, variant = 'card', portraitVideo }: Props = $props()
  const display = cardDisplay()

  const card = $derived(requirePresentation(entity?.creature, 'creature'))
  const flavor = $derived(view.flavor)
</script>

{#if variant === 'tiny'}
  <ORCardIllustration
    {view}
    kind="creature"
    {variant}
  >
    {#snippet corners()}
      <Icon name={card.kind.icon} />
    {/snippet}
  </ORCardIllustration>
{:else if variant === 'horizontal' || variant === 'tooltip'}
  <ORCardCreaturePaper
    {entity}
    {view}
    {variant}
  />
{:else}
  <orc-creature-card
    data-card-drag-face
    data-variant={variant}
    class:small={variant === 'small'}
    class:live-vitals={entity?.liveVitals===true}
    style:--creature-outline={card.outline}
  >
    <orc-creature-face
      {@attach display.hover}
      aria-label={display.name ? view.name : undefined}
      role="group"
    >
      <orc-creature-art>
        <MediaBackground
          image={view.image}
          video={portraitVideo}
          eager={variant === 'large'}
          forceVideo={portraitVideo !== undefined}
          alt={display.name ? view.name : ''}
          kind={EUiMediaKind.Creature}
        />
      </orc-creature-art>
      <orc-creature-shade aria-hidden="true"></orc-creature-shade>
      <orc-creature-vignette aria-hidden="true">
        <UINineSlice
          source="var(--orc-creature-material)"
          slice={128}
          width="1.55em"
        />
      </orc-creature-vignette>

      {#if display.badges}
        <ORCardCreatureBadges {card} />
      {/if}

      {#if display.badges}
        <orc-creature-emblem>
          <Icon
            name={card.kind.icon}
            label={card.kind.accessible}
          />
          <span class:masked={isCreatureCardMasked(card.kind)}>{card.kind.text}</span>
        </orc-creature-emblem>
      {/if}

      {#if display.description && flavor !== ''}
        <orc-card-flavor><p use:overflowFade>{flavor}</p></orc-card-flavor>
      {/if}

      {#if display.name}
        <orc-creature-name>
          <h3 class:masked={view.nameMasked}>{view.name}</h3>
          <orc-creature-accent aria-hidden="true"></orc-creature-accent>
        </orc-creature-name>
      {/if}

      <orc-creature-horizon>
        {#if display.badges}
          <orc-creature-classification>
            <span
              class:masked={isCreatureCardMasked(card.size)}
              aria-label={card.size.accessible}>{card.size.text}</span
            >
          </orc-creature-classification>
        {/if}
        {#if display.stats}
          <orc-creature-defenses>
            {#each card.defenses as stat (stat.key)}
              <orc-creature-stat
                role="img"
                aria-label={stat.accessible}
              >
                <Icon name={stat.icon} />
                <span
                  class:masked={isCreatureCardMasked(stat)}
                  aria-hidden="true"
                  >{stat.text}{#if stat.unit}<small>{stat.unit}</small>{/if}</span
                >
              </orc-creature-stat>
            {/each}
          </orc-creature-defenses>
        {/if}
      </orc-creature-horizon>

      {#if display.attributes}
        <orc-creature-attributes>
          {#each card.attributes as stat (stat.key)}
            <orc-creature-stat
              role="img"
              aria-label={stat.accessible}
            >
              <Icon name={stat.icon} />
              <span
                class:masked={isCreatureCardMasked(stat)}
                aria-hidden="true"
                >{stat.text}{#if stat.unit}<small>{stat.unit}</small>{/if}</span
              >
            </orc-creature-stat>
          {/each}
        </orc-creature-attributes>
      {/if}

      <ORCardFooter
        artists={view.artists}
        overlay
      />
      <orc-creature-frame aria-hidden="true"></orc-creature-frame>
    </orc-creature-face>
  </orc-creature-card>
{/if}
