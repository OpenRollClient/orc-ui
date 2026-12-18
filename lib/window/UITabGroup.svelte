<script
  lang="ts"
  generics="TTab extends IUiTab"
>
  import type { Component, Snippet } from 'svelte'

  import type { IUiTab, IUiTabButtonProps } from './types.js'

  import { tick, untrack } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { transitionTab } from './tab-motion.js'
  import { centerSelectedTab } from './tab-strip.js'
  import { EUiTabFlags, EUiTabStripFlags } from './types.js'
  import UITabButton from './UITabButton.svelte'
  import UIWindowTabHints from './UIWindowTabHints.svelte'


  interface IUiTabGroupComponents<TTab extends IUiTab> {
    tab: Component<IUiTabButtonProps<TTab>>
  }

  interface Props {
    data: readonly TTab[]
    components?: IUiTabGroupComponents<TTab> | undefined
    selected: number
    onSelect?: ((id: number) => void) | undefined
    onManagedSelect?: ((id: number) => void) | undefined
    strip?: number
    title?: string
    windowId?: string
    ownerWindowId?: string
    secondary?: boolean
    pageTabs?: boolean
    transitionTabs?: boolean
    tools?: Snippet | undefined
    element?: HTMLElement | undefined
  }

  let {
    data,
    components,
    selected,
    onSelect,
    onManagedSelect,
    strip = EUiTabStripFlags.None,
    title = '',
    windowId = '',
    ownerWindowId = '',
    secondary = false,
    pageTabs = false,
    transitionTabs = true,
    tools,
    element,
  }: Props = $props()

  import {tabHost} from './tab-host'
  const host=tabHost()
  const uid = $props.id()
  const transitionName = 'orc-tab-' + uid.replaceAll(':', '-')
  let tabStrip = $state<HTMLElement>()
  let requested: number | undefined
  const application = $derived(host?.application(windowId))

  const owner = $derived(ownerWindowId || windowId)
  const enabledTabs = $derived(data.filter(tab => !Flags.has(tab.flags, EUiTabFlags.Disabled)))

  $effect(() => {
    const id = owner
    if (id === '' && !pageTabs) return
    if (!host) return
    const tabs = enabledTabs.map(tab => ({ id: String(tab.id), href: tab.href }))
    if (pageTabs) return host.registerPageTabs(tabs, String(selected), id => selectTab(Number(id)))
    const group = secondary ? 1 : 0
    const select = ownerWindowId !== '' || onManagedSelect !== undefined || application == null ? (id: string): void => selectTab(Number(id)) : undefined
    host.registerWindowTabs(id, tabs, String(selected), select, group)
    return (): void => host.unregisterWindowTabs(id, group)
  })

  $effect(() => {
    const tab = data.find(item => String(item.id) === application?.tab && !Flags.has(item.flags, EUiTabFlags.Disabled))
    if (tab !== undefined && tab.id !== selected && onSelect !== undefined) untrack(() => onSelect?.(tab.id))
  })

  function applySelection(id: number): void {
    if (onManagedSelect !== undefined) onManagedSelect(id)
    else if (application !== null && application !== undefined) host?.setTab(windowId, String(id))
    else onSelect?.(id)
  }

  host?.onNavigate(navigation => {
    if (navigation.shallow && navigation.type === 'goto') return

    const next = data.find(tab => tab.href !== '' && tab.href === navigation.to?.url.pathname)

    if (next === undefined || next.id === selected || !transitionTabs) return

    return new Promise<void>(resolve => {
      void transitionTab(element, transitionName, async () => {
        resolve()
        await navigation.complete
      }).catch(resolve)
    })
  })

  const Tab = $derived(components?.tab ?? UITabButton)
  const vertical = $derived(Flags.has(strip, EUiTabStripFlags.Vertical))

  $effect(() => {
    void data
    void selected
    const node = tabStrip
    const orient = vertical
    if (node === undefined) return
    if (node.contains(node.ownerDocument.activeElement)) {
      node.querySelector<HTMLElement>(":scope > [data-selected='1'] :is(button:not(:disabled), a[href])")?.focus({ preventScroll: true })
    }
    const center = (): void => centerSelectedTab(node, orient)
    center()
    let frame = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(center)
    })
    resize.observe(node)
    for (const child of node.children) resize.observe(child)
    return (): void => {
      cancelAnimationFrame(frame)
      resize.disconnect()
    }
  })

  function selectTab(id: number): void {
    const tab = data.find(item => item.id === id)
    if (!tab) return
    if (Flags.has(tab.flags, EUiTabFlags.Disabled)) return
    if (id === (requested ?? selected) || (onSelect === undefined && onManagedSelect === undefined && application == null)) return
    requested = id
    const direct = async (): Promise<void> => {
      applySelection(id)
      await tick()
    }
    void (transitionTabs ? transitionTab(element, transitionName, () => applySelection(id)) : direct())
      .catch(error => console.warn('Tab transition failed', error))
      .finally(() => {
        if (requested === id) requested = undefined
      })
  }
</script>

<ui-tab-head data-orc-input="window">
  <ui-tab-navigation
    data-vertical={vertical ? '1' : undefined}
    role="group"
    aria-label={title === '' ? 'Tabs' : title}
  >
    <UIWindowTabHints
      {secondary}
      {vertical}
      enabled={(pageTabs || owner !== '') && enabledTabs.length > 1}
    >
      <ui-tab-strip
        bind:this={tabStrip}
        class:vertical
      >
        {#each data as tab (tab.id)}
          <Tab
            {tab}
            selected={selected === tab.id ? 1 : 0}
            onSelect={selectTab}
          />
        {/each}
      </ui-tab-strip>
    </UIWindowTabHints>
  </ui-tab-navigation>
  {#if tools}
    <ui-tab-tools>
      {@render tools()}
    </ui-tab-tools>
  {/if}
</ui-tab-head>
