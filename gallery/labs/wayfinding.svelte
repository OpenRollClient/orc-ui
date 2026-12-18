<script lang="ts">
  import type { IUiCrumb } from '@openrollclient/ui'
  import type { IUiTreeNode } from '@openrollclient/ui'

  import { UIChip } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import { UIBreadcrumb } from '@openrollclient/ui'
  import { UICarousel } from '@openrollclient/ui'
  import { UIPagination } from '@openrollclient/ui'
  import { UITree } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let page = $state(4)
  let flippedTo = $state('')
  let pickedId = $state('')

  const crumbs: readonly IUiCrumb[] = [
    { label: 'Atlas', href: '#atlas' },
    { label: 'Realms', href: '#realms' },
    { label: 'Aetheria', href: '#aetheria' },
  ]

  const realms: readonly IUiTreeNode[] = [
    {
      id: 'realm-aetheria',
      label: 'Aetheria',
      children: [
        {
          id: 'region-emberfall',
          label: 'Emberfall',
          children: [
            { id: 'site-cinder-keep', label: 'Cinder Keep', children: [] },
            { id: 'site-ashford-mill', label: 'Ashford Mill', children: [] },
          ],
        },
        {
          id: 'region-tidewater',
          label: 'Tidewater',
          children: [{ id: 'site-saltcrest', label: 'Saltcrest', children: [] }],
        },
      ],
    },
  ]

  const panels: readonly { label: string; tone: number }[] = [
    { label: 'Emberfall', tone: EUiTone.Info },
    { label: 'Tidewater', tone: EUiTone.Ok },
    { label: 'Cinder Keep', tone: EUiTone.Warn },
    { label: 'Saltcrest', tone: EUiTone.Rare },
    { label: 'Ashford Mill', tone: EUiTone.Neutral },
    { label: 'Pearl Vault', tone: EUiTone.Danger },
  ]

  function flipPage(next: number): void {
    flippedTo = String(next)
  }

  function pickSite(id: string): void {
    pickedId = id
  }
</script>

<ShowcaseSection
  id="wayfinding"
  title="Wayfinding"
  description="Where am I, how far along, what lies nearby. Roles paint every stroke; the tree's branch rows are UIDisclosures and only leaves pick."
  code={'<UIPagination bind:page pages={12} onchange={flipPage} />'}
>
  <ui-lab-group-label>Breadcrumb — the last crumb is where you stand</ui-lab-group-label>
  <UIBreadcrumb items={crumbs} />

  <ui-lab-group-label>Pagination — twelve pages, live</ui-lab-group-label>
  <UIPagination
    bind:page
    pages={12}
    onchange={flipPage}
  />
  <ui-lab-note class="mt-2">page = {page}{flippedTo === '' ? '' : ` · onchange saw ${flippedTo}`}</ui-lab-note>

  <ui-lab-group-label>Tree — three levels, leaves report the pick</ui-lab-group-label>
  <div class="max-w-sm">
    <UITree
      nodes={realms}
      onPick={pickSite}
    />
    <ui-lab-note class="mt-2">picked = {pickedId === '' ? '—' : pickedId}</ui-lab-note>
  </div>

  <ui-lab-group-label>Carousel — six chip panels, one viewport per step</ui-lab-group-label>
  <UICarousel>
    {#each panels as panel, index (index)}
      <ui-lab-tile class="h-36">
        <div class="flex flex-wrap items-center justify-center gap-2 px-6">
          <UIChip tone={panel.tone}>{panel.label}</UIChip>
          <UIChip>{index + 1}/6</UIChip>
        </div>
      </ui-lab-tile>
    {/each}
  </UICarousel>
</ShowcaseSection>
