<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { UiMediaKind } from '../media/kind.js'

  import type { IOrcCardView } from './view'

  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiMediaKind } from '../media/kind.js'
  import MediaBackground from '../MediaBackground.svelte'

  import { cardDisplay } from './display'
  import './illustration.css'

  interface Props {
    view: IOrcCardView
    kind: string
    variant: string
    corners?: Snippet
  }

  let { view, kind, variant, corners }: Props = $props()
  const emblems: Record<string, number> = {
    creature: EUiIconName.CreatureUnknown,
    class: EUiIconName.Classes,
    race: EUiIconName.Races,
    background: EUiIconName.Backgrounds,
    trait: EUiIconName.Trait,
    spell: EUiIconName.Spells,
    item: EUiIconName.ItemGeneric,
    feel: EUiIconName.Feels,
  }
  const display = cardDisplay()
  const mediaKinds: Readonly<Record<string, UiMediaKind>> = {
    creature: EUiMediaKind.Creature,
    item: EUiMediaKind.Item,
    spell: EUiMediaKind.Spell,
    class: EUiMediaKind.Class,
    race: EUiMediaKind.Race,
    background: EUiMediaKind.Background,
    trait: EUiMediaKind.Trait,
  }
</script>

<orc-card-illustration
  data-card-drag-face
  data-variant={variant}
  {@attach display.hover}
>
  <MediaBackground
    image={view.image}
    alt={display.name ? view.name : ''}
    kind={mediaKinds[kind] ?? EUiMediaKind.Generic}
  />
  {#if variant === 'tiny' && display.badges}
    <orc-tiny-corners aria-hidden="true">
      {#if corners}{@render corners()}{:else}<Icon name={emblems[kind] ?? EUiIconName.Card} />{/if}
    </orc-tiny-corners>
  {/if}
</orc-card-illustration>
