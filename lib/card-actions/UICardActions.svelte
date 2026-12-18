<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiCardAction, IUiCardActionIcon, IUiCardActionsOptions } from './types'

  import { EUiButtonIntent } from '../button/types.js'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance } from '../icon/types.js'
  import ORCard from '../orcard/ORCard.svelte'
  import UITooltip from '../tooltip/UITooltip.svelte'
  import { EUiVisualRoot, EUiVisualRootFlags } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { cardActionLayout } from './geometry'
  import { EUiCardActionsAppearance, EUiCardActionsShape } from './types'
  import './card-actions.css'

  let {
    actions,
    label,
    onaction,
    actionArt,
    shape = EUiCardActionsShape.Auto,
    appearance = EUiCardActionsAppearance.Default,
    motion,
    size = '11rem',
  }: IUiCardActionsOptions & { actionArt?: Snippet<[IUiCardAction]> } = $props()

  let activation = $state({ id: '', revision: 0 })

  function activate(id: string): void {
    activation = { id, revision: activation.revision + 1 }
    onaction(id)
  }

  const uid = $props.id()
  const layout = $derived(cardActionLayout(actions.length, shape))
</script>

{#snippet hit(action: IUiCardAction, describedBy?: string)}
  <button
    type="button"
    aria-label={action.label}
    aria-describedby={describedBy || undefined}
    aria-pressed={action.pressed}
    data-card-drag-for={action.dragSource}
    data-hover-label={action.hoverLabel}
    disabled={action.disabled}
    onclick={() => activate(action.id)}
  ></button>
{/snippet}

{#snippet iconView(icon: IUiCardActionIcon)}
  <Icon
    name={icon.name ?? -1}
    src={icon.src ?? ''}
    appearance={icon.appearance ?? EUiIconAppearance.Painted}
    {...icon.sprite === undefined ? {} : { sprite: icon.sprite }}
  />
{/snippet}

{#if actions.length > 0}
  <ui-card-actions
    role="group"
    aria-label={label}
    data-appearance={appearance}
    data-sides={layout.sides}
    data-count={actions.length}
    style:--card-action-size={size}
    style:--card-action-frame={layout.frame}
    style:--card-action-art-width={`${Math.min(58, actions.length === 2 ? 38 : 145 / actions.length)}cqw`}
    style:--card-action-duration={motion?.durationMs === undefined ? undefined : `${Math.max(0, motion.durationMs)}ms`}
  >
    <UIVisualRoot kind={EUiVisualRoot.Face} />
    <UIVisualRoot kind={EUiVisualRoot.Content}>
      {#each actions as action, index (action.id)}
        {@const region = layout.sectors[index]}
        {@const hasArt = actionArt !== undefined || action.card !== undefined || action.icon !== undefined}
        {#if region}
          <ui-card-action-sector
            data-intent={action.intent ?? (index === 0 ? EUiButtonIntent.Commit : EUiButtonIntent.Quiet)}
            data-hover-intent={action.hoverIntent}
            style:--card-action-lift-x={region.direction.x}
            style:--card-action-lift-y={region.direction.y}
            style:left={`${region.bounds.x}%`}
            style:top={`${region.bounds.y}%`}
            style:width={`${region.bounds.width}%`}
            style:height={`${region.bounds.height}%`}
            style:--card-action-x={`${region.center.x}%`}
            style:--card-action-anchor-x={`${region.bounds.x + (region.bounds.width * region.center.x) / 100}cqw`}
            style:--card-action-y={`${region.center.y}%`}
            style:--card-action-clip={region.clip}
          >
            <UIVisualRoot kind={EUiVisualRoot.Face} />
            <UIVisualRoot kind={EUiVisualRoot.Content}>
              <div
                class="card-action-choice"
                inert
                aria-hidden="true"
              >
                {#if actionArt !== undefined}
                  {@render actionArt(action)}
                {:else if action.card}
                  <div
                    class="card-action-card"
                    data-orc-card-flat
                  >
                    <ORCard
                      entity={action.card.entity}
                      variant="small"
                    />
                  </div>
                {:else if action.icon}
                  {#if action.hoverIcon}
                    <span class="card-action-icon-swap">
                      <span class="card-action-icon-rest">{@render iconView(action.icon)}</span>
                      <span class="card-action-icon-hover">{@render iconView(action.hoverIcon)}</span>
                    </span>
                  {:else}
                    {@render iconView(action.icon)}
                  {/if}
                {/if}
                {#if action.showLabel !== false}
                  {#if !hasArt && action.hoverLabel !== undefined && !action.disabled}
                    <span class="card-action-label card-action-label-swap">
                      <span class="card-action-label-rest">{action.label}</span>
                      <span class="card-action-label-hover">{action.hoverLabel}</span>
                    </span>
                  {:else}
                    <span
                      class="card-action-label"
                      class:reveal-label={hasArt}>{action.hoverLabel !== undefined && !action.disabled ? action.hoverLabel : action.label}</span
                    >
                  {/if}
                {/if}
              </div>
            </UIVisualRoot>
            <UIVisualRoot kind={EUiVisualRoot.Overlay}>
              <svg
                class="card-action-edge"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon
                  points={region.outline}
                  vector-effect="non-scaling-stroke"
                />
              </svg>
              {#if activation.id === action.id}
                {#key activation.revision}<span
                    class="card-action-release"
                    aria-hidden="true"
                  ></span>{/key}
              {/if}
            </UIVisualRoot>
            {#if action.tooltip?.text}
              <UITooltip
                text={action.tooltip.text}
                side={action.tooltip.side ?? 0}
                delayMs={action.tooltip.delayMs}
                wrap={1}
              >
                {#snippet children({ describedBy })}{@render hit(action, describedBy)}{/snippet}
              </UITooltip>
            {:else}
              {@render hit(action)}
            {/if}
          </ui-card-action-sector>
        {/if}
      {/each}
    </UIVisualRoot>
    <UIVisualRoot
      kind={EUiVisualRoot.Overlay}
      flags={motion?.pulse === false ? EUiVisualRootFlags.None : EUiVisualRootFlags.Loop}
    >
      <svg
        class="card-action-rim"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        {#if appearance === EUiCardActionsAppearance.Variant1}
          <defs>
            <linearGradient
              id={uid + '-bevel'}
              x1="10%"
              y1="0%"
              x2="85%"
              y2="100%"
            >
              <stop
                offset="0"
                class="bevel-light"
              />
              <stop
                offset="1"
                class="bevel-shadow"
              />
            </linearGradient>
          </defs>
          {#each layout.facets as facet (facet)}
            <polygon
              class="rim-facet"
              points={facet}
              fill={`url(#${uid}-bevel)`}
            />
          {/each}
        {/if}
        <polygon
          class="rim-aura"
          points={layout.outline}
        />
        <polygon
          class="rim-bezel"
          points={layout.outline}
        />
        <polygon
          class="rim-edge"
          points={layout.outline}
        />
        <polygon
          class="rim-inner"
          points={layout.outline}
        />
        <polygon
          class="rim-marks"
          points={layout.outline}
          pathLength="100"
        />
        <path
          class="rim-seams"
          d={layout.seams}
        />
        <g class="rim-orbit">
          <circle
            class="rim-orbit-track"
            cx="50"
            cy="50"
            r="33"
            pathLength="100"
          />
          <circle
            class="rim-orbit-trace"
            cx="50"
            cy="50"
            r="33"
            pathLength="100"
          />
        </g>
        {#each layout.mounts as mount, index (index)}
          <g transform={`translate(${mount.x} ${mount.y}) rotate(${mount.angle})`}>
            {#if appearance === EUiCardActionsAppearance.Variant1}
              <path
                class="rim-setting"
                d="M0-3.2 2.9 1.4 0 2.7-2.9 1.4Z M0-1.4 1.2 1.1 0 1.75-1.2 1.1Z"
                fill-rule="evenodd"
              />
            {:else if appearance === EUiCardActionsAppearance.Variant2}
              <path
                class="rim-guard"
                d="M0-2.8 6.8 1.35 5.6 3.3 2.75 3.3 0 5.65-2.75 3.3-5.6 3.3-6.8 1.35Z"
              />
              <path
                class="rim-guard-inlay"
                d="M-4.45 1.45 0-1.2 4.45 1.45 M-2.1 3.05 0 4.65 2.1 3.05"
              />
            {/if}
            <g
              class="rim-star"
              style:--card-action-star-index={index}
            >
              <path
                class="rim-star-tail"
                d="M0-2.6 0.52-0.52 1.9 0 0.52 0.52 0 2.6-0.52 0.52-1.9 0-0.52-0.52Z"
              />
              <circle
                class="rim-star-core"
                r="0.78"
              />
            </g>
          </g>
        {/each}
        {#if actions.length > 1}<path
            class="rim-joint"
            d="M50 48.4 51.35 50 50 51.6 48.65 50Z"
          />{/if}
        {#if activation.revision > 0}
          {#key activation.revision}<polygon
              class="rim-release"
              points={layout.outline}
              pathLength="100"
            />{/key}
        {/if}
      </svg>
    </UIVisualRoot>
  </ui-card-actions>
{/if}
