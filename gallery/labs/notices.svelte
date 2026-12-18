<script lang="ts">
  import { UIChip } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { EUiNoticeFlags } from '@openrollclient/ui'
  import { UINotice } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
</script>

<ShowcaseSection
  id="notices"
  title="Notices"
  description="A notice is ONE inline line that carries a tone — a verb's refusal, a finding, a note. The frame tints the way a toast's does and the fill stays faint so the copy reads; it is a live status region, not a floating layer, so it never needs its own input stamp. Quiet drops the frame for a help note or an empty state. Children replace the text when a line needs a chip or a glyph."
  code={'<UINotice tone={EUiTone.Danger} text="Refused · That id is already taken" />\n<UINotice flags={EUiNoticeFlags.Quiet} text="No map layers" />'}
>
  <ui-lab-group-label>Tone</ui-lab-group-label>
  <div class="flex max-w-sm flex-col gap-2">
    <UINotice text="Neutral — a note in the margin" />
    <UINotice
      tone={EUiTone.Info}
      text="Info — the town is a template; edits land on every seat"
    />
    <UINotice
      tone={EUiTone.Ok}
      text="Ok — saved"
    />
    <UINotice
      tone={EUiTone.Warn}
      text="Warn — a warning stands; save still goes through"
    />
    <UINotice
      tone={EUiTone.Danger}
      text="Refused · That id is already taken"
    />
    <UINotice
      tone={EUiTone.Rare}
      text="Rare — an arcane pocket, GM only"
    />
  </div>

  <ui-lab-group-label>With a glyph, or a chip — findings</ui-lab-group-label>
  <div class="flex max-w-sm flex-col gap-2">
    <UINotice
      tone={EUiTone.Warn}
      icon={EUiIconName.EditorTrap}
      text="A region runs a command nothing answers · placed-3"
    />
    <UINotice tone={EUiTone.Danger}>
      <UIChip
        tone={EUiTone.Danger}
        density={EUiInputDensity.Compact}
        label="Blocking"
      />
      <span>Two fixtures share a cell · placed-4</span>
    </UINotice>
    <UINotice tone={EUiTone.Warn}>
      <UIChip
        tone={EUiTone.Warn}
        density={EUiInputDensity.Compact}
        label="Warnings"
      />
      <span>A spawner names a creature the bestiary does not hold · rat-nest</span>
    </UINotice>
  </div>

  <ui-lab-group-label>Quiet — help and empty states</ui-lab-group-label>
  <div class="flex max-w-sm flex-col gap-2">
    <UINotice
      flags={EUiNoticeFlags.Quiet}
      text="No map layers"
    />
    <UINotice
      flags={EUiNoticeFlags.Quiet}
      text="Add a layer below — the URL field also takes a pasted image — or type /map <url> <cols> <rows> in the command line"
    />
  </div>

  <ui-lab-group-label>Roomy — a form or a page</ui-lab-group-label>
  <div class="flex max-w-sm flex-col gap-2">
    <UINotice
      tone={EUiTone.Danger}
      flags={EUiNoticeFlags.Roomy}
      text="Failed to authenticate. Check the email and the password."
    />
    <UINotice
      tone={EUiTone.Ok}
      flags={EUiNoticeFlags.Roomy}
      text="If that address has an account, a reset link is on its way."
    />
    <UINotice
      flags={EUiNoticeFlags.Roomy | EUiNoticeFlags.Quiet}
      text="Nothing matches that name."
    />
  </div>
</ShowcaseSection>
