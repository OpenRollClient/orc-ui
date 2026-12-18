<script lang="ts">
  import type {ICardNotationPart} from "./projection"


  import Icon from '../icon/Icon.svelte'

  import { hitDieIcon } from './assets'
  import { fitNotation } from './fit-notation'

  interface Props {
    parts: readonly ICardNotationPart[]
    mode?: string
  }
  let { parts, mode = 'inline' }: Props = $props()
  const label = $derived(parts.map(part => (part.sides > 0 ? `${part.text}d${part.sides}` : part.text)).join(''))
</script>

<orc-card-notation
  use:fitNotation
  data-mode={mode}
  aria-label={label}
>
  <orc-notation-line aria-hidden="true">
    {#each parts as part, index (index)}
      <orc-notation-term>
        <span
          class:operator={/^[+−×*/()]$/.test(part.text)}
          class:modifier={part.sides === 0 && !/^[+−×*/()]$/.test(part.text)}>{part.text}</span
        >
        {#if part.sides > 0}
          {#if hitDieIcon(part.sides) !== ''}
            <Icon src={hitDieIcon(part.sides)} />
          {:else}
            <span class="die-text">d{part.sides}</span>
          {/if}
        {/if}
      </orc-notation-term>
    {/each}
  </orc-notation-line>
</orc-card-notation>
