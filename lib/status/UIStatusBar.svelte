<script lang="ts">
  import type { Snippet } from 'svelte'

  import './status.css'

  interface Props {
    label?: string
    /** The line that drops first on a narrow bar. */
    hint?: Snippet
    children: Snippet
  }

  let { label = '', hint, children }: Props = $props()
</script>

<ui-status-bar
  data-orc-input="chrome"
  aria-label={label === '' ? undefined : label}
>
  {@render children()}
  {#if hint}
    <ui-status-hint>{@render hint()}</ui-status-hint>
  {/if}
</ui-status-bar>
