<script
  lang="ts"
  generics="TTab extends IUiTab"
>
  import type { Component, Snippet } from 'svelte'

  import type { IUiTab, IUiTabButtonProps, IUiWindowIdentity } from './types.js'

  import { EUiTabStripFlags, EUiWindowFlags, EUiWindowMotion } from './types.js'
  import UITabGroup from './UITabGroup.svelte'
  import UIWindow from './UIWindow.svelte'

  interface IUiTabWindowComponents<TTab extends IUiTab> {
    tab: Component<IUiTabButtonProps<TTab>>
  }

  interface Props {
    data: readonly TTab[]
    components?: IUiTabWindowComponents<TTab>
    selected: number
    onSelect?: (id: number) => void
    onManagedSelect?: (id: number) => void
    flags?: number
    strip?: number
    title?: string
    identity?: IUiWindowIdentity | undefined
    windowId?: string
    ownerWindowId?: string
    secondary?: boolean
    motion?: number
    transitionTabs?: boolean
    onDismiss?: () => void
    tools?: Snippet
    children: Snippet
  }

  let {
    data,
    components,
    selected,
    onSelect,
    onManagedSelect,
    flags = EUiWindowFlags.Fill,
    strip = EUiTabStripFlags.None,
    title = '',
    identity,
    windowId = '',
    ownerWindowId = '',
    secondary = false,
    motion = EUiWindowMotion.Default,
    transitionTabs = true,
    onDismiss,
    tools,
    children,
  }: Props = $props()

  let element = $state<HTMLElement>()
</script>

<UIWindow
  bind:element
  {flags}
  {strip}
  {title}
  {identity}
  {windowId}
  {motion}
  {...onDismiss === undefined ? {} : { onDismiss }}
>
  {#snippet header()}
    {#if title !== ''}
      <h2 class="tab-window-title">{title}</h2>
    {/if}
    <UITabGroup
      {data}
      {components}
      {selected}
      {onSelect}
      {onManagedSelect}
      {strip}
      {title}
      {windowId}
      {ownerWindowId}
      {secondary}
      {transitionTabs}
      {tools}
      {element}
    />
  {/snippet}
  {@render children()}
</UIWindow>
