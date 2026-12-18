<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import MediaBackground from '../MediaBackground.svelte'

  import {abilityCardCategory,EAbilityCardKind} from './ability'
  import {hitDieIcon} from './assets'
  import './ability-paper.css'
  import { cardDisplay } from './display'
  import { EOrcRevealFlags } from './reveal'

  interface Props {
    entity: ICardPresentation
    view: IOrcCardView
    kind: EAbilityCardKind
    variant: string
  }

  let { entity, view, kind, variant }: Props = $props()
  const display = cardDisplay()

  const category = $derived(abilityCardCategory(kind))
  const isClass = $derived(kind === EAbilityCardKind.Class)
  const hitDie = $derived(isClass ? entity?.hitDie ?? 0 : 0)
  const dieSrc = $derived(hitDieIcon(hitDie))
  const hitDieMasked = $derived(!view.has(EOrcRevealFlags.HitDice))
  const showHitDie = $derived(isClass && (dieSrc !== '' || hitDieMasked))
  const masked = $derived(!isClass && !view.has(EOrcRevealFlags.Mechanics))
  const text = $derived(entity?.note ?? view.desc.text)
  const flavor = $derived(view.flavor)
  const icons = $derived(isClass ? [] : entity?.icons ?? [])
  const dice = $derived(isClass ? [] : entity?.dice ?? [])
</script>

<orc-ability-paper
  data-card-drag-face
  data-domain={category.id}
  data-full-art={display.fullArt ? '' : undefined}
  data-variant={variant}
  data-orc-card-flat={variant === 'tooltip' ? '' : undefined}
>
  <orc-ability-paper-face {@attach display.hover}>
    <orc-ability-paper-portrait>
      <orc-ability-paper-bleed>
        <MediaBackground
          image={view.image}
          alt={display.name ? view.name : ''}
          kind={category.media}
        />
      </orc-ability-paper-bleed>
    </orc-ability-paper-portrait>
    <orc-ability-paper-sheet>
      {#if !display.fullArt}<orc-ability-paper-texture aria-hidden="true"></orc-ability-paper-texture>{/if}
      <header class:with-hit-die={display.stats && showHitDie}>
        {#if display.stats && showHitDie}
          <orc-ability-paper-die>
            {#if dieSrc !== ''}
              <Icon
                src={dieSrc}
                label={`d${hitDie}`}
              />
              <span aria-hidden="true">d{hitDie}</span>
            {:else}
              <Icon name={EUiIconName.Hidden} />
              <span class="masked">{view.runic('die', 7)}</span>
            {/if}
          </orc-ability-paper-die>
        {/if}
        {#if display.name}
          <orc-ability-paper-heading>
            <h3 class:masked={view.nameMasked}>{view.name}</h3>
            <orc-ability-paper-accent aria-hidden="true"></orc-ability-paper-accent>
          </orc-ability-paper-heading>
        {/if}
        {#if display.badges}
          <orc-ability-paper-emblem>
            <Icon name={category.icon} />
          </orc-ability-paper-emblem>
        {/if}
      </header>
      {#if display.description || display.stats}
        <orc-ability-paper-body>
          {#if display.stats && (dice.length > 0 || icons.length > 0)}
            <orc-ability-paper-symbols aria-hidden="true">
              {#each dice as sides, index (index)}
                <Icon src={hitDieIcon(sides)} />
              {/each}
              {#each icons as icon (icon)}
                <Icon name={icon} />
              {/each}
            </orc-ability-paper-symbols>
          {/if}
          {#if display.description}<p class:masked>{text}</p>{/if}
          {#if display.description && flavor !== '' && flavor !== text}
            <p class="flavor">{flavor}</p>
          {/if}
        </orc-ability-paper-body>
      {/if}
      {#if display.credits}
        <footer data-orc-card-credit>© OpenRollClient · Art: {view.artists}</footer>
      {/if}
    </orc-ability-paper-sheet>
    <orc-ability-paper-frame aria-hidden="true"></orc-ability-paper-frame>
  </orc-ability-paper-face>
</orc-ability-paper>
