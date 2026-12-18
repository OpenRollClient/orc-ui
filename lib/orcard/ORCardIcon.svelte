<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'

  interface Props {
    name: string
    size?: number
    class?: string
    label?: string
  }

  let { name, size = 0, class: className = '', label = '' }: Props = $props()

  const ICONS: Readonly<Record<string, number>> = {
    flame: EUiIconName.Fire,
    snowflake: EUiIconName.Cold,
    zap: EUiIconName.Lightning,
    'cloud-lightning': EUiIconName.Thunder,
    droplet: EUiIconName.Water,
    skull: EUiIconName.Undead,
    sparkles: EUiIconName.Magic,
    sun: EUiIconName.Holy,
    magic: EUiIconName.Magic,
    holy: EUiIconName.Holy,
    plant: EUiIconName.Plant,
    beast: EUiIconName.Beast,
    aberration: EUiIconName.Aberration,
    mind: EUiIconName.Mind,
    spells: EUiIconName.Spells,
    scenario: EUiIconName.Map,
    campaign: EUiIconName.Campaigns,
    dice: EUiIconName.Dice,
    hidden: EUiIconName.Hidden,
  }
  const icon = $derived(ICONS[name])
</script>

{#if icon !== undefined}
  <Icon
    name={icon}
    {size}
    {label}
    class={className}
  />
{/if}
