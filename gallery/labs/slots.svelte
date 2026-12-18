<script lang="ts">
  import { UIBadge } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import { UIKbd } from '@openrollclient/ui'
  import { UISlot } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let picks = $state(0)

  function pick(): void {
    picks += 1
  }
</script>

<ShowcaseSection
  id="slots"
  title="Slots"
  description="Equipment sockets, structure only — the input trunk owns drag/drop. Empty reads dashed with a faint plus; pickable renders a real button; size is em-based so hosts scale it with font-size."
  code={'<UISlot filled={1} onPick={pick} label="Sword socket"><UIChip tone={EUiTone.Rare}>Sword</UIChip></UISlot>\n<UIKbd keys="Ctrl+K" />'}
>
  <ui-lab-group-label>2x4 loadout</ui-lab-group-label>
  <div class="grid w-fit grid-cols-4 gap-3">
    <UISlot filled={1}><UIChip>Sword</UIChip></UISlot>
    <UISlot
      filled={1}
      tone={EUiTone.Rare}><UIChip tone={EUiTone.Rare}>Gem</UIChip></UISlot
    >
    <UISlot />
    <UISlot tone={EUiTone.Info} />
    <UISlot onPick={pick} />
    <UISlot
      tone={EUiTone.Ok}
      onPick={pick}
    />
    <UISlot
      filled={1}
      onPick={pick}><UIChip>Ring</UIChip></UISlot
    >
    <UISlot
      label="Empty socket"
      onPick={pick}
    />
  </div>

  <ui-lab-group-label>
    Picked <UIBadge tone={picks > 0 ? EUiTone.Ok : EUiTone.Neutral}>{picks}</UIBadge>
  </ui-lab-group-label>

  <ui-lab-group-label>Kbd chords</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-6">
    <UIKbd keys="Esc" />
    <UIKbd keys="Ctrl+K" />
    <UIKbd keys="Shift+Click" />
  </div>
</ShowcaseSection>
