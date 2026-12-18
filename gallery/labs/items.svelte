<script lang="ts">
  import { EUiItemOrientation, EUiItemSelect, EUiItemVariant } from '@openrollclient/ui'
  import { UIItem } from '@openrollclient/ui'
  import { UIItemGroup } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { UIList } from '@openrollclient/ui'
  import { UIListItem } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface IRow {
    slug: string
    name: string
    desc: string
    flag: number
    icon: number
  }

  const EDemoSkillFlags = {
    None: 0,
    Athletics: 1 << 0,
    Arcana: 1 << 1,
    Stealth: 1 << 2,
    Locked: 1 << 3,
  } as const

  const ROWS: IRow[] = [
    { slug: 'athletics', name: 'Athletics', desc: 'Climbing, jumping, swimming — the body against the world.', flag: EDemoSkillFlags.Athletics, icon: EUiIconName.Characters },
    { slug: 'arcana', name: 'Arcana', desc: 'Recalling lore about spells, magic items and planes.', flag: EDemoSkillFlags.Arcana, icon: EUiIconName.Items },
    { slug: 'stealth', name: 'Stealth', desc: 'Going unseen and unheard when it matters.', flag: EDemoSkillFlags.Stealth, icon: EUiIconName.Search },
    { slug: 'locked', name: 'Locked', desc: 'Disabled: not selectable.', flag: EDemoSkillFlags.Locked, icon: EUiIconName.Close },
  ]

  let vDefault = $state(EDemoSkillFlags.Arcana)
  let vPlaque = $state(EDemoSkillFlags.Arcana)
  let vList = $state(EDemoSkillFlags.Athletics)
  let vTiles = $state(EDemoSkillFlags.Stealth)
  let vLedger = $state(EDemoSkillFlags.Arcana)
  let vMedallions = $state(EDemoSkillFlags.Athletics)
  let vToggle = $state(EDemoSkillFlags.None)
  let vMulti = $state(EDemoSkillFlags.Athletics | EDemoSkillFlags.Stealth)
  let vPlaqueH = $state(EDemoSkillFlags.Arcana)
  let vListH = $state(EDemoSkillFlags.Athletics)
  let vTilesH = $state(EDemoSkillFlags.Stealth)
  let vLedgerH = $state(EDemoSkillFlags.Arcana)
  let vMedallionsV = $state(EDemoSkillFlags.Athletics)
  let vTabsH = $state(EDemoSkillFlags.Arcana)
  let listRow = $state('arcana')
  let vTabsV = $state(EDemoSkillFlags.Athletics)

  function decode(value: number): string {
    const names = ROWS.filter(row => (value & row.flag) === row.flag).map(row => row.name)
    return `0b${value.toString(2).padStart(4, '0')} (${value})${names.length > 0 ? ` = ${names.join(' | ')}` : ''}`
  }
</script>

{#snippet rowIcon(row: IRow)}
  <Icon
    name={row.icon}
    label={row.name}
  />
{/snippet}

{#snippet rowBody(row: IRow)}
  <h3 class="text-sm font-bold">{row.name}</h3>
  <p class="text-xs opacity-70">{row.desc}</p>
{/snippet}

{#snippet nameOnly(row: IRow)}
  <span>{row.name}</span>
{/snippet}

{#snippet rows(disabled: boolean)}
  {#each ROWS as row (row.slug)}
    <UIItem
      data={row}
      flag={row.flag}
      disabled={disabled && row.slug === 'locked'}
      icon={rowIcon}
    >
      {@render rowBody(row)}
    </UIItem>
  {/each}
{/snippet}

<ShowcaseSection
  id="default"
  title="0 · Default"
  description="The group with nothing picked for it — explicitly the default wardrobe (plaque) and the default logic (single). What you get when you choose nothing."
>
  <UIItemGroup
    bind:value={vDefault}
    class="max-w-md"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vDefault)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="plaque"
  title="1 · Plaque"
  description="Forged rows with chamfered ends — selection is a surface change: the whole plaque takes the action wash, the seal stamps in, hover runs a shine."
>
  <UIItemGroup
    variant={EUiItemVariant.Plaque}
    bind:value={vPlaque}
    class="max-w-md"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vPlaque)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="list"
  title="2 · List"
  description="The radio rail, refined: attached rows, dot in the content flow, selected row tinted."
>
  <UIItemGroup
    variant={EUiItemVariant.List}
    bind:value={vList}
    class="max-w-md"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vList)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="tiles"
  title="3 · Tiles"
  description="A choice grid: big medallion, centered label, selected tile lifts with a crown glow and a corner seal."
>
  <UIItemGroup
    variant={EUiItemVariant.Tiles}
    bind:value={vTiles}
    class="max-w-lg"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vTiles)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="ledger"
  title="4 · Ledger"
  description="Quiet hairline rows for dense lists — selection is a gold-edged wash from the left."
>
  <UIItemGroup
    variant={EUiItemVariant.Ledger}
    bind:value={vLedger}
    class="max-w-md"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vLedger)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="medallions"
  title="5 · Medallions"
  description="The skill-wheel rail: icon coins with tiny labels; the chosen coin scales up and glows."
