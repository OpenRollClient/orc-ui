<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiItemShelfTab } from './types.js'

  import { untrack } from 'svelte'

  import { windowHost } from '../host.js'
  const host = windowHost()
  const ORC_INPUT_CHROME = 'chrome'
  import { EUiButtonDensity, EUiButtonIntent } from '../button/types.js'
  import UIIconButton from '../button/UIIconButton.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { pushDismissLayer } from '../parts/dismiss.js'
  import { animateVisualList } from '../visual-root/list-sequence-motion.js'
  import { surfacePresence, UI_SURFACE_ENTER_MS, UI_SURFACE_EXIT_MS } from '../visual-root/surface-motion.js'
  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'
  import { UI_WINDOW_CLOSE } from '../window/words.js'

  import { EUiItemShelfDock, EUiItemShelfLayout } from './types.js'
  import './item-shelf.css'

  interface Props {
    id?: string
    title: string
    subtitle?: string
    open?: boolean
    dock?: EUiItemShelfDock
    layout?: EUiItemShelfLayout
    closeLabel?: string
    onDismiss?: () => void
    tabs?: readonly IUiItemShelfTab[]
    selectedTab?: string
    onSelectTab?: (id: string) => void
    tools?: Snippet
    inspector?: Snippet
    children: Snippet
  }

  let {
    id,
    title,
    subtitle = '',
    open = true,
    dock = EUiItemShelfDock.Bottom,
    layout = EUiItemShelfLayout.Strip,
    closeLabel,
    onDismiss,
    tabs = [],
    selectedTab = '',
    onSelectTab,
    tools,
    inspector,
    children,
  }: Props = $props()

  let visited = $state(false)
  $effect(() => {
    if (open) visited = true
  })

  const isBottom = $derived(dock === EUiItemShelfDock.Bottom)
  const layoutName = $derived(layout === EUiItemShelfLayout.Grid ? 'grid' : 'strip')
  const resolvedCloseLabel = $derived(closeLabel ?? host.translate(UI_WINDOW_CLOSE))
  const hasHeader = $derived(title !== '' || subtitle !== '' || tabs.length > 0 || tools !== undefined || onDismiss !== undefined)

  const presence = $derived({
    isVisible: open,
    enterMs: UI_SURFACE_ENTER_MS,
    exitMs: UI_SURFACE_EXIT_MS,
  })

  $effect(() => {
    if (!isBottom || !open || onDismiss === undefined) return
    const close = onDismiss
    return untrack(() => pushDismissLayer(close))
  })

  function selectTab(tabId: string): void {
    onSelectTab?.(tabId)
  }
</script>

{#snippet shelfBody()}
  {#if hasHeader}
    <ui-item-shelf-header>
      {#if title !== '' || subtitle !== ''}
        <ui-item-shelf-heading>
          {#if title !== ''}
            <h3>{title}</h3>
          {/if}
          {#if subtitle !== ''}
            <p>{subtitle}</p>
          {/if}
        </ui-item-shelf-heading>
      {/if}
      {#if tabs.length > 0}
        <ui-item-shelf-tabs
          role="group"
          aria-label={title === '' ? undefined : title}
        >
          {#each tabs as tab (tab.id)}
            {@const active = tab.id === selectedTab}
            <button
              type="button"
              aria-pressed={active}
              data-selected={active ? '1' : '0'}
              onclick={() => selectTab(tab.id)}
            >
              <span>{tab.label}</span>
              {#if tab.count !== undefined}
                <em>{tab.count}</em>
              {/if}
            </button>
          {/each}
        </ui-item-shelf-tabs>
      {/if}
      {#if tools !== undefined || onDismiss !== undefined}
        <ui-item-shelf-tools>
          {#if tools !== undefined}
            {@render tools()}
          {/if}
          {#if onDismiss !== undefined}
            <UIIconButton
              name={EUiIconName.Close}
              intent={EUiButtonIntent.Ghost}
              density={EUiButtonDensity.Compact}
              label={resolvedCloseLabel}
              onclick={onDismiss}
            />
          {/if}
        </ui-item-shelf-tools>
      {/if}
    </ui-item-shelf-header>
  {/if}
  {#if inspector !== undefined}
    <ui-item-shelf-inspector>
      {@render inspector()}
    </ui-item-shelf-inspector>
  {/if}
  {#if layout === EUiItemShelfLayout.Strip}
    <ui-item-shelf-items
      data-layout="strip"
      data-visual-sequence-axis="horizontal"
      use:animateVisualList
    >
      {@render children()}
    </ui-item-shelf-items>
  {:else}
    <ui-item-shelf-items data-layout="grid">
      {@render children()}
    </ui-item-shelf-items>
  {/if}
{/snippet}

{#if isBottom}
  {#if open || visited}
    <ui-item-shelf
      {id}
      role="region"
      aria-label={title === '' ? undefined : title}
      aria-hidden={!open}
      inert={open ? undefined : true}
      data-dock="bottom"
      data-layout={layoutName}
      data-orc-input={ORC_INPUT_CHROME}
      use:surfacePresence={presence}
    >
      <UIVisualRoot kind={EUiVisualRoot.Face} />
      <UIVisualRoot kind={EUiVisualRoot.Overlay} />
      {@render shelfBody()}
    </ui-item-shelf>
  {/if}
{:else if open}
  <ui-item-shelf
    {id}
    role={title === '' ? undefined : 'region'}
    aria-label={title === '' ? undefined : title}
    data-dock="inline"
    data-layout={layoutName}
  >
    {@render shelfBody()}
  </ui-item-shelf>
{/if}
