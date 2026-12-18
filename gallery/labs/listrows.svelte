<script lang="ts">
  import { EUiButtonIntent } from '@openrollclient/ui'
  import { UIIconButton } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { EUiListRowFlags } from '@openrollclient/ui'
  import { UIList } from '@openrollclient/ui'
  import { UIListItem } from '@openrollclient/ui'
  import { UIListRow } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface ILabFloor {
    id: string
    level: string
    staff: number
  }

  const FLOORS: readonly ILabFloor[] = [
    { id: 'ground', level: '0', staff: 0 },
    { id: 'tower-2f', level: '2.2', staff: 0 },
    { id: 'ambush-shelf', level: '0', staff: 1 },
  ]

  let cleanRow = $state('tower-2f')
  let active = $state('ground')
  let region = $state('pit')
  let maps = $state(['old-town.png', 'sewers.jpg'])
</script>

<ShowcaseSection
  id="listrows"
  title="List rows"
  description="A list row is a glyph, a title over its line, a small mark, a trailing figure, and controls after it. PICKABLE rows are one wide button each — the armed one wears Commit, the idle face is the caller's (Quiet by default, Ghost for a rail of floors). FRAMED rows are records: nothing in them is a button but the trailing actions. Extra body (chips, a note) sits under the meta line."
  code={'<UIList label="Floors">\n  <UIListRow title="tower-2f" tag="GM" figure="2.2" intent={EUiButtonIntent.Ghost} armed={active === \'tower-2f\' ? 1 : 0} onPick={() => (active = \'tower-2f\')}>\n    {#snippet actions()}<UIIconButton name={EUiIconName.Remove} label="Remove floor" />{/snippet}\n  </UIListRow>\n</UIList>'}
>
  <ui-lab-group-label>Pickable, Ghost idle — a rail of floors</ui-lab-group-label>
  <div class="max-w-xs">
    <UIList label="Floors">
      {#each FLOORS as floor (floor.id)}
        <UIListRow
          title={floor.id}
          tag={floor.staff === 1 ? 'GM' : ''}
          figure={floor.level}
          intent={EUiButtonIntent.Ghost}
          armed={active === floor.id ? 1 : 0}
          onPick={() => (active = floor.id)}
        >
          {#snippet actions()}
            {#if floor.id !== 'ground'}
              <UIIconButton
                name={EUiIconName.Remove}
                intent={EUiButtonIntent.Quiet}
                label="Remove floor"
              />
            {/if}
          {/snippet}
        </UIListRow>
      {/each}
    </UIList>
  </div>

  <ui-lab-group-label>Pickable, Quiet idle — a catalogue with meta and chips</ui-lab-group-label>
  <div class="max-w-sm">
    <UIList label="Regions">
      <UIListRow
        icon={EUiIconName.Region}
        title="Spike pit"
        meta="A trap that fires on enter"
        armed={region === 'pit' ? 1 : 0}
        onPick={() => (region = 'pit')}
      />
      <UIListRow
        icon={EUiIconName.Region}
        title="Cold cellar"
        meta="Room tone, runs nothing"
        armed={region === 'cellar' ? 1 : 0}
        onPick={() => (region = 'cellar')}
      />
      <UIListRow
        icon={EUiIconName.EditorSpawner}
        title="Rat nest"
        meta="Three rats when the party arrives"
        armed={region === 'rats' ? 1 : 0}
        onPick={() => (region = 'rats')}
      >
        <UIChip
          density={EUiInputDensity.Compact}
          label="3 × giant-rat"
        />
        <UIChip
          tone={EUiTone.Ok}
          density={EUiInputDensity.Compact}
          label="On arrival"
        />
      </UIListRow>
    </UIList>
  </div>

  <ui-lab-group-label>Framed records with trailing actions</ui-lab-group-label>
  <div class="max-w-sm">
    <UIList label="Maps">
      {#each maps as map, index (map)}
        <UIListRow
          icon={EUiIconName.Map}
          title={map}
          meta="20 × 20 · 0, 0"
          flags={EUiListRowFlags.Framed}
        >
          {#snippet actions()}
            <UIIconButton
              name={EUiIconName.MoveUp}
              intent={EUiButtonIntent.Quiet}
              disabled={index === 0}
              label="Move up"
            />
            <UIIconButton
              name={EUiIconName.MoveDown}
              intent={EUiButtonIntent.Quiet}
              disabled={index === maps.length - 1}
              label="Move down"
            />
            <UIIconButton
              name={EUiIconName.Remove}
              intent={EUiButtonIntent.Destroy}
              label="Remove"
              onclick={() => (maps = maps.filter(entry => entry !== map))}
            />
          {/snippet}
        </UIListRow>
      {/each}
    </UIList>
    {#if maps.length === 0}
      <button
        type="button"
        class="mt-3 rounded border border-white/10 px-2 py-0.5 text-xs"
        onclick={() => (maps = ['old-town.png', 'sewers.jpg'])}>restore</button
      >
    {/if}
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="clean-list-rows"
  title="Clean list rows — General quick menu"
  description="Native ul/li rows with the item tabs' shared hover shine, a square selection line, and optional trailing content. These are the General quick menu's row component."
>
  <UIList
    semantic
    label="Clean floor rows"
    class="max-w-sm"
  >
    {#each FLOORS as floor (floor.id)}
      <li>
        <UIListItem
          label={floor.id}
          selected={cleanRow === floor.id}
          onClick={() => (cleanRow = floor.id)}
        >
          {#snippet trailing()}<span>{floor.level}</span>{/snippet}
        </UIListItem>
      </li>
    {/each}
    <li>
      <UIListItem
        label="Locked floor"
        disabled
      />
    </li>
  </UIList>
</ShowcaseSection>
