<script lang="ts">
  import type { IOrcRosterRow } from '@openrollclient/ui'

  import { orcPortrait } from '@openrollclient/ui/orc'
  import { ORCRoster } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const face = {url:orcPortrait('creatures/ghoul',true)}

  const rows: readonly IOrcRosterRow[] = $derived([
    { key: 'a', label: 'Rowan', sub: '4 features', ...(face === undefined ? {} : { portrait: face }), selected: 1, down: 0 },
    { key: 'b', label: 'Ghoul of the Long Meander', sub: '12 features', ...(face === undefined ? {} : { portrait: face }), selected: 0, down: 0 },
    { key: 'c', label: 'Fallen', sub: '', ...(face === undefined ? {} : { portrait: face }), selected: 0, down: 1 },
    { key: 'd', label: 'No Face', sub: '', selected: 0, down: 0 },
  ])

  let picked = $state('')
</script>

<ShowcaseSection
  id="sec-1"
  title="Party tiles"
  description="Selection ring, down grey-out, portraitless fallback, ellipsis on long names."
>
  <ORCRoster
    {rows}
    onPick={row => (picked = row.key)}
  />
  <p class="mt-2 text-xs text-zinc-500">picked: {picked === '' ? '—' : picked}</p>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Static"
  description="Without onPick the tiles are not buttons."
>
  <ORCRoster rows={rows.slice(0, 2)} />
</ShowcaseSection>

<ShowcaseSection
  id="sec-3"
  title="Empty"
  description="An empty roster announces itself only when given a label."
>
  <ORCRoster
    rows={[]}
    emptyLabel="Nobody here yet"
  />
</ShowcaseSection>
