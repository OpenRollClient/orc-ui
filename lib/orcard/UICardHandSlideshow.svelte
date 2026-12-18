<script lang="ts">


  import { untrack } from 'svelte'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'

  import { cardHandSlotName, cardHandSlotOffset, cardHandTravelDirection } from './card-hand-layout'
  import { EOrcCardDisplayFlags } from './display'
  import ORCard from './ORCard.svelte'
  import ORCardThumb from './ORCardThumb.svelte'
  import PublicEntryCard from './PublicEntryCard.svelte'
  import './card-hand-slideshow.css'


  import type {ICardPresentation} from './projection'
  interface ICardHandItem {id:string;label:string;subtitle?:string;fallbackImage?:string;entity?:ICardPresentation;profile?:ICardPresentation;loading?:boolean;prefix?:string}
  interface Props {
    cardBack?:string
    variant?:string
    items: readonly ICardHandItem[]
    intervalMs?: number
    autoplay?: 0 | 1
    compact?: 0 | 1
    label?: string
  }

  const DEAL_DURATION_MS = 460
  const DEAL_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'
  const MIN_INTERVAL_MS = 1200

  let { cardBack, items, intervalMs = 3800, autoplay = 1, compact = 0, label = 'Card hand' }: Props = $props()

  let activeIndex = $state(0)
  let pointerPaused = $state<0 | 1>(0)
  let focusPaused = $state<0 | 1>(0)

  const slotNodes: Record<string, HTMLElement> = {}
  const runningAnimations: Record<string, Animation> = {}

  const isPaused = $derived<0 | 1>(pointerPaused === 1 || focusPaused === 1 ? 1 : 0)
  const itemsSignature=$derived(items.map(item=>item.id).join('|'))
  function thumbKindForPrefix(prefix: string | undefined): string {
    if (prefix === 'spells') return 'spell'
    if (prefix === 'creatures' || prefix === 'monsters') return 'creature'
    if (prefix === 'items') return 'item'
    if (prefix === 'classes') return 'class'
    if (prefix === 'races') return 'race'
    if (prefix === 'backgrounds') return 'background'
    return 'trait'
  }

  function registerSlot(itemId: string): (node: HTMLElement) => () => void {
    return (node: HTMLElement): (() => void) => {
      slotNodes[itemId] = node
      return (): void => {
        if (slotNodes[itemId] === node) delete slotNodes[itemId]
        runningAnimations[itemId]?.cancel()
        delete runningAnimations[itemId]
      }
    }
  }

  function cancelDealAnimations(): void {
    for (const id of Object.keys(runningAnimations)) {
      runningAnimations[id]?.cancel()
      delete runningAnimations[id]
    }
  }

  function playDealChoreography(outgoingId: string, incomingId: string, direction: -1 | 1): void {
    cancelDealAnimations()
    const outgoingNode = slotNodes[outgoingId]
    const incomingNode = slotNodes[incomingId]

    if (outgoingNode !== undefined && typeof outgoingNode.animate === 'function') {
      const outAnim = outgoingNode.animate(
        [
          { transform: `translate3d(${direction * 42}px, -10px, 0) rotate(${direction * 6}deg) scale(1.05)`, offset: 0 },
          { transform: `translate3d(${direction * -52}px, -16px, 0) rotate(${direction * -8}deg) scale(1.01)`, offset: 0.36 },
          { transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)', offset: 1 },
        ],
        { duration: DEAL_DURATION_MS, easing: DEAL_EASING, composite: 'add' },
      )
      runningAnimations[outgoingId] = outAnim
      outAnim.onfinish = (): void => {
        if (runningAnimations[outgoingId] === outAnim) delete runningAnimations[outgoingId]
      }
    }

    if (incomingNode !== undefined && typeof incomingNode.animate === 'function') {
      const inAnim = incomingNode.animate(
        [
          { transform: `translate3d(${direction * 46}px, 14px, 0) rotate(${direction * 9}deg) scale(0.92)`, opacity: 0.88, offset: 0 },
          { transform: `translate3d(${direction * -6}px, -10px, 0) rotate(${direction * -1.4}deg) scale(1.028)`, opacity: 1, offset: 0.56 },
          { transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)', opacity: 1, offset: 1 },
        ],
        { duration: DEAL_DURATION_MS, easing: DEAL_EASING, composite: 'add' },
      )
      runningAnimations[incomingId] = inAnim
      inAnim.onfinish = (): void => {
        if (runningAnimations[incomingId] === inAnim) delete runningAnimations[incomingId]
      }
    }
  }

  function dealToIndex(nextIndex: number, explicitDirection?: -1 | 1): void {
    const count = items.length
    if (count <= 1) return
    const normalized = ((nextIndex % count) + count) % count
    const previous = activeIndex
    if (normalized === previous) return
    const direction: -1 | 1 = explicitDirection ?? cardHandTravelDirection(normalized, previous, count)
    const outgoingId = items[previous]?.id ?? ''
    const incomingId = items[normalized]?.id ?? ''
    activeIndex = normalized
    if (outgoingId !== '' && incomingId !== '' && typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => playDealChoreography(outgoingId, incomingId, direction))
    }
  }

  function handleSlotClick(index: number): void {
    if (items.length <= 1) return
    if (index === activeIndex) {
      dealToIndex(activeIndex + 1, 1)
      return
    }
    dealToIndex(index)
  }

  function handlePreviousClick(): void {
    dealToIndex(activeIndex - 1, -1)
  }

  function handleNextClick(): void {
    dealToIndex(activeIndex + 1, 1)
  }

  function handlePointerEnter(): void {
    pointerPaused = 1
  }

  function handlePointerLeave(): void {
    pointerPaused = 0
  }

  function handleFocusIn(): void {
    focusPaused = 1
  }

  function handleFocusOut(event: FocusEvent): void {
    const host = event.currentTarget
    const nextFocus = event.relatedTarget
    if (host instanceof HTMLElement && nextFocus instanceof Node && host.contains(nextFocus)) return
    focusPaused = 0
  }

  $effect(()=>{void itemsSignature;untrack(()=>{cancelDealAnimations();activeIndex=0})})
  $effect(() => {
    if (autoplay !== 1 || items.length <= 1 || isPaused === 1) return
    const delay = Math.max(MIN_INTERVAL_MS, intervalMs)
    const timer = setInterval(() => {
      dealToIndex(activeIndex + 1, 1)
    }, delay)
    return (): void => {
      clearInterval(timer)
    }
  })
