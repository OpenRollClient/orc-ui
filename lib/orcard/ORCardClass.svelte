<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import { EAbilityCardKind } from './ability'
  import ORCardAbility from './ORCardAbility.svelte'

  interface Props {
    entity: ICardPresentation
    view: IOrcCardView
  }

  let { entity, view }: Props = $props()
</script>

<ORCardAbility
  {entity}
  {view}
  kind={EAbilityCardKind.Class}
/>
