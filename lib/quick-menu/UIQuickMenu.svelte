<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { TransitionConfig } from 'svelte/transition'

  const ORC_INPUT_CHROME = 'chrome'
  import { pushDismissLayer } from '../parts/dismiss.js'
  import { setSurfaceVisibility, surfacePresence, UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from '../visual-root/surface-motion.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'
  import { EUiWindowFlags, EUiWindowMotion } from '../window/types.js'
  import UIWindow from '../window/UIWindow.svelte'

  import { quickMenuVisualItems } from './quick-menu-motion.js'
  import { EUiQuickMenuMotion, EUiQuickMenuOutside } from './types'
  import './quick-menu.css'

  interface Props {
    id: string
    label: string
    title?: string
    closeLabel: string
    closeTip?: string
    open: boolean
    prepared?: boolean
    focusOnOpen?: boolean
    width?: string
    height?: string
    maxWidth?: string
    maxHeight?: string
    showMotion?: number
    hideMotion?: number
    showDurationMs?: number
    hideDurationMs?: number
    origin?: string
    outside?: number
    header?: Snippet
    headerActions?: Snippet
    footer?: Snippet
    onDismiss: () => void
    children: Snippet
  }

  let {
    id,
    label,
    title = label,
    closeLabel,
    closeTip = closeLabel,
    open,
    prepared = false,
    focusOnOpen = false,
    width = '18rem',
    height = 'auto',
    maxWidth = 'calc(100dvw - 2 * var(--hud-edge, 1rem))',
    maxHeight = '100%',
    showMotion = EUiQuickMenuMotion.Fade,
    hideMotion = EUiQuickMenuMotion.Fade,
    showDurationMs = UI_SURFACE_ENTER_MS,
    hideDurationMs = UI_SURFACE_EXIT_MS,
    origin = 'top left',
    outside = EUiQuickMenuOutside.Dismiss,
    header,
    headerActions,
    footer,
    onDismiss,
    children,
  }: Props = $props()

  let panel = $state<HTMLElement>()

  function dismiss(): void {
    if (open && panel?.inert === false) onDismiss()
  }

  $effect(() => {
    const current = panel
    if (!focusOnOpen || !open || current === undefined) return
    const previous = document.activeElement
    current.focus({ preventScroll: true })
    return (): void => {
      if (previous instanceof HTMLElement && previous.isConnected && current.contains(document.activeElement)) previous.focus({ preventScroll: true })
    }
  })

  let releaseDismiss: (() => void) | undefined

  function syncDismiss(visible: boolean): void {
    releaseDismiss?.()
    releaseDismiss = visible ? pushDismissLayer(dismiss) : undefined
  }

  let visited = $state(false)
  $effect(() => {
    if (open) visited = true
  })
  const presence = $derived({
    isVisible: open,
    enterMs: showMotion === EUiQuickMenuMotion.None ? 0 : showDurationMs,
    exitMs: hideMotion === EUiQuickMenuMotion.None ? 0 : hideDurationMs,
    enterScale: showMotion === EUiQuickMenuMotion.Grow ? 0.12 : 1,
    exitScale: hideMotion === EUiQuickMenuMotion.Grow ? 0.12 : 1,
    visualItems: quickMenuVisualItems,
    maxVisualItems: 64,
    onVisibility: syncDismiss,
  })

  function lifecycle(node: HTMLElement, visible: boolean): () => TransitionConfig {
    return () => {
      const duration = setSurfaceVisibility(node, visible && open)
      return { duration: visible ? 0 : duration }
    }
  }

  function retireScrim(_node: HTMLElement): TransitionConfig {
    return { duration: 0 }
  }
</script>

{#if open && outside === EUiQuickMenuOutside.Dismiss}
  <button
    type="button"
    class="quick-menu-scrim"
    aria-label={closeLabel}
    data-orc-input={ORC_INPUT_CHROME}
    onclick={dismiss}
    out:retireScrim|global
  ></button>
{/if}
{#if open || visited || prepared}
  <ui-quick-menu
    bind:this={panel}
    {id}
    role="region"
    aria-label={label}
    tabindex="-1"
    aria-hidden={!open}
    inert={open ? undefined : true}
    data-orc-input={ORC_INPUT_CHROME}
    style:width
    style:height
    style:max-width={maxWidth}
    style:max-height={maxHeight}
    style:transform-origin={origin}
    use:surfacePresence={presence}
    in:lifecycle|global={true}
    out:lifecycle|global={false}
  >
    <UIVisualRoot kind={EUiVisualRoot.Face} />
    <UIVisualRoot kind={EUiVisualRoot.Overlay} />
    <UIWindow
      flags={EUiWindowFlags.Fill | EUiWindowFlags.Static}
      motion={EUiWindowMotion.None}
      {title}
      {closeLabel}
      {closeTip}
      {...headerActions === undefined ? {} : { headerActions }}
      dismissOnEscape={false}
      {...header === undefined ? { onDismiss: dismiss } : { header }}
      {...footer === undefined ? {} : { footer }}
    >
      {@render children()}
    </UIWindow>
  </ui-quick-menu>
{/if}
