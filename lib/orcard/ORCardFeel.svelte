<script lang="ts">
  import type {ICardPresentation} from "./projection"
  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  import ORCardSmall from './ORCardSmall.svelte'
  import './feel.css'

  interface Props {
    entity: ICardPresentation
    view: IOrcCardView
    large?: boolean
  }

  let { entity, view, large = false }: Props = $props()
</script>

<ORCardSmall
  {entity}
  {view}
  kind="feel"
  {large}
>
  {#snippet fallback()}
    <ui-feel-sigil aria-hidden="true">
      <svg viewBox="0 0 100 100"
        ><path d="M50 13 82 32 74 70 40 83 17 52Z M50 13 50 50 82 32 M50 50 74 70 M50 50 40 83 M50 50 17 52" /><g
          ><circle
            cx="50"
            cy="13"
            r="2"
          /><circle
            cx="82"
            cy="32"
            r="2"
          /><circle
            cx="74"
            cy="70"
            r="2"
          /><circle
            cx="40"
            cy="83"
            r="2"
          /><circle
            cx="17"
            cy="52"
            r="2"
          /></g
        ></svg
      >
      <Icon
        name={EUiIconName.Feels}
        size={42}
      />
    </ui-feel-sigil>
  {/snippet}
</ORCardSmall>
