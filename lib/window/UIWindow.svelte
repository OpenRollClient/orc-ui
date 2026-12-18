<script
  lang="ts"
  generics="T"
>
  import type { Snippet } from 'svelte'
  import type { TransitionConfig } from 'svelte/transition'

  import type { IUiWindowIdentity } from './types.js'

  import { windowHost, EPopoutStatus } from '../host.js'
  import { untrack } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { EUiIconName } from '../icon/types.js'
  import { pushDismissLayer } from '../parts/dismiss.js'
  import { EUiVeilFlags } from '../parts/types.js'
  import UIVeil from '../parts/UIVeil.svelte'
  import { surfaceFade, UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from '../visual-root/surface-motion.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { setUiWindowContext } from './context.js'
  import { EUiTabStripFlags, EUiWindowFlags, EUiWindowMotion } from './types.js'
  import UIWindowAction from './UIWindowAction.svelte'
  import UIWindowContent from './UIWindowContent.svelte'
  import UIWindowFooter from './UIWindowFooter.svelte'
  import UIWindowHeader from './UIWindowHeader.svelte'
  import { observeWindowPresentation } from './window-fold.js'
  import {
    UI_WINDOW_CLOSE,
    UI_WINDOW_MINIMIZE,
    UI_WINDOW_MAXIMIZE,
    UI_WINDOW_RESTORE,
    UI_WINDOW_COLLAPSE,
    UI_WINDOW_EXPAND,
    UI_WINDOW_POPOUT,
    UI_WINDOW_POPUP_BLOCKED,
    UI_WINDOW_POPUP_KEPT,
  } from './words.js'
  import './window.css'

  interface IWindowTransitionOptions {
    out: boolean
  }

  interface Props {
    element?: HTMLElement | undefined
    state?: T
    title?: string
    identity?: IUiWindowIdentity | undefined
    subtitle?: string
    flags?: number
    strip?: number
    /** Registry id on `orc.navigation.windows` — the window then derives its
     *  dismiss from the registry and wears the kit veil while modal. */
    windowId?: string
    motion?: number
    header?: Snippet<[T | undefined]>
    headerActions?: Snippet
    footer?: Snippet<[T | undefined]>
    closeLabel?: string
    closeTip?: string
    onDismiss?: () => void
    dismissOnEscape?: boolean
    children: Snippet<[T | undefined]>
  }

  let {
    element = $bindable(),
    state: windowState,
    title = '',
    identity,
    subtitle = '',
    flags = EUiWindowFlags.None,
    strip = EUiTabStripFlags.None,
    windowId = '',
    motion = EUiWindowMotion.Default,
    header,
    headerActions,
    footer,
    closeLabel: customCloseLabel,
    closeTip,
    onDismiss,
    dismissOnEscape = true,
    children,
  }: Props = $props()
  const host = windowHost()
  const closeLabel = $derived(customCloseLabel ?? host.translate(UI_WINDOW_CLOSE))
  const minimizeLabel = $derived(host.translate(UI_WINDOW_MINIMIZE))
  const entry = $derived(host.uiWindowEntry(windowId))
  const managed = $derived(entry !== undefined && host.windows !== undefined && host.windows!.isManaged(entry) === 1)
  const liveFrame = $derived(
    managed && entry !== undefined
      ? {
          order: entry.order,
          minimized: host.windows!.isMinimized(entry.id),
          maximized: host.windows!.isMaximized(entry.id),
          collapsed: host.windows!.isCollapsed(entry.id),
          minimizeOnly: host.windows!.isMinimizeOnDismiss(entry.id) === 1,
          hasApplication: entry.application !== null,
        }
      : undefined,
  )
  let lastFrame = $state.raw<typeof liveFrame>()
  // The registry removes the window before its exit animation finishes.
  $effect.pre(() => {
    if (liveFrame !== undefined) lastFrame = liveFrame
  })
  const frame = $derived(liveFrame ?? lastFrame)
  const minimized = $derived(frame?.minimized ?? 0)
  const maximized = $derived(frame?.maximized ?? 0)
  const maximizeLabel = $derived(host.translate(maximized === 1 ? UI_WINDOW_RESTORE : UI_WINDOW_MAXIMIZE))
  const collapsed = $derived(frame?.collapsed ?? 0)
  const minimizeOnly = $derived(frame?.minimizeOnly ?? false)
  const collapseLabel = $derived(host.translate(collapsed === 1 ? UI_WINDOW_EXPAND : UI_WINDOW_COLLAPSE))
  const preparesManagedLayout = $derived(Flags.has(flags, EUiWindowFlags.Managed))
  const managedFrame = $derived(frame !== undefined || preparesManagedLayout)
  const uiOnly = host.isUiOnly() === 1
  const resizable = $derived(managedFrame && !uiOnly)
  let resizeCursor = $state('')
  $effect(() => {
    if (!resizable) return
    let active = true
    void host.gameCursorsReady()
      .then(() => {
        if (active) resizeCursor = host.resizeCursor()
      })
      .catch(() => {
        if (active) resizeCursor = ''
      })
    return (): void => {
      active = false
    }
  })
  const popup = host.isWindowPopout() === 1
  const canPopout = $derived(frame?.hasApplication === true && !popup)
  const popoutLabel = $derived(host.translate(UI_WINDOW_POPOUT))
  let popoutStatus = $state<EPopoutStatus>()
  let stopPopout: (() => void) | undefined
  function popout(): void {
    if (entry === undefined) return
    stopPopout?.()
    stopPopout = host.openWindowPopout(entry.id, status => (popoutStatus = status))
  }
  const openId = $derived(entry?.id)
  $effect(() => {
    const id = openId
    const label = identity?.title || title
    if (id !== undefined && label !== '') host.setUiWindowIdentity(id, { ...identity, title: label })
  })

  $effect(() => {
    if (openId === undefined) return
    popoutStatus = undefined
    return (): void => {
      stopPopout?.()
      stopPopout = undefined
    }
  })

  let windowElement = $state<HTMLElement>()
  $effect(() => {
    element = windowElement
    return (): void => {
      element = undefined
    }
  })

  $effect(() => {
    const node = windowElement
    const id = windowId
    if (node === undefined || !managed || uiOnly) return
    const stopMotion = motion === EUiWindowMotion.None ? undefined : observeWindowPresentation(node, id, host.windows!)
    const detach = host.attachWorkspaceWindow(node, id)
    return (): void => {
      stopMotion?.()
      detach()
    }
  })

  $effect(() => {
    if (windowElement !== undefined && preparesManagedLayout && !managed && lastFrame === undefined && !uiOnly) return host.prepareWorkspaceWindowLayout(windowElement, windowId)
    return undefined
  })

  $effect(() => {
    if (windowId !== '' && host.windows !== undefined) host.initUiWindowsMirror()
  })

  const modal = $derived(windowId !== '' && host.modal.includes(windowId))
  const dismiss = $derived(onDismiss ?? (windowId === '' || minimizeOnly ? undefined : (): void => void host.windows!.close(windowId)))

  const headerDismiss = $derived(popup && managedFrame ? undefined : dismiss)

  const canvas = $derived(Flags.has(flags, EUiWindowFlags.Canvas))
  const fill = $derived(Flags.has(flags, EUiWindowFlags.Fill))
  const parchment = $derived(Flags.has(flags, EUiWindowFlags.Parchment))
  const staticHost = $derived(Flags.has(flags, EUiWindowFlags.Static))
  const embedded = $derived(Flags.has(flags, EUiWindowFlags.Embedded))
  const dense = $derived(Flags.has(flags, EUiWindowFlags.Dense))
  const overlay = $derived(Flags.has(flags, EUiWindowFlags.Overlay))
  const fullscreen = $derived(Flags.has(flags, EUiWindowFlags.Fullscreen))
  const vertical = $derived(Flags.has(strip, EUiTabStripFlags.Vertical))

  $effect(() => {
    if (modal && overlay && host.windows !== undefined) untrack(() => host.closeQuickMenu?.())
  })

  function motionDuration(out: boolean): number {
    if (motion === EUiWindowMotion.None) return 0
    return out ? UI_SURFACE_EXIT_MS : UI_SURFACE_ENTER_MS
  }

  function windowTransition(node: HTMLElement, options: IWindowTransitionOptions): TransitionConfig {
    if (motion === EUiWindowMotion.None) return { duration: 0 }
    return surfaceFade(node, { isExit: options.out, isRising: motion === EUiWindowMotion.Rise })
  }

  // A GETTER, not the value: `{ flags }` would pack the construction-time number
  // into the context and every descendant would keep reading that one forever.
  // Nothing consumes this context today, so the freeze was not observable — this
  // is correctness in advance, so the first consumer does not inherit a bug.
  setUiWindowContext({
    get flags(): number {
      return flags
    },
  })

  // Escape through the shared stack, never a listener of our own. A window is a
  // layer like any other, so a dropdown opened inside it is simply newer and
  // answers first. A REGISTRY window pushes nothing here: its focus entry (from
  // `windows.openModal/open`) already captures escape, and the registry closes
  // it when that entry pops.
  $effect(() => {
    if (!dismissOnEscape || dismiss === undefined || windowId !== '') return
    const close = dismiss
    // Focus emits synchronously. Its mirrors must not become dependencies of
    // this registration effect and repeatedly remove/re-add the same layer.
    return untrack(() => pushDismissLayer(close))
  })
</script>

{#if modal}
  <!-- Contained, not fixed: the veil fills the positioned mount (the shell
       world cell), never the viewport — chrome stays visible per the shell law.
       An Overlay window is the exception: it rules the whole viewport. -->
  <UIVeil
    flags={overlay ? EUiVeilFlags.Blocking : EUiVeilFlags.Contained | EUiVeilFlags.Blocking}
    label={closeLabel}
    duration={motionDuration(false)}
    {...dismiss === undefined ? {} : { onDismiss: dismiss }}
  />
{/if}

<ui-window
  bind:this={windowElement}
  data-orc-input="window"
  role={managedFrame || modal ? 'dialog' : undefined}
  aria-label={managedFrame || modal ? title : undefined}
  aria-modal={modal && overlay ? true : undefined}
  tabindex="-1"
  data-fullscreen={fullscreen ? 1 : 0}
  data-window-id={entry?.id ?? windowId}
  data-managed={managedFrame ? 1 : 0}
  data-resizable={resizable ? 1 : undefined}
  data-ui-only={managedFrame && uiOnly ? 1 : 0}
  data-minimized={minimized}
  data-maximized={maximized}
  data-collapsed={collapsed}
  inert={minimized === 1 || undefined}
  data-active={entry?.id === host.active ? 1 : 0}
  style:z-index={frame === undefined ? undefined : frame.order + 1}
  class:canvas
  class:embedded
  class:static-host={staticHost}
  class:fullscreen
  class:centered={!fill}
  class:fill
  class:parchment
  class:dense
  class:strip-vertical={vertical}
  in:windowTransition|global={{ out: false }}
  out:windowTransition|global={{ out: true }}
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Overlay} />
  {#if header || headerActions || title !== '' || subtitle !== '' || headerDismiss}
    <UIWindowHeader fitTabs={Flags.has(flags, EUiWindowFlags.FitHeaderTabs)}>
      {#if header}
        {@render header(windowState)}
      {:else}
        {#if title !== ''}
          <h2>{title}</h2>
        {/if}
        {#if subtitle !== ''}
          <p>{subtitle}</p>
        {/if}
      {/if}
      {#if (managedFrame && !uiOnly) || canPopout || headerDismiss || headerActions}
        <ui-window-actions>
          {#if headerActions}{@render headerActions()}{/if}
          {#if canPopout}
            <ui-window-action>
              <UIWindowAction
                name={EUiIconName.Popout}
                label={popoutLabel}
                disabled={popoutStatus === EPopoutStatus.Opening}
                onclick={popout}
              />
            </ui-window-action>
          {/if}
          {#if managedFrame && !uiOnly}
            <ui-window-action>
              <UIWindowAction
                name={minimizeOnly ? EUiIconName.Chevron : EUiIconName.Subtract}
                label={minimizeOnly ? collapseLabel : minimizeLabel}
                expanded={minimizeOnly ? minimized === 0 : undefined}
                onclick={() => host.windows!.minimize(windowId)}
              />
            </ui-window-action>
          {/if}
          {#if managedFrame && !uiOnly && !minimizeOnly}
            <ui-window-action class="fold">
              <UIWindowAction
                name={EUiIconName.Chevron}
                label={collapseLabel}
                expanded={collapsed === 0}
                rotate={collapsed === 1 || minimized === 1 ? 0 : 180}
                onclick={() => host.windows!.collapse(windowId)}
              />
            </ui-window-action>
            <ui-window-action>
              <UIWindowAction
                name={maximized === 1 ? EUiIconName.RestoreWindow : EUiIconName.Maximize}
                label={maximizeLabel}
                onclick={() => host.windows!.maximize(windowId)}
              />
            </ui-window-action>
          {/if}
          {#if headerDismiss}
            <ui-window-dismiss>
              <UIWindowAction
                name={EUiIconName.Close}
                label={closeLabel}
                tip={closeTip}
                onclick={headerDismiss}
              />
            </ui-window-dismiss>
          {/if}
        </ui-window-actions>
      {/if}
    </UIWindowHeader>
  {/if}

  {#if popoutStatus === EPopoutStatus.Blocked || popoutStatus === EPopoutStatus.Changed || popoutStatus === EPopoutStatus.TimedOut || popoutStatus === EPopoutStatus.Unavailable}
    <p role="status">{host.translate(popoutStatus === EPopoutStatus.Blocked ? UI_WINDOW_POPUP_BLOCKED : UI_WINDOW_POPUP_KEPT)}</p>
  {/if}

  <UIWindowContent>
    {@render children(windowState)}
  </UIWindowContent>

  {#if footer}
    <UIWindowFooter>
      {@render footer(windowState)}
    </UIWindowFooter>
  {/if}
  {#if resizable}
    {#each ['top-left', 'bottom-right'] as corner (corner)}
      <span
        data-window-resize={corner}
        style:cursor={resizeCursor || undefined}
        aria-hidden="true"
      ></span>
    {/each}
  {/if}
</ui-window>
