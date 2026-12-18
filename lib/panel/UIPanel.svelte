<script lang="ts">
  import type { Snippet } from 'svelte'

  import Icon from '../icon/Icon.svelte'
  import { EUiWindowFlags } from '../window/types.js'
  import UIWindow from '../window/UIWindow.svelte'

  import './panel.css'

  interface Props {
    title: string
    icon?: number
    /** A small figure beside the title — an id, a count. */
    kicker?: string
    /** `EUiWindowFlags`; Dense is always on. */
    flags?: number
    /** Trailing control(s) in the head. */
    action?: Snippet
    children: Snippet
  }

  let { title, icon = -1, kicker = '', flags = EUiWindowFlags.Static | EUiWindowFlags.Fill, action, children }: Props = $props()
</script>

<UIWindow flags={flags | EUiWindowFlags.Dense}>
  {#snippet header()}
    <ui-panel-head>
      {#if icon >= 0}<Icon name={icon} />{/if}
      <strong>{title}</strong>
      {#if kicker !== ''}<span>{kicker}</span>{/if}
      {#if action}<ui-panel-action>{@render action()}</ui-panel-action>{/if}
    </ui-panel-head>
  {/snippet}
  {@render children()}
</UIWindow>
