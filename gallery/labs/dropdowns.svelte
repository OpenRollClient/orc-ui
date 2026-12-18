<script lang="ts">
  import { UIField } from '@openrollclient/ui'
  import { EUiInputFlags } from '@openrollclient/ui'
  import { UIDropdown } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let klass = $state('')
  let searched = $state('')

  const options = [
    { value: 'fighter', label: 'Fighter' },
    { value: 'wizard', label: 'Wizard' },
    { value: 'rogue', label: 'Rogue' },
    { value: 'cleric', label: 'Cleric' },
    { value: 'ranger', label: 'Ranger' },
    { value: 'paladin', label: 'Paladin' },
    { value: 'bard', label: 'Bard' },
    { value: 'warlock', label: 'Warlock' },
  ]
</script>

<ShowcaseSection
  id="dropdowns"
  title="Select"
  description="A dropdown is an input of kind Select. Same well, same IconButton chrome, a menu of Quiet buttons."
  code={'<UIDropdown options={classes} bind:value flags={EUiInputFlags.Searchable} />'}
>
  <ui-input-lab>
    <UIField label="Class">
      {#snippet children(field)}
        <UIDropdown
          {options}
          bind:value={klass}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Choose a class"
        />
      {/snippet}
    </UIField>
    <UIField
      label="Searchable"
      hint={searched === '' ? '' : searched}
    >
      {#snippet children(field)}
        <UIDropdown
          {options}
          bind:value={searched}
          id={field.id}
          describedBy={field.describedBy}
          placeholder="Filter classes"
          flags={EUiInputFlags.Searchable}
        />
      {/snippet}
    </UIField>
  </ui-input-lab>
</ShowcaseSection>
