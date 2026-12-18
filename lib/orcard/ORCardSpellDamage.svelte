<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  import { hitDieIcon } from './assets'
  import { EOrcRevealFlags } from './reveal'

  interface Props {
    entity: ICardPresentation
    view: IOrcCardView
    rangeLabel: string
  }

  let { entity, view, rangeLabel }: Props = $props()
  const revealed = $derived(view.has(EOrcRevealFlags.Mechanics))
  const rows = $derived(revealed ? entity.damage ?? [] : [view.runic('xxx', 91)])

  function diceIcons(notation: string): readonly string[] {
    return [...new Set([...notation.matchAll(/d(\d+)/gi)].map(match => hitDieIcon(Number(match[1]))).filter(src => src !== ''))]
  }
</script>

<orc-spell-damage>
  {#each rows as notation, index (index)}
    <orc-spell-damage-row>
      <orc-spell-damage-tab>
        <strong class:masked={!revealed}>{notation}</strong>
      </orc-spell-damage-tab>
      <orc-spell-damage-dice>
        {#if revealed}
          {#each diceIcons(notation) as src (src)}
            <Icon
              {src}
              label=""
            />
          {/each}
        {:else}
          <Icon
            name={EUiIconName.Hidden}
            label="Concealed"
          />
        {/if}
      </orc-spell-damage-dice>
    </orc-spell-damage-row>
  {/each}
  <small class:masked={!view.has(EOrcRevealFlags.Range)}>{view.has(EOrcRevealFlags.Range) ? rangeLabel : view.runic('range', 93)}</small>
</orc-spell-damage>
