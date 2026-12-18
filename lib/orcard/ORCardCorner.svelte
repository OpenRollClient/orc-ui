<script lang="ts">
  import type { IOrcCardCorner } from './variants'

  import Icon from '../icon/Icon.svelte'

  import ORCardIcon from './ORCardIcon.svelte'

  // Shared corner emblem: type gem / threat stamp / item shape. Callers place
  // and size it; clip + paint come from the theme.

  interface Props {
    corner: IOrcCardCorner
    class?: string
    iconClass?: string
  }

  let { corner, class: className = '', iconClass = 'h-full w-full drop-shadow' }: Props = $props()
</script>

{#if corner.marks && !corner.masked}
  <div
    class="card-corner-marks {className}"
    aria-hidden="true"
  >
    {#each corner.marks as name (name)}
      <Icon
        {name}
        size={0}
      />
    {/each}
  </div>
{:else if corner.icon !== '' || corner.masked}
  <div class="flex items-center justify-center {className}">
    <ORCardIcon
      name={corner.masked ? 'hidden' : corner.icon}
      class={iconClass}
    />
  </div>
{:else}
  <div
    class="flex items-center justify-center bg-gradient-to-br {corner.bg} text-white shadow-lg {className}"
    style={corner.clip === '' ? 'border-radius:9999px' : `clip-path:${corner.clip}`}
  >
    <span class="text-[0.62em] font-black tracking-wide uppercase">{corner.text}</span>
  </div>
{/if}

<style>
  .card-corner-marks {
    display: flex;
    justify-content: end;
    align-items: start;
    width: max-content;
    gap: 0.22em;
    filter: drop-shadow(0 0.13em 0.17em #090811);
  }
  .card-corner-marks :global(ui-icon) {
    --ui-icon-size: 1.9em;
  }
</style>
