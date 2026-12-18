<script lang="ts">
  import type { IOrcStatusRow } from '@openrollclient/ui'

  import { ORCStatusIcons, Icon, EUiIconName } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const rows: readonly IOrcStatusRow[] = [
    { key: 'down', label: 'Down', meaning: 'At zero hit points and out of the fight until restored.', tone: EUiTone.Danger },
    { key: 'guarded', label: 'Guarded', meaning: 'Holding a defensive stance — the next hit is softened.', tone: EUiTone.Ok },
    { key: 'acting', label: 'Acting', meaning: 'The round is on this character.', tone: EUiTone.Warn },
  ]

  const icons:Record<string,number>={down:EUiIconName.Undead,guarded:EUiIconName.Defense,acting:EUiIconName.Lightning,str:EUiIconName.Strength}
  const attributeRows: readonly IOrcStatusRow[] = [{ key: 'str', label: 'Strength', meaning: 'Physical power used to lift, push and carry.', tone: EUiTone.Neutral }]
</script>

{#snippet icon(row:IOrcStatusRow)}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus reveals the definition.) -->
  <span role="img" style="pointer-events:auto" tabindex="0" aria-label={row.label} aria-description={row.meaning}><Icon name={icons[row.key]} size={18} /></span>
{/snippet}

<ShowcaseSection
  id="sec-1"
  title="Condition chips"
  description="Focus or hover a condition to read its meaning."
>
  <ORCStatusIcons {rows} {icon} />
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Attribute definition"
  description="The host supplies the localized meaning alongside the attribute."
>
  <ORCStatusIcons rows={attributeRows} {icon} />
</ShowcaseSection>

<ShowcaseSection
  id="sec-3"
  title="Empty"
  description="No rows, no element."
>
  <ORCStatusIcons rows={[]} />
</ShowcaseSection>
