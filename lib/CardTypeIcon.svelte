<script lang="ts">
  import Icon from './icon/Icon.svelte'
  import { EUiIconName } from './icon/types.js'

  interface Props {
    name?: string
    size?: number
    className?: string
  }

  let { name = 'Circle', size = 14, className = '' }: Props = $props()

  const ICONS: Readonly<Record<string, number>> = {
    Swords: EUiIconName.Weapon,
    Sparkles: EUiIconName.Magic,
    Sun: EUiIconName.Holy,
    Leaf: EUiIconName.Plant,
    Skull: EUiIconName.Undead,
    Dna: EUiIconName.Trait,
    Wand2: EUiIconName.Wand,
    Shield: EUiIconName.Defense,
    Book: EUiIconName.Book,
    Eye: EUiIconName.Visibility,
  }
</script>

<Icon
  name={ICONS[name] ?? EUiIconName.CreatureUnknown}
  {size}
  class={className}
/>
