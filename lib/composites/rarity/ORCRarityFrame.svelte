<script lang="ts">
  import './rarity.css'
  import type { IProps } from './types'

  import { badgeRarityRole } from '../../badge/domain.js'

  // Frame only — stroke + glow ride the shared rarity ramp; children render untouched.

  let { rarity, children }: IProps = $props()

  const role = $derived(badgeRarityRole(rarity))
</script>

<orc-rarity data-rarity={role}>{@render children()}</orc-rarity>
