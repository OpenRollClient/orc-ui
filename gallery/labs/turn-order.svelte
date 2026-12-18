<script lang="ts">
  import type { IOrcTurnEntry } from '@openrollclient/ui'

  import { ORCTurnOrder } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const entries: readonly IOrcTurnEntry[] = [
    { key: 'e1', label: 'Kael Emberhand', current: 1 },
    { key: 'e2', label: 'Goblin Sharpshooter', current: 0 },
    { key: 'e3', label: 'Thengrim Ironbottom the Third of the Underhollow Delve', current: 0 },
    { key: 'e4', label: 'Mira', current: 0 },
    { key: 'e5', label: 'Orc Berserker', current: 0 },
  ]
</script>

<ShowcaseSection
  id="sec-1"
  title="Turn order"
  description="The initiative strip. The current entry paints amber; a long name truncates with an ellipsis."
>
  <ORCTurnOrder {entries} />
</ShowcaseSection>
