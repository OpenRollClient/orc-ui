<script lang="ts">
  import { EUiBadgeCut, EUiBadgeMotionFlags, EUiBadgeOrnament } from '@openrollclient/ui'
  import { UIBadge } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let unread = $state(3)

  /** Mirrors `ERarityFlags` / `EAbilityFamilyFlags` — the lab stands in for the
   *  entity data a real caller already holds. */
  const RARITY = { common: 1 << 10, uncommon: 1 << 11, rare: 1 << 12, veryRare: 1 << 13, legendary: 1 << 14, artifact: 1 << 15 }
  const SCHOOL = { abjuration: 1 << 0, evocation: 1 << 4, illusion: 1 << 5, necromancy: 1 << 6 }

  const CUTS: readonly { cut: number; name: string }[] = [
    { cut: EUiBadgeCut.Default, name: 'Default' },
    { cut: EUiBadgeCut.Plaque, name: 'Plaque' },
    { cut: EUiBadgeCut.Pennant, name: 'Pennant' },
  ]

  const TONES: readonly { tone: number; name: string }[] = [
    { tone: EUiTone.Neutral, name: 'Neutral' },
    { tone: EUiTone.Info, name: 'Info' },
    { tone: EUiTone.Ok, name: 'Ok' },
    { tone: EUiTone.Warn, name: 'Warn' },
    { tone: EUiTone.Danger, name: 'Danger' },
    { tone: EUiTone.Rare, name: 'Rare' },
  ]

  /** Each ornament with the purpose it was cut for. */
  const ORNAMENTS: readonly { ornament: number; tone: number; label: string }[] = [
    { ornament: EUiBadgeOrnament.Dot, tone: EUiTone.Ok, label: 'Online' },
    { ornament: EUiBadgeOrnament.Diamond, tone: EUiTone.Info, label: 'Tier 3' },
    { ornament: EUiBadgeOrnament.Spark, tone: EUiTone.Rare, label: 'Attuned' },
    { ornament: EUiBadgeOrnament.Star, tone: EUiTone.Warn, label: 'Renown' },
    { ornament: EUiBadgeOrnament.Swords, tone: EUiTone.Danger, label: 'Hostile' },
    { ornament: EUiBadgeOrnament.Skull, tone: EUiTone.Danger, label: 'Cursed' },
    { ornament: EUiBadgeOrnament.Dagger, tone: EUiTone.Neutral, label: 'Slain' },
    { ornament: EUiBadgeOrnament.Moon, tone: EUiTone.Info, label: 'Resting' },
    { ornament: EUiBadgeOrnament.Flag, tone: EUiTone.Ok, label: 'Quest' },
    { ornament: EUiBadgeOrnament.Alert, tone: EUiTone.Warn, label: 'Exposed' },
  ]
</script>

<ShowcaseSection
  id="badges"
  title="Badges"
  description="A badge is a MARK, never a control: it annotates something else — a status tone, a live count, or the entity's own domain identity (given rarity/school flags, it resolves the role itself). Every badge is the forged plaque: a tone frame around a flat fill in the mark face, spiked by default, with Plaque and Pennant as the alternate cuts. A leading ornament sigil gives the purpose a shape before the words do. Motion is its only liveliness: Ping says look here, Flash says the value moved, Breathe says this state is ongoing."
  code={'<UIBadge tone={EUiTone.Danger} ornament={EUiBadgeOrnament.Skull}>Cursed</UIBadge>'}
