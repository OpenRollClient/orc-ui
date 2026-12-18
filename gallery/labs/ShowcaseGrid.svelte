<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    columns?: 1 | 2 | 3 | 4
    class?: string
    children: Snippet
  }

  let { columns = 3, class: className = '', children }: Props = $props()

  const gridClasses: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }
</script>

<div class="grid gap-4 {gridClasses[columns]} {className}">
  {#if children}{@render children()}{/if}
</div>
