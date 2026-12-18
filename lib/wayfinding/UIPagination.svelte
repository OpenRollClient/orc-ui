<script lang="ts">
  import UIIconButton from '../button/UIIconButton.svelte'
  import { EUiIconName } from '../icon/types.js'

  import { UI_PAGINATION_GAP } from './types'
  import './wayfinding.css'

  interface Props {
    page: number
    pages: number
    onchange?: (page: number) => void
  }

  const WINDOW = 5

  let { page = $bindable(), pages, onchange }: Props = $props()

  const atFirst = $derived(page <= 1)
  const atLast = $derived(page >= pages)

  const cells = $derived.by((): readonly number[] => {
    if (pages <= WINDOW + 2) return Array.from({ length: Math.max(pages, 0) }, (_, i) => i + 1)
    const from = Math.min(Math.max(page - 2, 2), pages - WINDOW)
    const windowed = [1]
    if (from > 2) windowed.push(UI_PAGINATION_GAP)
    for (let n = from; n < from + WINDOW; n += 1) windowed.push(n)
    if (from + WINDOW - 1 < pages - 1) windowed.push(UI_PAGINATION_GAP)
    windowed.push(pages)
    return windowed
  })

  function go(next: number): void {
    const bounded = Math.min(Math.max(next, 1), Math.max(pages, 1))
    if (bounded === page) return
    page = bounded
    onchange?.(page)
  }
</script>

<ui-pagination
  role="navigation"
  aria-label="Pagination"
>
  <UIIconButton
    name={EUiIconName.Back}
    label="Previous page"
    disabled={atFirst}
    onclick={() => go(page - 1)}
  />
  {#each cells as cell, index (index)}
    {#if cell === UI_PAGINATION_GAP}
      <span aria-hidden="true">…</span>
    {:else}
      <button
        type="button"
        aria-current={cell === page ? 'page' : undefined}
        onclick={() => go(cell)}>{cell}</button
      >
    {/if}
  {/each}
  <UIIconButton
    name={EUiIconName.Forward}
    label="Next page"
    disabled={atLast}
    onclick={() => go(page + 1)}
  />
</ui-pagination>