>
  <UIItemGroup
    variant={EUiItemVariant.Medallions}
    bind:value={vMedallions}
  >
    {#each ROWS as row (row.slug)}
      <UIItem
        data={row}
        flag={row.flag}
        disabled={row.slug === 'locked'}
        icon={rowIcon}
      >
        {@render nameOnly(row)}
      </UIItem>
    {/each}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vMedallions)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="logic-toggle"
  title="Logic · Toggle"
  description="Single-or-none: picking the selected row clears it back to zero."
>
  <UIItemGroup
    mode={EUiItemSelect.Toggle}
    bind:value={vToggle}
    class="max-w-md"
  >
    {@render rows(false)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vToggle)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="logic-multi"
  title="Logic · Multi (bitwise)"
  description="Every pick flips that item's bit — the group value IS an E*Flags number, ready for core."
>
  <UIItemGroup
    mode={EUiItemSelect.Multi}
    variant={EUiItemVariant.Tiles}
    bind:value={vMulti}
    class="max-w-lg"
  >
    {@render rows(false)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vMulti)}</strong></p>
</ShowcaseSection>

{#snippet coins(disabled: boolean)}
  {#each ROWS as row (row.slug)}
    <UIItem
      data={row}
      flag={row.flag}
      disabled={disabled && row.slug === 'locked'}
      icon={rowIcon}
    >
      {@render nameOnly(row)}
    </UIItem>
  {/each}
{/snippet}

<ShowcaseSection
  id="plaque-h"
  title="H · Plaque"
  description="Plaques attached side by side — same forged surface, radii moved to the run's ends."
>
  <UIItemGroup
    variant={EUiItemVariant.Plaque}
    orientation={EUiItemOrientation.Horizontal}
    bind:value={vPlaqueH}
    class="max-w-2xl"
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vPlaqueH)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="list-h"
  title="H · List"
  description="The radio rail rotated: attached cells sharing side hairlines."
>
  <UIItemGroup
    variant={EUiItemVariant.List}
    orientation={EUiItemOrientation.Horizontal}
    bind:value={vListH}
    class="max-w-2xl"
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vListH)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="tiles-h"
  title="H · Tiles"
  description="Tiles as a scrolling row instead of a wrapping grid."
>
  <UIItemGroup
    variant={EUiItemVariant.Tiles}
    orientation={EUiItemOrientation.Horizontal}
    bind:value={vTilesH}
    class="max-w-2xl"
  >
    {@render rows(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vTilesH)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="ledger-h"
  title="H · Ledger"
  description="The hairline row turned rail — the gold edge becomes an underline, the wash rises from it. This is the tab-header look."
>
  <UIItemGroup
    variant={EUiItemVariant.Ledger}
    orientation={EUiItemOrientation.Horizontal}
    bind:value={vLedgerH}
    class="max-w-2xl"
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vLedgerH)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="medallions-v"
  title="V · Medallions"
  description="The coin rail stood upright — a side toolbar of skills."
>
  <UIItemGroup
    variant={EUiItemVariant.Medallions}
    orientation={EUiItemOrientation.Vertical}
    bind:value={vMedallionsV}
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vMedallionsV)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="tabs-h"
  title="6 · Tabs (horizontal)"
  description="The window-header wardrobe: transparent cells over one hairline, caps labels, the pick underlined in action ink. UITabWindow strips wear this same grammar."
>
  <UIItemGroup
    variant={EUiItemVariant.Tabs}
    orientation={EUiItemOrientation.Horizontal}
    bind:value={vTabsH}
    class="max-w-2xl"
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vTabsH)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="tabs-v"
  title="6 · Tabs (vertical)"
  description="The same grammar as a side rail: hairline on the right, the pick carries a left ink bar and a wash bleeding toward the body."
>
  <UIItemGroup
    variant={EUiItemVariant.Tabs}
    orientation={EUiItemOrientation.Vertical}
    bind:value={vTabsV}
    class="max-w-56"
  >
    {@render coins(true)}
  </UIItemGroup>
  <p class="mt-3 text-xs opacity-70">value = <strong>{decode(vTabsV)}</strong></p>
</ShowcaseSection>

<ShowcaseSection
  id="list-rows"
  title="7 · List rows"
  description="Clean ul/li rows with the vertical tabs' hover shine and a square active edge. The General quick menu uses this same component; icons, trailing shortcuts and disabled rows are optional."
>
  <UIList
    semantic
    label="List row examples"
    class="max-w-sm"
  >
    {#each ROWS as row (row.slug)}
      <li>
        <UIListItem
          label={row.name}
          selected={listRow === row.slug}
          disabled={row.slug === 'locked'}
          onClick={() => (listRow = row.slug)}
        >
          {#snippet icon()}{@render rowIcon(row)}{/snippet}
          {#snippet trailing()}{#if row.slug === 'arcana'}<kbd>[ctrl k]</kbd>{/if}{/snippet}
        </UIListItem>
      </li>
    {/each}
  </UIList>
</ShowcaseSection>
