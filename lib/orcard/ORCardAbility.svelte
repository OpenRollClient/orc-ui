<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import MediaBackground from '../MediaBackground.svelte'

  import {abilityCardCategory,EAbilityCardKind} from './ability'
  import {hitDieIcon} from './assets'
  import './ability.css'
  import { cardDisplay } from './display'
  import ORCardAbilityPaper from './ORCardAbilityPaper.svelte'
  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardIllustration from './ORCardIllustration.svelte'
  import { EOrcRevealFlags } from './reveal'

  interface Props {
    entity: ICardPresentation | undefined
    view: IOrcCardView
    kind: EAbilityCardKind
    variant?: string
  }

  let { entity, view, kind, variant = 'card' }: Props = $props()
  const display = cardDisplay()

  const category = $derived(abilityCardCategory(kind))
  const isClass = $derived(kind === EAbilityCardKind.Class)
  const hitDie = $derived(isClass ? entity?.hitDie ?? 0 : 0)
  const dieSrc = $derived(hitDieIcon(hitDie))
  const hitDieMasked = $derived(!view.has(EOrcRevealFlags.HitDice))
  const mechanicsMasked = $derived(!view.has(EOrcRevealFlags.Mechanics))
  const note = $derived(entity?.note ?? view.desc.text)
  const noteIcons = $derived(isClass ? [] : entity?.icons ?? [])
  const noteDice = $derived(isClass ? [] : entity?.dice ?? [])
  const flavor = $derived(view.flavor)
</script>

{#snippet portrait()}
  <orc-ability-card
    data-card-drag-face
    data-domain={category.id}
    data-variant={variant}
  >
    <orc-ability-face
      {@attach display.hover}
      role="group"
      aria-label={display.name ? view.name : undefined}
    >
      <orc-ability-art>
        <MediaBackground
          image={view.image}
          eager={variant === 'large'}
          alt={display.name ? view.name : ''}
          kind={category.media}
        />
      </orc-ability-art>
      <orc-ability-shade aria-hidden="true"></orc-ability-shade>

      {#if display.stats && isClass && (dieSrc !== '' || hitDieMasked)}
        <orc-ability-die>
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
        </orc-ability-die>
      {/if}

      {#if display.badges}
        <orc-ability-emblem>
          <Icon name={category.icon} />
        </orc-ability-emblem>
      {/if}

      {#if display.name}
        <orc-ability-name>
          <h3 class:masked={view.nameMasked}>{view.name}</h3>
          <orc-ability-accent aria-hidden="true"></orc-ability-accent>
        </orc-ability-name>
      {/if}

      {#if display.description && flavor !== '' && (variant !== 'large' || flavor !== note)}<orc-ability-flavor><p>{flavor}</p></orc-ability-flavor>{/if}

      {#if note !== '' && (isClass ? display.description : display.stats)}
        <orc-ability-note
          class:with-dice={noteDice.length > 0}
          class:with-icon={noteIcons.length > 0}
        >
          {#if noteDice.length > 0}
            <orc-ability-note-icons aria-hidden="true">
              {#each noteDice as sides, index (index)}
                <Icon src={hitDieIcon(sides)} />
              {/each}
            </orc-ability-note-icons>
          {:else if noteIcons.length > 0}
            <orc-ability-note-icons aria-hidden="true">
              {#each noteIcons as icon (icon)}
                <Icon name={icon} />
              {/each}
            </orc-ability-note-icons>
          {/if}
          <p class:masked={!isClass && mechanicsMasked}>{note}</p>
        </orc-ability-note>
      {/if}
      <ORCardFooter
        artists={view.artists}
        overlay
      />
      <orc-ability-frame aria-hidden="true"></orc-ability-frame>
    </orc-ability-face>
  </orc-ability-card>
{/snippet}

{#if variant === 'tiny'}
  <ORCardIllustration
    {view}
    kind={category.id}
    {variant}
  >
    {#snippet corners()}
      <Icon name={category.icon} />
      {#if display.stats && isClass && (dieSrc || hitDieMasked)}
        <Icon
          src={dieSrc}
          name={EUiIconName.Hidden}
        />
      {/if}
    {/snippet}
  </ORCardIllustration>
{:else if entity && (variant === 'tooltip' || variant === 'horizontal')}
  <ORCardAbilityPaper
    {entity}
    {view}
    {kind}
    {variant}
  />
{:else}
  {@render portrait()}
{/if}
