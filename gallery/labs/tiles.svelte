<script lang="ts">
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiTileVariant } from '@openrollclient/ui'
  import { UITile } from '@openrollclient/ui'
  import { UITileGrid } from '@openrollclient/ui'
  import { UITileGroup } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface ILabTile {
    id: string
    label: string
    cells: number
  }

  const BUILDINGS: readonly ILabTile[] = [
    { id: 'house', label: 'House', cells: 4 },
    { id: 'tavern', label: 'Tavern', cells: 6 },
    { id: 'tower', label: 'Watchtower', cells: 1 },
    { id: 'smithy', label: 'Smithy', cells: 2 },
  ]
  const PROPS: readonly ILabTile[] = [
    { id: 'cart', label: 'Cart', cells: 2 },
    { id: 'well', label: 'Well', cells: 1 },
    { id: 'barrels', label: 'Barrel stack', cells: 1 },
  ]

  let armed = $state('house')
</script>

<ShowcaseSection
  id="tiles"
  title="Tiles"
  description="A tile is a pickable CARD in a grid: a glyph, a name, and a small figure (a footprint, a count). Exactly one in a palette is armed and wears the Commit face; the rest wear Quiet. A tile group is a titled grid — the section title is the panel kit's, the grid fills the width with as many columns as fit."
  code={'<UITileGroup title="Buildings" icon={EUiIconName.Building}>\n  <UITile icon={EUiIconName.Building} label="House" badge="4" armed={armed === \'house\' ? 1 : 0} onPick={() => (armed = \'house\')} />\n</UITileGroup>'}
>
  <div class="flex max-w-md flex-col gap-4">
    <UITileGroup
      title="Buildings"
      icon={EUiIconName.Building}
    >
      {#each BUILDINGS as tile (tile.id)}
        <UITile
          icon={EUiIconName.Building}
          label={tile.label}
          badge={String(tile.cells)}
          armed={armed === tile.id ? 1 : 0}
          onPick={() => (armed = tile.id)}
        />
      {/each}
    </UITileGroup>
    <UITileGroup
      title="Props"
      icon={EUiIconName.Prop}
    >
      {#each PROPS as tile (tile.id)}
        <UITile
          icon={EUiIconName.Prop}
          label={tile.label}
          badge={String(tile.cells)}
          armed={armed === tile.id ? 1 : 0}
          onPick={() => (armed = tile.id)}
        />
      {/each}
    </UITileGroup>
  </div>

  <ui-lab-group-label>A bare grid — no glyph, no badge, one disabled</ui-lab-group-label>
  <div class="max-w-md">
    <UITileGrid label="Terrain">
      <UITile label="Grass" />
      <UITile
        label="Cobbles"
        armed={1}
      />
      <UITile
        label="Water"
        disabled={1}
      />
    </UITileGrid>
  </div>
  <ui-lab-group-label>Preview variant — larger artwork and readable catalogue names</ui-lab-group-label>
  <UITileGrid
    variant={EUiTileVariant.Preview}
    label="Preview catalogue"
  >
    {#each BUILDINGS as tile (tile.id)}
      <UITile
        variant={EUiTileVariant.Preview}
        icon={EUiIconName.Building}
        label={tile.label}
        badge={String(tile.cells)}
        armed={armed === tile.id ? 1 : 0}
        onPick={() => (armed = tile.id)}
      />
    {/each}
  </UITileGrid>
</ShowcaseSection>
