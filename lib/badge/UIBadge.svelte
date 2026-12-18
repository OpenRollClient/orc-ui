<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Flags } from '@openrollclient/flags'

  import { badgeRarityRole, badgeSchoolRole } from './domain.js'
  import { EUiBadgeCut, EUiBadgeMotionFlags, EUiBadgeOrnament } from './types.js'
  import Icon from '../icon/Icon.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiInputDensity } from '../input/types.js'
  import { EUiTone } from '../tone.js'
  import { EUiVisualRoot, EUiVisualRootFlags } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import './badge.css'

  interface Props {
    tone?: number
    density?: number
    /** `EUiBadgeOrnament` — the leading sigil before the label. */
    ornament?: number
    /** 1 = a compact count mark (the unread square). */
    round?: number
    /** `EUiBadgeCut` — which blade the plaque is cut with. */
    cut?: number
    /** `EUiBadgeMotionFlags`. A badge is a mark — motion is its only liveliness. */
    motion?: number
    /** Bump when the shown value changes; fires the Flash sweep. */
    flashKey?: number
    /** `ERarityFlags`. The badge resolves the dominant tier and paints itself. */
    rarity?: number
    /** `EAbilityFamilyFlags`. Loses to `rarity` when both are given. */
    school?: number
    /** 1 = the viewer may not know what this is. Domain colour is refused and
     *  the badge falls back to its tone, because the paint is the leak. */
    obscured?: number
    children?: Snippet
  }

  let {
    tone = EUiTone.Neutral,
    density = EUiInputDensity.Comfortable,
    ornament = 0,
    round = 0,
    cut = EUiBadgeCut.Default,
    motion = EUiBadgeMotionFlags.None,
    flashKey = 0,
    rarity = 0,
    school = 0,
    obscured = 0,
    children,
  }: Props = $props()

  const ORNAMENT_ICONS: Readonly<Record<number, number>> = {
    [EUiBadgeOrnament.Diamond]: EUiIconName.Wondrous,
    [EUiBadgeOrnament.Spark]: EUiIconName.Magic,
    [EUiBadgeOrnament.Star]: EUiIconName.Achievement,
    [EUiBadgeOrnament.Swords]: EUiIconName.Weapon,
    [EUiBadgeOrnament.Skull]: EUiIconName.Undead,
    [EUiBadgeOrnament.Dagger]: EUiIconName.Weapon,
    [EUiBadgeOrnament.Moon]: EUiIconName.Rest,
    [EUiBadgeOrnament.Flag]: EUiIconName.Flag,
    [EUiBadgeOrnament.Alert]: EUiIconName.Alert,
  }

  const ornamentIcon = $derived(ORNAMENT_ICONS[ornament])
  const rarityRole = $derived(obscured === 1 ? '' : badgeRarityRole(rarity))
  const schoolRole = $derived(obscured === 1 || rarityRole !== '' ? '' : badgeSchoolRole(school))
  const pings = $derived(Flags.has(motion, EUiBadgeMotionFlags.Ping) ? 1 : 0)
  const breathes = $derived(Flags.has(motion, EUiBadgeMotionFlags.Breathe) ? 1 : 0)

  let flashSeq = $state(0)
  let lastFlashKey = $state(-1)
  $effect(() => {
    const key = flashKey
    if (lastFlashKey !== -1 && key !== lastFlashKey && Flags.has(motion, EUiBadgeMotionFlags.Flash)) flashSeq += 1
    lastFlashKey = key
  })
</script>

<ui-badge
  data-tone={tone}
  data-density={density}
  data-ornament={ornament}
  data-round={round}
  data-cut={cut}
  data-breathe={breathes}
  data-rarity={rarityRole}
  data-school={schoolRole}
>
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    {#if ornamentIcon !== undefined}
      <Icon name={ornamentIcon} />
    {/if}
    {#if children}
      {@render children()}
    {/if}
  </UIVisualRoot>
  <UIVisualRoot
    kind={EUiVisualRoot.Overlay}
    flags={pings === 1 ? EUiVisualRootFlags.Loop : EUiVisualRootFlags.Hidden}
  />
  {#if flashSeq > 0}
    {#key flashSeq}
      <ui-badge-flash></ui-badge-flash>
    {/key}
  {/if}
</ui-badge>
