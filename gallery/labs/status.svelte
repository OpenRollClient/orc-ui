<script lang="ts">
  import type { IOrcStatusRow } from '@openrollclient/ui'

  import { ORCStatusIcons } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const rows: readonly IOrcStatusRow[] = [
    { key: 'down', label: 'Down', meaning: 'At zero hit points and out of the fight until restored.', tone: EUiTone.Danger },
    { key: 'guarded', label: 'Guarded', meaning: 'Holding a defensive stance — the next hit is softened.', tone: EUiTone.Ok },
    { key: 'acting', label: 'Acting', meaning: 'The round is on this character.', tone: EUiTone.Warn },
  ]

  const coreRows: readonly IOrcStatusRow[] = [{ key: 'str', label: 'Strength', meaning: '', tone: EUiTone.Neutral }]
</script>

<ShowcaseSection
  id="sec-1"
  title="Condition chips"
  description="Each chip explains itself through the glossary tip — hover one."
>
  <ORCStatusIcons {rows} />
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Core-resolved meaning"
  description="A row with an empty meaning falls back to the attributes glossary."
>
  <ORCStatusIcons rows={coreRows} />
</ShowcaseSection>

<ShowcaseSection
  id="sec-3"
  title="Empty"
  description="No rows, no element."
>
  <ORCStatusIcons rows={[]} />
</ShowcaseSection>
