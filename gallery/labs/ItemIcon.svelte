<script lang="ts">
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'

  interface Props {
    type: string
    size?: number
  }

  let { type, size = 16 }: Props = $props()

  // Two vocabularies land here: the d20 type lines carried by imported entries, and the
  // category labels `getItemTypeLabel` derives from EItemTaxonomyFlags (Consumable, Accessory,
  // Currency, Resource, Container…). Both must resolve, or the compendium is a wall of boxes.
  const ITEM_NAMES: ReadonlyArray<[ReadonlyArray<string>, number]> = [
    [['weapon', 'sword', 'axe', 'bow'], EUiIconName.Weapon],
    [['armor', 'shield'], EUiIconName.Armor],
    [['potion', 'elixir', 'consumable'], EUiIconName.Potion],
    [['scroll'], EUiIconName.Scroll],
    [['wand', 'staff', 'rod'], EUiIconName.Wand],
    [['ring', 'jewelry', 'accessory'], EUiIconName.Ring],
    [['wondrous'], EUiIconName.Wondrous],
    [['ammunition'], EUiIconName.Ammunition],
    [['currency', 'coin'], EUiIconName.Money],
    [['container'], EUiIconName.Chest],
    [['resource', 'material'], EUiIconName.Pouch],
  ]

  const name = $derived(
    ((): number => {
      const label = type.toLowerCase()
      return ITEM_NAMES.find(([words]) => words.some(word => label.includes(word)))?.[1] ?? EUiIconName.ItemGeneric
    })(),
  )
</script>

<Icon
  {name}
  {size}
  label={type}
/>
