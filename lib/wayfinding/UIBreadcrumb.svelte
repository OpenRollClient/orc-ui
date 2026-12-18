<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { IUiCrumb } from './types'

  import './wayfinding.css'

  interface Props {
    items: readonly IUiCrumb[]
    current?: Snippet<[string]>
  }

  let { items, current }: Props = $props()
</script>

<ui-breadcrumb aria-label="Breadcrumb">
  <ol>
    {#each items as crumb, index (index)}
      <li data-current={index === items.length - 1 ? 1 : 0}>
        {#if index === items.length - 1}
          <span aria-current="page"
            >{#if current}{@render current(crumb.label)}{:else}{crumb.label}{/if}</span
          >
        {:else if crumb.onPick !== undefined}
          <button
            type="button"
            onclick={crumb.onPick}>{crumb.label}</button
          >
        {:else}
          <!-- eslint-disable-next-line svelte/no-navigation-without-resolve — IUiCrumb.href is a caller-supplied path string, not a typed route id -->
          <a href={crumb.href}>{crumb.label}</a>
        {/if}
      </li>
    {/each}
  </ol>
</ui-breadcrumb>
