<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EMicroMotion, microTransition } from './micro-motion.js'
  import './micro-motion.css'

  interface IMicroGroupProps {
    group?: string
    submenu?: string
    embedded?: boolean
    label?: string
    heading?: Snippet | undefined
    children: Snippet
    host?: HTMLElement | undefined
  }

  let { group, submenu, embedded = false, label, heading, children, host = $bindable() }: IMicroGroupProps = $props()
</script>

<ui-micro-group
  bind:this={host}
  data-group={group}
  data-micro-submenu={submenu}
  data-embedded={embedded ? '1' : undefined}
  data-micro-motion=""
  role={label === undefined ? undefined : 'group'}
  aria-label={label}
  in:microTransition|global={{ shape: EMicroMotion.Group, out: false }}
  out:microTransition|global={{ shape: EMicroMotion.Group, out: true }}
>
  {#if !embedded}<UIVisualRoot kind={EUiVisualRoot.Face} />{/if}
  {#if heading}<UIVisualRoot kind={EUiVisualRoot.Content}>{@render heading()}</UIVisualRoot>{/if}
  {@render children()}
</ui-micro-group>
