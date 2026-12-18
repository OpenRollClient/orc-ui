<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { UiIconAppearance, UiIconName } from '../icon/types.js'

  import type { IUiTalentHexOption, UiTalentBubbleShape, UiTalentBubbleState, UiTalentBubbleTier, UiTalentBubbleUsage, UiTalentBubbleVariant, UiTalentNameplateTone } from './types'

  import { Flags } from '@openrollclient/flags'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import { EUiVisualRoot, EUiVisualRootFlags } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { buildBubbleGeometry, buildHexOptionSlots } from './geometry'
  import {
    EUiTalentBubbleFlags,
    EUiTalentBubbleShape,
    EUiTalentBubbleState,
    EUiTalentBubbleTier,
    EUiTalentBubbleUsage,
    EUiTalentBubbleVariant,
    EUiTalentNameplateTone,
    TALENT_BUBBLE_TIER_SIZES,
  } from './types'
  import UITalentNameplate from './UITalentNameplate.svelte'
  import './talent-bubble.css'

  interface Props {
    variant?: UiTalentBubbleVariant
    shape?: UiTalentBubbleShape
    tier?: UiTalentBubbleTier
    usage?: UiTalentBubbleUsage
    state?: UiTalentBubbleState
    flags?: number
    /** Exact pixel size override for procedural zoom/projection scaling. */
    size?: number
    icon?: UiIconName
    iconAppearance?: UiIconAppearance
    imageSrc?: string
    imageAlt?: string
    portrait?: 0 | 1
    pressed?: 0 | 1
    disabled?: 0 | 1
    label?: string
    tag?: string
    nameplateTone?: UiTalentNameplateTone
    showNameplate?: 0 | 1
    nameplateVisible?: 0 | 1
    options?: readonly IUiTalentHexOption[]
    selectedOptionId?: string
    ariaLabel?: string
    onclick?: (event: MouseEvent) => void
    onToggle?: (nextPressed: 0 | 1) => void
    onSelectOption?: (optionId: string, option: IUiTalentHexOption) => void
    children?: Snippet
    nameplate?: Snippet
  }

  let {
    variant = EUiTalentBubbleVariant.Astrolabe,
    shape,
    tier = EUiTalentBubbleTier.Major,
    usage = EUiTalentBubbleUsage.Standard,
    state = EUiTalentBubbleState.Default,
    flags = EUiTalentBubbleFlags.None,
    size = 0,
    icon,
    iconAppearance = EUiIconAppearance.Painted,
    imageSrc = '',
    imageAlt = '',
    portrait = 0,
    pressed = 0,
    disabled = 0,
    label = '',
    tag = '',
    nameplateTone,
    showNameplate = 0,
    nameplateVisible = 1,
    options = [],
    selectedOptionId = '',
    ariaLabel = '',
    onclick,
    onToggle,
    onSelectOption,
    children,
    nameplate,
  }: Props = $props()

  const uid = $props.id()

  const resolvedShape = $derived<UiTalentBubbleShape>(shape !== undefined ? shape : usage === EUiTalentBubbleUsage.HexOptions ? EUiTalentBubbleShape.Hex : EUiTalentBubbleShape.Medallion)
  const resolvedSize = $derived(size > 0 ? size : TALENT_BUBBLE_TIER_SIZES[tier])
  const geometry = $derived(buildBubbleGeometry(resolvedShape))
  const hexSlots = $derived(usage === EUiTalentBubbleUsage.HexOptions ? buildHexOptionSlots(options.length) : [])
  const hasBottomPip = $derived(hexSlots.some(slot => slot.isBottom === 1) ? 1 : 0)

  const isLocked = $derived(state === EUiTalentBubbleState.Locked ? 1 : 0)
  const isDisabled = $derived(disabled === 1 || isLocked === 1 ? 1 : 0)
  const isPortrait = $derived(portrait === 1 || Flags.has(flags, EUiTalentBubbleFlags.Portrait) ? 1 : 0)
  const isMuted = $derived(Flags.has(flags, EUiTalentBubbleFlags.Muted) ? 1 : 0)
  const isBreathing = $derived(
    (Flags.has(flags, EUiTalentBubbleFlags.Breathing) ||
      usage === EUiTalentBubbleUsage.Optional ||
      state === EUiTalentBubbleState.Selected ||
      (usage === EUiTalentBubbleUsage.Toggle && pressed === 1)) &&
      isLocked === 0
      ? 1
      : 0,
  )

  const activeHexIndex = $derived.by(() => {
    if (options.length === 0) return -1
    if (selectedOptionId !== '') {
      const matched = options.findIndex(option => option.id === selectedOptionId)
      if (matched >= 0) return matched
    }
    const preselected = options.findIndex(option => option.selected === 1)
    return preselected >= 0 ? preselected : 0
  })

  const activeHexOption = $derived(activeHexIndex >= 0 ? options[activeHexIndex] : undefined)
  const activeHexSlot = $derived(activeHexIndex >= 0 ? hexSlots[activeHexIndex] : undefined)

  const displayIcon = $derived<UiIconName | undefined>(usage === EUiTalentBubbleUsage.HexOptions && activeHexOption?.icon !== undefined ? activeHexOption.icon : icon)

  const isToggleOn = $derived(usage === EUiTalentBubbleUsage.Toggle && pressed === 1 ? 1 : 0)
  const effectiveState = $derived<UiTalentBubbleState>(isLocked === 1 ? EUiTalentBubbleState.Locked : isToggleOn === 1 && state === EUiTalentBubbleState.Default ? EUiTalentBubbleState.Active : state)

  const resolvedNameplateTone = $derived<UiTalentNameplateTone>(
    nameplateTone !== undefined
      ? nameplateTone
      : usage === EUiTalentBubbleUsage.Required
        ? EUiTalentNameplateTone.Required
        : usage === EUiTalentBubbleUsage.Optional
          ? EUiTalentNameplateTone.Optional
          : isToggleOn === 1 || usage === EUiTalentBubbleUsage.HexOptions || effectiveState === EUiTalentBubbleState.Active
            ? EUiTalentNameplateTone.Arcane
            : EUiTalentNameplateTone.Neutral,
  )

  const hasNameplate = $derived(nameplate !== undefined || ((showNameplate === 1 || Flags.has(flags, EUiTalentBubbleFlags.ShowNameplate)) && label !== '') ? 1 : 0)

  const isInteractive = $derived(
    onclick !== undefined || onToggle !== undefined || onSelectOption !== undefined || usage === EUiTalentBubbleUsage.Toggle || (usage === EUiTalentBubbleUsage.HexOptions && options.length > 0)
      ? 1
      : 0,
  )

  const accessibleName = $derived(ariaLabel !== '' ? ariaLabel : label !== '' ? (activeHexOption !== undefined ? `${label}: ${activeHexOption.label}` : label) : 'Talent node')

  function handlePrimaryClick(event: MouseEvent): void {
    if (isDisabled === 1) return
    if (usage === EUiTalentBubbleUsage.Toggle) {
      const next: 0 | 1 = pressed === 1 ? 0 : 1
      onToggle?.(next)
    } else if (usage === EUiTalentBubbleUsage.HexOptions && options.length > 0) {
      const nextIndex = activeHexIndex >= 0 ? (activeHexIndex + 1) % options.length : 0
      const nextOption = options[nextIndex]
      if (nextOption !== undefined) onSelectOption?.(nextOption.id, nextOption)
    }
    onclick?.(event)
  }

  function handleOptionClick(option: IUiTalentHexOption, event: MouseEvent): void {
    event.stopPropagation()
    if (isDisabled === 1) return
    onSelectOption?.(option.id, option)
  }
