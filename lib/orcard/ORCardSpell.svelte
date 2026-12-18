<script lang="ts">
  import type {ICardPresentation} from "./projection"


  import type { IOrcCardView } from './view'

  import ORCardObject from './ORCardObject.svelte'

  interface Props {
    entity: ICardPresentation | undefined
    view: IOrcCardView
    variant?: string
  }
  let { entity, view, variant = 'card' }: Props = $props()
</script>

<ORCardObject
  kind="ability"
  {entity}
  {view}
  {variant}
/>
