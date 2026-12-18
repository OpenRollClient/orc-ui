<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { EUiIconAppearance, EUiIconName } from '../icon/types.js'
  import { EUiInputDensity } from '../input/types.js'
  import { EUiTone } from '../tone.js'

  import { EUiBadgeCut } from './types.js'
  import UIBadge from './UIBadge.svelte'

  let { label, cut = EUiBadgeCut.Plaque }: { label: string; cut?: number } = $props()
</script>

<UIBadge
  tone={EUiTone.Warn}
  density={EUiInputDensity.Compact}
  {cut}
>
  <Icon
    name={EUiIconName.Locked}
    appearance={EUiIconAppearance.Plain}
    size={11}
  />
  {label}
</UIBadge>
