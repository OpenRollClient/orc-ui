<script lang="ts">
  import type { Snippet } from 'svelte'

  import './list.css'
  import './list-item.css'

  interface Props {
    label?: string
    children: Snippet
    /** Native ul/li lists; the record-row host remains available for existing callers. */
    semantic?: boolean
    class?: string
  }

  let { label = '', semantic = false, class: className = '', children }: Props = $props()
</script>

{#if semantic}
  <ul
    role="list"
    class="ui-list {className}"
    aria-label={label || undefined}
    data-orc-input="chrome"
  >
    {@render children()}
  </ul>
{:else}
  <ui-list
    role="list"
    aria-label={label === '' ? undefined : label}>{@render children()}</ui-list
  >
{/if}
