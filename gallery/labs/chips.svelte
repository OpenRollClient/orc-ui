<script lang="ts">
  import { EUiChipMotionFlags } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let gold = $state(12450)
  let filters = $state(['melee', 'ranged', 'arcane'])
  let picked = $state('melee')

  function drop(id: string): void {
    filters = filters.filter(entry => entry !== id)
  }
</script>

<ShowcaseSection
  id="chips"
  title="Chips"
  description="A chip is a TOKEN — it IS a small thing: an item carried, a currency, a condition, an active filter. It speaks the same forged language as the badge but is its interactive sibling: taller so it is a target, a medallion for identity, pickable (the whole token is the hit) and removable (the trailing ×). A badge MARKS something else and never takes input; a chip stands for itself and may. Flash fires when its amount ticks; Breathe holds attention while the token matters."
  code={'<UIChip tone={EUiTone.Warn} label="ORCoin" iconName={EUiIconName.Items} motion={EUiChipMotionFlags.Flash} flashKey={gold}><b>{gold}</b></UIChip>'}
>
  <ui-lab-group-label>Tone</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIChip>Neutral</UIChip>
    <UIChip tone={EUiTone.Info}>Info</UIChip>
    <UIChip tone={EUiTone.Ok}>Ok</UIChip>
    <UIChip tone={EUiTone.Warn}>Warn</UIChip>
    <UIChip tone={EUiTone.Danger}>Danger</UIChip>
    <UIChip tone={EUiTone.Rare}>Rare</UIChip>
  </div>

  <ui-lab-group-label>Icon medallion — the token's face</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIChip
      tone={EUiTone.Ok}
      label="Verified"
      iconName={EUiIconName.Check}>Verified</UIChip
    >
    <UIChip
      tone={EUiTone.Info}
      label="Characters"
      iconName={EUiIconName.Characters}>Party</UIChip
    >
    <UIChip
      tone={EUiTone.Warn}
      label="Items"
      iconName={EUiIconName.Items}>Carried</UIChip
    >
  </div>

  <ui-lab-group-label>Amount that ticks — Flash on change</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIChip
      tone={EUiTone.Warn}
      label="Gold"
      iconName={EUiIconName.Items}
      motion={EUiChipMotionFlags.Flash}
      flashKey={gold}
    >
      <b>{new Intl.NumberFormat('en').format(gold)}</b>
    </UIChip>
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (gold += 250)}>earn 250</button
    >
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (gold = Math.max(0, gold - 500))}>spend 500</button
    >
  </div>

  <ui-lab-group-label>Pickable — one token chosen from a row</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    {#each ['melee', 'ranged', 'arcane'] as id (id)}
      <UIChip
        label={id}
        selected={picked === id ? 1 : 0}
        onPick={() => (picked = id)}>{id}</UIChip
      >
    {/each}
  </div>

  <ui-lab-group-label>Removable — active filters taken off</ui-lab-group-label>
  <div class="flex min-h-8 flex-wrap items-center gap-3">
    {#each filters as id (id)}
      <UIChip
        tone={EUiTone.Info}
        label={id}
        onRemove={() => drop(id)}>{id}</UIChip
      >
    {/each}
    {#if filters.length === 0}
      <button
        type="button"
        class="rounded border border-white/10 px-2 py-0.5 text-xs"
        onclick={() => (filters = ['melee', 'ranged', 'arcane'])}>restore</button
      >
    {/if}
  </div>

  <ui-lab-group-label>States and density</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIChip
      tone={EUiTone.Rare}
      motion={EUiChipMotionFlags.Breathe}
      label="Attuned">Attuned</UIChip
    >
    <UIChip
      disabled={1}
      label="Spent"
      onPick={() => {}}>Spent</UIChip
    >
    <UIChip
      tone={EUiTone.Info}
      density={EUiInputDensity.Compact}
      label="Compact">Compact</UIChip
    >
  </div>
</ShowcaseSection>
