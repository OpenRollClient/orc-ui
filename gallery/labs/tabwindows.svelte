<script lang="ts">
  import type { IUiTab } from '@openrollclient/ui'

  import { EUiTabFlags, EUiTabStripFlags, EUiWindowFlags } from '@openrollclient/ui'
  import { UIItemTabButton } from '@openrollclient/ui'
  import { UITabWindow } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const TABS: readonly IUiTab[] = [
    { id: 1, label: 'Board', href: '', flags: EUiTabFlags.None },
    { id: 2, label: 'Video', href: '', flags: EUiTabFlags.None },
    { id: 3, label: 'Loading', href: '', flags: EUiTabFlags.None },
    { id: 4, label: 'Keybinds', href: '', flags: EUiTabFlags.Disabled },
  ]

  let classic = $state(1)
  let itemsH = $state(2)
  let itemsV = $state(1)
</script>

<ShowcaseSection
  id="classic"
  title="Default shared tabs"
  description="Switch sections to see the panel interpolate its width and height with a content crossfade. The same transition serves settings and routed lab tabs."
>
  <div style:width={classic === 1 ? 'min(100%, 26rem)' : 'min(100%, 42rem)'}>
    <UITabWindow
      flags={EUiWindowFlags.Static}
      data={TABS}
      selected={classic}
      onSelect={id => (classic = id)}
      title="Settings"
    >
      <p>Tab {classic}: a compact board summary.</p>
      {#if classic !== 1}
        <ui-lab-body>
          <p>A taller section adds its controls without snapping the panel size.</p>
          <p>The outgoing snapshot fades while the new panel geometry settles.</p>
        </ui-lab-body>
      {/if}
    </UITabWindow>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="item-tabs"
  title="Item tabs — horizontal"
  description="The same window, tabs swapped for UIItemTabButton: the shared tabs grammar (underline bar + rising wash + shine) from the items kit. One css block styles this AND standalone tab groups."
>
  <UITabWindow
    data={TABS}
    components={{ tab: UIItemTabButton }}
    selected={itemsH}
    onSelect={id => (itemsH = id)}
    title="Settings"
  >
    <p class="p-2 text-sm opacity-70">Tab {itemsH} body.</p>
  </UITabWindow>
</ShowcaseSection>

<ShowcaseSection
  id="item-tabs-v"
  title="Item tabs — vertical rail"
  description="The vertical strip with item cells: left ink bar, wash bleeding right — the side-rail fix."
>
  <UITabWindow
    data={TABS}
    components={{ tab: UIItemTabButton }}
    selected={itemsV}
    onSelect={id => (itemsV = id)}
    strip={EUiTabStripFlags.Vertical}
    title="ORC kit"
  >
    <p class="p-2 text-sm opacity-70">Tab {itemsV} body.</p>
  </UITabWindow>
</ShowcaseSection>