</script>

{#if items.length > 0}
  <ui-card-hand-slideshow
    role="region"
    aria-label={label}
    data-compact={compact}
    data-paused={isPaused}
    onpointerenter={handlePointerEnter}
    onpointerleave={handlePointerLeave}
    onfocusin={handleFocusIn}
    onfocusout={handleFocusOut}
  >
    <ui-card-hand-stage>
      {#each items as item, index (item.id)}
        {@const offset = cardHandSlotOffset(index, activeIndex, items.length)}
        {@const slotName = cardHandSlotName(offset)}
        {@const isActive = index === activeIndex ? 1 : 0}

        {@const artworkSrc = item.fallbackImage !== undefined && item.fallbackImage !== '' ? item.fallbackImage : cardBack}
        <ui-card-hand-slot
          data-slot={slotName}
          data-active={isActive}
          {@attach registerSlot(item.id)}
        >
          <ui-card-hand-face>
            {#if item.entity}
              <ORCard
                entity={item.entity}
                variant="card"
                flags={EOrcCardDisplayFlags.NoHoverVfx}
              />
            {:else if item.profile}
              <PublicEntryCard

                profile={item.profile}
                variant="card"
              />
            {:else}
              <ui-card-hand-artwork data-loading={item.loading ? 1 : 0}>
                <img
                  src={artworkSrc}
                  alt={item.label}
                  class="card-hand-artwork-image"
                  decoding="async"
                />
                {#if item.loading && (item.fallbackImage === undefined || item.fallbackImage === '')}
                  <div
                    class="card-hand-thumb-layer"
                    aria-hidden="true"
                  >
                    <ORCardThumb kind={thumbKindForPrefix(item.prefix)} />
                  </div>
                {/if}
                <ui-card-hand-artwork-caption>
                  <span class="card-hand-artwork-title">{item.label}</span>
                  {#if item.subtitle !== undefined && item.subtitle !== ''}
                    <span class="card-hand-artwork-subtitle">{item.subtitle}</span>
                  {/if}
                </ui-card-hand-artwork-caption>
              </ui-card-hand-artwork>
            {/if}
          </ui-card-hand-face>
          <button
            type="button"
            class="card-hand-hit"
            aria-label={isActive === 1 && items.length > 1 ? `${item.label} — show next card` : `Inspect ${item.label}`}
            aria-current={isActive === 1 ? 'true' : undefined}
            tabindex={slotName === 'hidden' ? -1 : 0}
            onclick={() => handleSlotClick(index)}
          ></button>
        </ui-card-hand-slot>
      {/each}
    </ui-card-hand-stage>

    {#if items.length > 1}
      <ui-card-hand-controls>
        <button
          type="button"
          class="card-hand-nav"
          data-dir="prev"
          aria-label="Previous card"
          onclick={handlePreviousClick}
        >
          <Icon
            name={EUiIconName.Chevron}
            appearance={EUiIconAppearance.Plain}
          />
        </button>

        <ui-card-hand-pips
          role="tablist"
          aria-label="Cards in hand"
        >
          {#each items as item, index (item.id)}
            <button
              type="button"
              class="card-hand-pip"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={item.label}
              data-active={index === activeIndex ? 1 : 0}
              onclick={() => dealToIndex(index)}
            ></button>
          {/each}
        </ui-card-hand-pips>

        <button
          type="button"
          class="card-hand-nav"
          data-dir="next"
          aria-label="Next card"
          onclick={handleNextClick}
        >
          <Icon
            name={EUiIconName.Chevron}
            appearance={EUiIconAppearance.Plain}
          />
        </button>
      </ui-card-hand-controls>
    {/if}
  </ui-card-hand-slideshow>
{/if}
