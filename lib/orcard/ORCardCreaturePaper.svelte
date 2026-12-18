<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiMediaKind } from '../media/kind.js'
  import MediaBackground from '../MediaBackground.svelte'

  import { isCreatureCardMasked } from './creature'
  import {requirePresentation} from './projection'

  import { cardDisplay } from './display'
  import ORCardCreatureBadges from './ORCardCreatureBadges.svelte'
  import './overflow-fade.css'
  import './creature-paper.css'
  import ORCardPaperSurface from './ORCardPaperSurface.svelte'
  import { overflowFade } from './overflow-fade'

  interface Props {
    entity: ICardPresentation | undefined
    view: IOrcCardView
    variant?: string
  }

  let { entity, view, variant = 'horizontal' }: Props = $props()
  const display = cardDisplay()
  const card = $derived(requirePresentation(entity?.creature, 'creature'))
  const flavor = $derived(view.flavor)
</script>

<orc-creature-card
  data-card-drag-face
  class="horizontal"
  class:tooltip={variant === 'tooltip'}
  data-full-art={display.fullArt ? '' : undefined}
  data-variant={variant}
  data-orc-card-flat={variant === 'tooltip' ? '' : undefined}
  style:--creature-outline={card.outline}
>
  <orc-creature-face
    {@attach display.hover}
    aria-label={display.name ? view.name : undefined}
    role="group"
  >
    <orc-creature-paper-art>
      <orc-creature-paper-bleed>
        <MediaBackground
          image={view.image}
          alt={display.name ? view.name : ''}
          kind={EUiMediaKind.Creature}
        />
      </orc-creature-paper-bleed>
      {#if display.badges}
        <ORCardCreatureBadges {card} />
      {/if}
    </orc-creature-paper-art>

    <orc-creature-paper-sheet>
      {#if !display.fullArt}<ORCardPaperSurface height={variant === 'tooltip' ? 31.666667 : 48} />{/if}
      <header>
        <orc-creature-paper-heading>
          {#if display.name}
            <orc-creature-name>
              <h3 class:masked={view.nameMasked}>{view.name}</h3>
              <orc-creature-accent aria-hidden="true"></orc-creature-accent>
            </orc-creature-name>
          {/if}
          {#if display.badges}
            <orc-creature-classification>
              <span
                class:masked={isCreatureCardMasked(card.size)}
                aria-label={card.size.accessible}>{card.size.text}</span
              >
            </orc-creature-classification>
          {/if}
        </orc-creature-paper-heading>
        {#if display.badges}
          <orc-creature-emblem
            ><Icon
              name={card.kind.icon}
              label={card.kind.accessible}
            /><span class:masked={isCreatureCardMasked(card.kind)}>{card.kind.text}</span></orc-creature-emblem
          >
        {/if}
      </header>
      {#if display.description}
        <orc-creature-paper-flavor use:overflowFade>{flavor}</orc-creature-paper-flavor>
      {/if}
      {#if display.stats}
        <orc-creature-paper-stats>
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
        </orc-creature-paper-stats>
      {/if}
      {#if display.credits}
        <footer data-orc-card-credit>© OpenRollClient · Art: {view.artists}</footer>
      {/if}
    </orc-creature-paper-sheet>
    <orc-creature-frame aria-hidden="true"></orc-creature-frame>
  </orc-creature-face>
</orc-creature-card>
