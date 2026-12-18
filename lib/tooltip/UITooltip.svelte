<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiTooltipDescription } from './description'
  import type { UiTooltipContent } from './types'

  import { provideTooltipDescription } from './description'
  import { tooltipLayer } from './tooltip-layer'
  import { EUiTooltipContent, EUiTooltipSide } from './types'
  import './tooltip.css'
  import './tooltip-anchor.css'
  import './tooltip-layer.css'

  interface IUITooltipOptions {
    text?: string
    side?: number
    /** 1 = multi-line tip (wraps at the tip's max width). */
    wrap?: number
    content?: UiTooltipContent
    /** Milliseconds of pointer interest before the tip appears. */
    delayMs?: number | undefined
    /** Milliseconds the tip takes to fade in and out. */
    fadeMs?: number | undefined
    /** Rich tip content; wins over `text` when present. */
    tip?: Snippet | undefined
    children: Snippet<[IUiTooltipDescription]>
  }

  let { text = '', side = EUiTooltipSide.Top, wrap = 0, content = EUiTooltipContent.Text, delayMs = 280, fadeMs = 140, tip, children }: IUITooltipOptions = $props()
  const id = $props.id()
  const description: IUiTooltipDescription = {
    get describedBy(): string {
      return tip !== undefined || text !== '' ? id : ''
    },
  }
  provideTooltipDescription(description)
</script>

<ui-tooltip
  data-side={side}
  data-content={content}
  style="--ui-tooltip-delay-ms:{delayMs}ms; --ui-tooltip-fade-ms:{fadeMs}ms"
>
  {@render children(description)}
  {#if tip}
    <ui-tooltip-tip
      use:tooltipLayer
      {id}
      role="tooltip"
      data-wrap={wrap}>{@render tip()}</ui-tooltip-tip
    >
  {:else if text !== ''}
    <ui-tooltip-tip
      use:tooltipLayer
      {id}
      role="tooltip"
      data-wrap={wrap}>{text}</ui-tooltip-tip
    >
  {/if}
</ui-tooltip>
