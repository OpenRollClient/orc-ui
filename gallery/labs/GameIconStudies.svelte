<script lang="ts">
  import type { UiIconName } from '@openrollclient/ui'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { INPUT_DEVICES, inputLegend } from '@openrollclient/ui'
  import { EUiInputDevice } from '@openrollclient/ui'
  import { UIInputIcon } from '@openrollclient/ui'

  import ShowcaseSection from './ShowcaseSection.svelte'
  import './game-icon-studies.css'

  interface IGameIconEntry {
    name: UiIconName
    key: string
    label: string
    group: number
  }

  const EGameIconGroup = {
    All: 0,
    Creatures: 1,
    Equipment: 2,
    Character: 3,
    Editor: 4,
    Audio: 5,
    Navigation: 6,
  } as const

  function groupFor(name: UiIconName, key: string): number {
    if (name >= EUiIconName.Humanoid && name <= EUiIconName.CreatureUnknown) return EGameIconGroup.Creatures
    if ((name >= EUiIconName.Weapon && name <= EUiIconName.ItemGeneric) || (name >= EUiIconName.Helmet && name <= EUiIconName.Bracers)) return EGameIconGroup.Equipment
    if (
      (name >= EUiIconName.Health && name <= EUiIconName.Time) ||
      name === EUiIconName.Defense ||
      name === EUiIconName.Agility ||
      name === EUiIconName.Constitution ||
      name === EUiIconName.Charisma ||
      name === EUiIconName.Blinded ||
      name === EUiIconName.Level ||
      name === EUiIconName.Range ||
      name === EUiIconName.Hidden ||
      name === EUiIconName.Weight ||
      name === EUiIconName.Feather ||
      name === EUiIconName.Trait ||
      name === EUiIconName.Rest
    )
      return EGameIconGroup.Character
    if (key.startsWith('Editor') || (name >= EUiIconName.Floors && name <= EUiIconName.Hammer) || name === EUiIconName.Grid || name === EUiIconName.HexGrid) return EGameIconGroup.Editor
    if (key.startsWith('Audio') || name === EUiIconName.Feels) return EGameIconGroup.Audio
    return EGameIconGroup.Navigation
  }

  const icons: readonly IGameIconEntry[] = Object.entries(EUiIconName).map(([key, name]) => ({
    name,
    key,
    label: key.replace(/([a-z])([A-Z])/g, '$1 $2'),
    group: groupFor(name, key),
  }))

  const groups = [
    { id: EGameIconGroup.Creatures, title: 'Creature categories', description: 'Distinct silhouettes for creatures in the catalogue and on the board.' },
    { id: EGameIconGroup.Equipment, title: 'Equipment and inventory', description: 'Item categories and equipment slots at card, toolbar and inline sizes.' },
    { id: EGameIconGroup.Character, title: 'Character, combat and magic', description: 'Resources, movement, defense and ability symbols.' },
    { id: EGameIconGroup.Editor, title: 'World and editor tools', description: 'Placement, painting, terrain, maps and the tools used to build a scene.' },
    { id: EGameIconGroup.Audio, title: 'Sound and atmosphere', description: 'The audio lanes and the atmosphere controls.' },
    { id: EGameIconGroup.Navigation, title: 'Navigation, table life and utilities', description: 'Shared controls, party and account symbols, rewards, and table navigation.' },
  ].map(group => ({ ...group, entries: icons.filter(entry => entry.group === group.id) }))

  const sizes = [48, 24, 14]
  const plates = [
    { name: 'dark', label: 'Dark' },
    { name: 'light', label: 'Paper' },
  ]

  let selected = $state<number>(EGameIconGroup.All)
  const visibleGroups = $derived(groups.filter(group => selected === EGameIconGroup.All || group.id === selected))
  const visibleCount = $derived(visibleGroups.reduce((total, group) => total + group.entries.length, 0))

  function primaryInput(device: EUiInputDevice): string {
    if (device === EUiInputDevice.Keyboard) return 'e'
    if (device === EUiInputDevice.PlayStation) return 'face-cross'
    return 'face-a'
  }
</script>

<ui-game-icon-studies>
  <ui-game-icon-header>
    <ui-lab-kicker>Integrated game icons</ui-lab-kicker>
    <h1>The real icons, at the sizes we use.</h1>
    <p>{icons.length} registered names, each rendered through the shared icon component at 48, 24 and 14 pixels. Compare the same artwork against dark and paper surfaces.</p>
  </ui-game-icon-header>

  <ShowcaseSection
    id="game-icon-input-pairs"
    title="Game art beside input prompts"
    description="The same selection icon beside each device’s primary prompt. These are style specimens; they do not describe your active key bindings."
  >
    <ui-game-icon-pairs>
      {#each INPUT_DEVICES as device (device.id)}
        {@const input = primaryInput(device.id)}
        <ui-game-icon-pair>
          <ui-game-icon-pair-art>
            <Icon
              name={EUiIconName.EditorSelect}
              size={48}
              label="Select"
            />
            <UIInputIcon
              device={device.id}
              {input}
              label={inputLegend(input)}
              size={32}
            />
          </ui-game-icon-pair-art>
          <strong>{device.label}</strong>
          <span>Select</span>
        </ui-game-icon-pair>
      {/each}
    </ui-game-icon-pairs>
  </ShowcaseSection>

  <ui-game-icon-controls aria-label="Icon category">
    <UIButton
      intent={EUiButtonIntent.Quiet}
      density={EUiButtonDensity.Compact}
      pressed={selected === EGameIconGroup.All ? 1 : 0}
      onclick={() => (selected = EGameIconGroup.All)}>All {icons.length}</UIButton
    >
    {#each groups as group (group.id)}
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}
        pressed={selected === group.id ? 1 : 0}
        onclick={() => (selected = group.id)}>{group.title} · {group.entries.length}</UIButton
      >
    {/each}
  </ui-game-icon-controls>

  <ui-game-icon-summary role="status">Showing {visibleCount} of {icons.length} icons · 48 / 24 / 14 px · dark / paper</ui-game-icon-summary>

  {#each visibleGroups as group (group.id)}
    <ShowcaseSection
      id={`game-icon-group-${group.id}`}
      title={group.title}
      description={group.description}
    >
      <ui-game-icon-grid>
        {#each group.entries as entry (entry.name)}
          <ui-game-icon-specimen data-icon={entry.key}>
            <ui-game-icon-specimen-title>
              <strong>{entry.label}</strong>
              <span>{entry.name}</span>
            </ui-game-icon-specimen-title>
            <ui-game-icon-plates>
              {#each plates as plate (plate.name)}
                <ui-game-icon-plate class={plate.name}>
                  <ui-game-icon-density>
                    {#each sizes as pixels (pixels)}
                      <ui-game-icon-size>
                        <ui-game-icon-sample>
                          <Icon
                            name={entry.name}
                            label={`${entry.label}, ${pixels} pixels, ${plate.label} surface`}
                            size={pixels}
                          />
                        </ui-game-icon-sample>
                        <span>{pixels}</span>
                      </ui-game-icon-size>
                    {/each}
                  </ui-game-icon-density>
                  <span>{plate.label}</span>
                </ui-game-icon-plate>
              {/each}
            </ui-game-icon-plates>
          </ui-game-icon-specimen>
        {/each}
      </ui-game-icon-grid>
    </ShowcaseSection>
  {/each}
</ui-game-icon-studies>
