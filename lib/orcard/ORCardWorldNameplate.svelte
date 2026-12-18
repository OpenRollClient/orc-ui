<script lang="ts">
  import type { Snippet } from 'svelte'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  import ORCardPaperSurface from './ORCardPaperSurface.svelte'
  import './outline.css'
  import './world-nameplate.css'

  interface Props {
    title: string
    description: string
    actions: Snippet
    close?: Snippet | undefined
    portrait?: Snippet | undefined
  }

  let { title, description, actions, close, portrait }: Props = $props()
</script>

<orc-world-nameplate
  data-card-drag-face
  role="region"
  aria-label={title}
  data-orc-card-outline
>
  <orc-world-nameplate-mark aria-hidden="true">
    {#if portrait}
      {@render portrait()}
    {:else}
      <Icon
        name={EUiIconName.Marker}
        size={24}
      />
    {/if}
  </orc-world-nameplate-mark>
  <orc-world-nameplate-paper>
    <ORCardPaperSurface height={34} />
    <orc-world-nameplate-ink>
      <orc-world-nameplate-heading>
        <strong>{title}</strong>
        {#if close}{@render close()}{/if}
      </orc-world-nameplate-heading>
      {#if description}<p>{description}</p>{/if}
      <orc-world-nameplate-actions>{@render actions()}</orc-world-nameplate-actions>
    </orc-world-nameplate-ink>
  </orc-world-nameplate-paper>
</orc-world-nameplate>