>
  <ui-lab-group-label>Cuts × tones — Default is the badge</ui-lab-group-label>
  {#each CUTS as entry (entry.cut)}
    <div class="mb-3 flex flex-wrap items-center gap-3">
      <ui-lab-note class="w-16">{entry.name}</ui-lab-note>
      {#each TONES as t (t.tone)}
        <UIBadge
          tone={t.tone}
          cut={entry.cut}>{t.name}</UIBadge
        >
      {/each}
    </div>
  {/each}

  <ui-lab-group-label>Ornaments — the sigil carries the purpose</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    {#each ORNAMENTS as entry (entry.ornament)}
      <UIBadge
        tone={entry.tone}
        ornament={entry.ornament}>{entry.label}</UIBadge
      >
    {/each}
  </div>
  <div class="mt-3 flex flex-wrap items-center gap-3">
    {#each ORNAMENTS as entry (entry.ornament)}
      <UIBadge
        tone={entry.tone}
        ornament={entry.ornament}
        cut={EUiBadgeCut.Pennant}>{entry.label}</UIBadge
      >
    {/each}
  </div>

  <ui-lab-group-label>Density</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIBadge
      tone={EUiTone.Info}
      density={EUiInputDensity.Compact}>Marked</UIBadge
    >
    <UIBadge tone={EUiTone.Info}>Comfortable</UIBadge>
    <UIBadge
      tone={EUiTone.Info}
      cut={EUiBadgeCut.Plaque}
      density={EUiInputDensity.Compact}>Marked</UIBadge
    >
    <UIBadge
      tone={EUiTone.Info}
      cut={EUiBadgeCut.Pennant}
      density={EUiInputDensity.Compact}>Marked</UIBadge
    >
  </div>

  <ui-lab-group-label>Rarity — the badge is given flags, not a colour</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIBadge rarity={RARITY.common}>Common</UIBadge>
    <UIBadge rarity={RARITY.uncommon}>Uncommon</UIBadge>
    <UIBadge rarity={RARITY.rare}>Rare</UIBadge>
    <UIBadge rarity={RARITY.veryRare}>Very Rare</UIBadge>
    <UIBadge
      rarity={RARITY.legendary}
      ornament={EUiBadgeOrnament.Diamond}>Legendary</UIBadge
    >
    <UIBadge
      rarity={RARITY.artifact}
      ornament={EUiBadgeOrnament.Spark}>Artifact</UIBadge
    >
  </div>
  <div class="mt-3 flex flex-wrap items-center gap-3">
    <UIBadge rarity={RARITY.common | RARITY.legendary}>Dominant tier wins</UIBadge>
    <UIBadge
      rarity={RARITY.legendary}
      obscured={1}>Unidentified</UIBadge
    >
  </div>

  <ui-lab-group-label>School</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIBadge school={SCHOOL.abjuration}>Abjuration</UIBadge>
    <UIBadge school={SCHOOL.evocation}>Evocation</UIBadge>
    <UIBadge school={SCHOOL.necromancy}>Necromancy</UIBadge>
    <UIBadge school={SCHOOL.illusion}>Illusion</UIBadge>
  </div>

  <ui-lab-group-label>Count mark</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIBadge
      tone={EUiTone.Danger}
      round={1}>3</UIBadge
    >
    <UIBadge
      tone={EUiTone.Danger}
      round={1}
      cut={EUiBadgeCut.Plaque}>9+</UIBadge
    >
    <UIBadge
      tone={EUiTone.Info}
      round={1}
      density={EUiInputDensity.Compact}>1</UIBadge
    >
  </div>

  <ui-lab-group-label>Motion — Ping looks, Flash moves, Breathe lasts</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-4">
    <UIBadge
      tone={EUiTone.Warn}
      motion={EUiBadgeMotionFlags.Ping}
      ornament={EUiBadgeOrnament.Alert}>Your turn</UIBadge
    >
    <UIBadge
      tone={EUiTone.Danger}
      round={1}
      motion={EUiBadgeMotionFlags.Flash}
      flashKey={unread}>{unread}</UIBadge
    >
    <UIBadge
      tone={EUiTone.Rare}
      motion={EUiBadgeMotionFlags.Breathe}
      ornament={EUiBadgeOrnament.Spark}>Attuned</UIBadge
    >
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (unread += 1)}>bump count</button
    >
  </div>
</ShowcaseSection>