</script>

<ui-talent-bubble
  data-variant={variant}
  data-shape={resolvedShape}
  data-tier={tier}
  data-usage={usage}
  data-state={effectiveState}
  data-pressed={isToggleOn}
  data-locked={isLocked}
  data-disabled={isDisabled}
  data-portrait={isPortrait}
  data-muted={isMuted}
  data-interactive={isInteractive}
  data-has-bottom-pip={hasBottomPip}
  style:--talent-bubble-size={`${resolvedSize}px`}
  style:--talent-bubble-clip={geometry.clipPath}
  style:--talent-bubble-inner-clip={geometry.innerClipPath}
>
  <UIVisualRoot kind={EUiVisualRoot.Face}>
    <svg
      class="talent-face-svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={`${uid}-well`}
          cx="50%"
          cy="34%"
          r="66%"
        >
          <stop
            offset="0%"
            class="well-stop-top"
          />
          <stop
            offset="58%"
            class="well-stop-mid"
          />
          <stop
            offset="100%"
            class="well-stop-edge"
          />
        </radialGradient>
        <linearGradient
          id={`${uid}-prism`}
          x1="12%"
          y1="6%"
          x2="88%"
          y2="94%"
        >
          <stop
            offset="0%"
            class="prism-stop-light"
          />
          <stop
            offset="48%"
            class="prism-stop-mid"
          />
          <stop
            offset="100%"
            class="prism-stop-dark"
          />
        </linearGradient>
      </defs>

      {#if geometry.isCircle === 1}
        <circle
          class="frame-aura"
          cx="50"
          cy="50"
          r={geometry.outerRadius}
        />
        <circle
          class="frame-base"
          cx="50"
          cy="50"
          r={geometry.outerRadius}
        />
      {:else}
        <polygon
          class="frame-aura"
          points={geometry.outerPoints}
        />
        <polygon
          class="frame-base"
          points={geometry.outerPoints}
        />
      {/if}

      {#if variant === EUiTalentBubbleVariant.Forged || variant === EUiTalentBubbleVariant.Prism}
        <g class="frame-facets">
          {#each geometry.facets as facet, index (index)}
            <polygon
              class="frame-facet"
              data-shade={facet.shade}
              points={facet.points}
              fill={variant === EUiTalentBubbleVariant.Prism ? `url(#${uid}-prism)` : undefined}
            />
          {/each}
        </g>
      {/if}

      {#if geometry.isCircle === 1}
        <circle
          class="frame-well"
          cx="50"
          cy="50"
          r={geometry.innerRadius}
          fill={`url(#${uid}-well)`}
        />
      {:else}
        <polygon
          class="frame-well"
          points={geometry.innerPoints}
          fill={`url(#${uid}-well)`}
        />
      {/if}
    </svg>
    <ui-talent-bubble-sheen aria-hidden="true"></ui-talent-bubble-sheen>
  </UIVisualRoot>

  {#if isInteractive === 1}
    <button
      type="button"
      class="talent-bubble-hit"
      aria-label={accessibleName}
      aria-pressed={usage === EUiTalentBubbleUsage.Toggle ? pressed === 1 : undefined}
      disabled={isDisabled === 1}
      onclick={handlePrimaryClick}
    ></button>
  {/if}

  <UIVisualRoot kind={EUiVisualRoot.Content}>
    <ui-talent-bubble-sigil data-portrait={isPortrait}>
      {#if children}
        {@render children()}
      {:else if imageSrc !== ''}
        <img
          src={imageSrc}
          alt={imageAlt}
          class="talent-sigil-image"
          decoding="async"
        />
      {:else if displayIcon !== undefined}
        <Icon
          name={displayIcon}
          appearance={iconAppearance}
        />
      {/if}
    </ui-talent-bubble-sigil>
  </UIVisualRoot>

  <UIVisualRoot
    kind={EUiVisualRoot.Overlay}
    flags={isBreathing === 1 ? EUiVisualRootFlags.Loop : EUiVisualRootFlags.None}
  >
    <svg
      class="talent-overlay-svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      {#if usage === EUiTalentBubbleUsage.Optional}
        <g class="usage-filigree">
          {#each geometry.filigreeArcs as arc, index (index)}
            <path
              class="filigree-arc"
              d={arc}
            />
          {/each}
        </g>
      {/if}

      {#if geometry.isCircle === 1}
        {#if usage === EUiTalentBubbleUsage.Required}
          <circle
            class="required-collar"
            cx="50"
            cy="50"
            r={geometry.outerRadius + 2.4}
          />
        {/if}
        <circle
          class="rim-outer"
          cx="50"
          cy="50"
          r={geometry.outerRadius}
        />
        <circle
          class="rim-bezel"
          cx="50"
          cy="50"
          r={geometry.bezelRadius}
        />
        <circle
          class="rim-inner"
          cx="50"
          cy="50"
          r={geometry.innerRadius}
        />
      {:else}
        {#if usage === EUiTalentBubbleUsage.Required}
          <polygon
            class="required-collar"
            points={geometry.outerPoints}
          />
        {/if}
        <polygon
          class="rim-outer"
          points={geometry.outerPoints}
        />
        <polygon
          class="rim-bezel"
          points={geometry.bezelPoints}
        />
        <polygon
          class="rim-inner"
          points={geometry.innerPoints}
        />
      {/if}

      {#if variant === EUiTalentBubbleVariant.Astrolabe}
        <circle
          class="astrolabe-orbit"
          cx="50"
          cy="50"
          r={geometry.bezelRadius - 0.6}
          pathLength="100"
        />
        <g class="astrolabe-ticks">
          {#each geometry.ticks as tick, index (index)}
            <line
              class="astrolabe-tick"
              data-major={tick.major}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
            />
          {/each}
        </g>
      {/if}

      {#each geometry.mounts as mount, index (index)}
        <g
          class="rim-mount"
          data-cardinal={mount.cardinal}
          transform={`translate(${mount.x} ${mount.y}) rotate(${mount.angle})`}
        >
          {#if variant === EUiTalentBubbleVariant.Astrolabe}
            {#if mount.cardinal === 1}
              <path
                class="mount-finial"
                d="M0-3.2 1.8 0 0 3.2-1.8 0Z"
              />
              <circle
                class="mount-core"
                r="0.72"
              />
            {:else}
              <circle
                class="mount-dot"
                r="0.85"
              />
            {/if}
          {:else if variant === EUiTalentBubbleVariant.Forged}
            <circle
              class="mount-rivet-socket"
              r="1.9"
            />
            <circle
              class="mount-rivet-head"
              r="1.05"
            />
          {:else}
            <path
              class="mount-spark"
              d="M0-2.9 0.68-0.68 2.4 0 0.68 0.68 0 2.9-0.68 0.68-2.4 0-0.68-0.68Z"
            />
            <circle
              class="mount-core"
              r="0.78"
            />
          {/if}
        </g>
      {/each}

      {#if usage === EUiTalentBubbleUsage.HexOptions && activeHexSlot !== undefined}
        <path
          class="hex-active-edge"
          d={activeHexSlot.segmentPath}
        />
      {/if}
    </svg>

    {#if usage === EUiTalentBubbleUsage.Required}
      <ui-talent-bubble-crown aria-hidden="true">
        <svg
          viewBox="0 0 24 14"
          aria-hidden="true"
        >
          <path
            class="crown-outline"
            d="M12 1 L17.5 7 L12 13 L6.5 7 Z M2.5 8.5 L6.5 5.5 L8.2 9.5 Z M21.5 8.5 L17.5 5.5 L15.8 9.5 Z"
          />
          <path
            class="crown-body"
            d="M12 1 L17.5 7 L12 13 L6.5 7 Z M2.5 8.5 L6.5 5.5 L8.2 9.5 Z M21.5 8.5 L17.5 5.5 L15.8 9.5 Z"
          />
          <path
            class="crown-core"
            d="M12 3.8 L14.5 7 L12 10.2 L9.5 7 Z"
          />
        </svg>
      </ui-talent-bubble-crown>
    {/if}

    {#if usage === EUiTalentBubbleUsage.Toggle}
      <ui-talent-bubble-toggle-pip
        data-on={isToggleOn}
        aria-hidden="true"
      ></ui-talent-bubble-toggle-pip>
    {/if}

    {#if isLocked === 1}
      <ui-talent-bubble-lock aria-hidden="true">
        <Icon
          name={EUiIconName.Locked}
          appearance={EUiIconAppearance.Plain}
        />
      </ui-talent-bubble-lock>
    {/if}
  </UIVisualRoot>

  {#if usage === EUiTalentBubbleUsage.HexOptions && options.length > 0}
    <ui-talent-hex-options
      role="group"
      aria-label={label !== '' ? `${label} options` : 'Hex options'}
    >
      {#each options.slice(0, 6) as option, index (option.id)}
        {@const slot = hexSlots[index]}
        {#if slot !== undefined}
          {@const isSelected = index === activeHexIndex ? 1 : 0}
          <ui-talent-pip
            data-selected={isSelected}
            style:left={`${slot.x}%`}
            style:top={`${slot.y}%`}
          >
            <button
              type="button"
              aria-label={option.label}
              aria-pressed={isSelected === 1}
              title={option.label}
              disabled={isDisabled === 1}
              onclick={event => handleOptionClick(option, event)}
            >
              {#if option.icon !== undefined}
                <Icon
                  name={option.icon}
                  appearance={EUiIconAppearance.Plain}
                />
              {:else}
                <span
                  class="talent-pip-dot"
                  aria-hidden="true"
                ></span>
              {/if}
            </button>
          </ui-talent-pip>
        {/if}
      {/each}
    </ui-talent-hex-options>
  {/if}

  {#if hasNameplate === 1}
    <ui-talent-bubble-anchor
      data-nameplate-visible={nameplateVisible}
      aria-hidden={nameplateVisible === 0 ? 'true' : undefined}
    >
      {#if nameplate}
        {@render nameplate()}
      {:else}
        <UITalentNameplate
          {label}
          {tag}
          {tier}
          tone={resolvedNameplateTone}
          state={effectiveState}
        />
      {/if}
    </ui-talent-bubble-anchor>
  {/if}
</ui-talent-bubble>
