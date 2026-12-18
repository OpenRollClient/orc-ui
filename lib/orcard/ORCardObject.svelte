<script lang="ts">
  import type {ICardPresentation} from "./projection"

  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import MediaBackground from '../MediaBackground.svelte'

  import type {ICardFactMark, ICardNotationPart} from './projection'
  import {hitDieIcon,objectActionAsset,objectMarkAsset} from './assets'
  import { cardDisplay } from './display'
  import { fitCardTitle } from './fit-card-title'

  import ORCardFooter from './ORCardFooter.svelte'
  import ORCardIllustration from './ORCardIllustration.svelte'
  import ORCardNotation from './ORCardNotation.svelte'
  import ORCardPaperSurface from './ORCardPaperSurface.svelte'
  import { overflowFade } from './overflow-fade'
  import './object.css'
  import './object-paper.css'
  import './overflow-fade.css'
  import { EOrcRevealFlags } from './reveal'

  interface Props {
    entity: ICardPresentation | undefined
    kind?: 'item' | 'ability'
    publishedSchool?: string
    view: IOrcCardView
    variant?: string
  }
  let { entity, kind, view, publishedSchool = '', variant = 'card' }: Props = $props()
  const display = cardDisplay()
  const paper = $derived(variant === 'tooltip' || variant === 'horizontal')

  const item = $derived((kind ?? entity?.kind) === 'item')
  const facts = $derived(entity?.facts)
  const mechanics = $derived(view.has(EOrcRevealFlags.Mechanics))
  const identity = $derived(view.has(item ? EOrcRevealFlags.ItemType : EOrcRevealFlags.SourceType))
  const price = $derived(view.has(EOrcRevealFlags.Price))
  const hiddenMark = $derived({ key: 'hidden', label: view.runic('unknown', 71) })
  const hiddenParts: readonly ICardNotationPart[] = $derived([{ text: view.runic('xxx', 72), sides: 0 }])
  const parts = $derived(mechanics && facts ? facts.notation : hiddenParts)
  const defense = $derived(mechanics && facts ? facts.defense : '')
  const simple = $derived(parts.length === 1 && (parts[0]?.sides ?? 0) > 0)
  const palette = $derived(
    item ? (identity ? (facts?.rarity?.key ?? 'common') : 'unidentified') : view.has(EOrcRevealFlags.School) ? (facts?.school?.key ?? (publishedSchool || 'common')) : 'unidentified',
  )
  const marks: readonly ICardFactMark[] = $derived.by(() => {
    if (!facts) return publishedSchool && view.has(EOrcRevealFlags.School) ? [{ key: publishedSchool, label: publishedSchool }] : [hiddenMark]
    const result: ICardFactMark[] = identity ? [...facts.effects] : [hiddenMark]
    if (facts.equipment !== null) result.push(view.has(EOrcRevealFlags.Slots) && identity ? facts.equipment : hiddenMark)
    if (facts.shape !== null) result.push(view.has(EOrcRevealFlags.Range) ? facts.shape : hiddenMark)
    if (facts.school !== null) result.push(view.has(EOrcRevealFlags.School) ? facts.school : hiddenMark)
    return result
  })
  const tinyIcons = $derived.by(() => {
    const readout = defense ? objectMarkAsset('defense') : simple ? hitDieIcon(parts[0]?.sides ?? 0) : ''
    const icons = marks.map(mark => objectMarkAsset(mark.key))
    if (display.stats && readout) icons.unshift(readout)
    return [...new Set(icons)].slice(0, 4)
  })
  const description = $derived(view.desc.obscured ? [{ text: view.desc.text, notation: [] }] : (entity?.description ?? [{text:view.desc.text,notation:[]}]))
  const flavor = $derived(view.flavor)
  const counter = $derived(facts?.counter ?? null)
</script>

