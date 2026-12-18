<script lang="ts">
  // Socket only — gestures (drag/drop) belong to the input trunk.
  import type { Snippet } from 'svelte'

  import { EUiTone } from '../tone.js'

  import './slot.css'

  interface Props {
    /** Accessible name when pickable or when the occupant is icon-only. */
    label?: string
    /** 1 = render `children` as the occupant; 0 = the empty socket. */
    filled?: number
    tone?: number
    pressed?: boolean
    onPick?: () => void
    children?: Snippet
  }

  let { label = '', filled = 0, tone = EUiTone.Neutral, onPick, pressed, children }: Props = $props()
</script>

{#snippet face()}
  {#if filled === 1 && children}
    {@render children()}
  {:else}
    <ui-slot-empty aria-hidden="true"></ui-slot-empty>
  {/if}
{/snippet}

<ui-slot
  data-tone={tone}
  data-filled={filled}
>
  {#if onPick !== undefined}
    <button
      type="button"
      aria-label={label === '' ? undefined : label}
      aria-pressed={pressed}
      onclick={onPick}
    >
      {@render face()}
    </button>
  {:else}
    {@render face()}
  {/if}
</ui-slot>