{#if variant === 'tiny'}
  <ORCardIllustration
    {view}
    kind={item ? 'item' : 'spell'}
    {variant}
  >
    {#snippet corners()}
      {#each tinyIcons as src (src)}
        <Icon {src} />
      {:else}
        <Icon name={item ? EUiIconName.ItemGeneric : EUiIconName.Spells} />
      {/each}
    {/snippet}
  </ORCardIllustration>
{:else}
  <orc-object-card
    data-card-drag-face
    data-kind={kind ?? entity?.kind}
    data-palette={palette}
    data-full-art={display.fullArt ? '' : undefined}
    data-variant={variant}
    data-orc-card-flat={variant === 'tooltip' ? '' : undefined}
  >
    <orc-object-face
      {@attach display.hover}
      role="group"
      aria-label={display.name ? view.name : undefined}
      style:--object-mark-count={marks.length}
    >
      <orc-object-art
        ><MediaBackground
          image={view.image}
          alt={display.name ? view.name : ''}
          eager={variant === 'large'}
        /></orc-object-art
      >
      <orc-object-shade aria-hidden="true"></orc-object-shade>
      {#if paper && !display.fullArt}<orc-object-paper><ORCardPaperSurface height={variant === 'tooltip' ? 40 : 48} /></orc-object-paper>{/if}
      {#if display.stats && (parts.length > 0 || defense !== '')}
        <orc-object-readout
          class:simple
          class:defense={defense !== ''}
        >
          <orc-object-tab-row>
            <orc-object-tab>
              {#if defense !== ''}<strong>{defense}</strong>
              {:else if simple}<strong>{parts[0]?.text}</strong>
              {:else}<ORCardNotation
                  {parts}
                  mode="tab"
                />{/if}
            </orc-object-tab>
            {#if simple || defense !== ''}
              <orc-object-cut-icon>
                {#if defense !== ''}<Icon src={objectMarkAsset('defense')} />
                {:else}<ORCardNotation
                    {parts}
                    mode="cut"
                  />{/if}
              </orc-object-cut-icon>
            {/if}
          </orc-object-tab-row>
          {#if !facts || facts.range !== ''}<small class:masked={!view.has(EOrcRevealFlags.Range)}>{view.has(EOrcRevealFlags.Range) ? facts?.range : view.runic('range', 73)}</small>{/if}
        </orc-object-readout>
      {/if}
      {#if display.badges}
        <orc-object-marks>
          {#each marks as mark, index (index)}
            <orc-object-mark>
              <Icon
                src={objectMarkAsset(mark.key)}
                label={mark.key === 'hidden' ? 'Concealed' : mark.label}
              />
              <span class:masked={mark.key === 'hidden'}>{mark.label}</span>
            </orc-object-mark>
          {/each}
        </orc-object-marks>
      {/if}
      {#if display.name}
        <orc-object-name
          ><h3
            use:fitCardTitle
            class:masked={view.nameMasked}
          >
            {view.name}
          </h3></orc-object-name
        >
        <orc-object-accent aria-hidden="true"></orc-object-accent>
      {/if}
      {#if display.stats && counter !== null}
        <orc-object-counter
          data-placement={counter.placement}
          class:masked={!mechanics}
        >
          {#if !mechanics}<strong>{view.runic('xx', 77)}</strong>
          {:else if counter.notation.length > 0}<ORCardNotation
              parts={counter.notation}
              mode="counter"
            />
          {:else}<strong>{counter.maximum === '' ? counter.value : `${counter.value} / ${counter.maximum}`}</strong>{/if}
          <small>{mechanics ? counter.label : view.runic('units', 78)}</small>
        </orc-object-counter>
      {/if}
      {#if display.stats}
        <orc-object-tags>
          {#each facts?.handling ?? [] as handling, index (index)}<orc-object-handling class:masked={!mechanics}
              ><span>{mechanics ? handling : view.runic('handling', 80 + index)}</span></orc-object-handling
            >{/each}
          {#if facts?.action}
            <orc-object-action class:masked={!view.has(EOrcRevealFlags.ActionCost)}>
              <orc-object-action-icons
                data-action={view.has(EOrcRevealFlags.ActionCost) ? facts.action.key : 'hidden'}
                data-symbol={view.has(EOrcRevealFlags.ActionCost) ? objectActionAsset(facts.action.key) : objectMarkAsset('hidden')}
              >
                {#if view.has(EOrcRevealFlags.ActionCost)}
                  {#each [0, 1, 2].slice(0, facts.action.count > 3 ? 1 : Math.max(1, facts.action.count)) as index (index)}<Icon src={objectActionAsset(facts.action.key)} />{/each}
                  {#if facts.action.key === 'bonus'}<orc-object-action-add><Icon src={objectMarkAsset('add')} /></orc-object-action-add>{/if}
                {:else}<Icon src={objectMarkAsset('hidden')} />{/if}
              </orc-object-action-icons>
              <span>{view.has(EOrcRevealFlags.ActionCost) ? facts.action.label : view.runic('action', 85)}</span>
            </orc-object-action>
          {/if}
        </orc-object-tags>
      {/if}
      {#if display.description}
        <orc-object-body use:overflowFade>
          <orc-object-description class:masked={view.desc.obscured}>
            <p use:overflowFade>
              {#each description as span, index (index)}{#if span.notation.length > 0}<ORCardNotation
                    parts={span.notation}
                    mode="description"
                  />{:else}{span.text}{/if}{/each}
            </p>
          </orc-object-description>
          {#if flavor !== '' && (!paper || flavor !== view.desc.text)}<orc-object-flavor><p use:overflowFade>{flavor}</p></orc-object-flavor>{/if}
        </orc-object-body>
      {/if}
      {#if item}
        {#if display.stats}
          <orc-object-commerce>
            <orc-object-category class:masked={!identity}
              >{identity ? facts?.category : view.runic('category', 86)} · <span>{identity ? facts?.rarity?.label : view.runic('rarity', 87)}</span></orc-object-category
            >
            <orc-object-values class:masked={!price}>
              <Icon src={objectMarkAsset(price ? 'money' : 'hidden')} /><strong>{price ? facts?.price : view.runic('xx', 88)} <small>{price ? facts?.currency : ''}</small></strong>
              <span>·</span><Icon src={objectMarkAsset(price ? 'weight' : 'hidden')} /><strong>{price ? facts?.weight : view.runic('xx', 89)} <small>{price ? facts?.weightUnit : ''}</small></strong>
            </orc-object-values>
          </orc-object-commerce>
        {/if}
      {/if}
      <ORCardFooter
        artists={view.artists}
        overlay
      />
      <orc-object-frame aria-hidden="true"></orc-object-frame>
    </orc-object-face>
  </orc-object-card>
{/if}
