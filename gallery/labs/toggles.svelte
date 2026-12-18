<script lang="ts">
  import { EUiBadgeOrnament } from '@openrollclient/ui'
  import { UIBadge } from '@openrollclient/ui'
  import { UICheck } from '@openrollclient/ui'
  import { EUiFieldLayout } from '@openrollclient/ui'
  import { UIField } from '@openrollclient/ui'
  import { UIFieldGroup } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { UIDropdown } from '@openrollclient/ui'
  import { EUiSliderLabelFont } from '@openrollclient/ui'
  import { UISlider } from '@openrollclient/ui'
  import { UIToggle } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let notify = $state(0)
  let compact = $state(1)
  let quality = $state('high')
  let scale = $state(75)
  let agree = $state(0)
</script>

<ShowcaseSection
  id="toggles"
  title="Toggles"
  description="Switch is track + thumb. Checkbox is a sibling mark. Checked, unchecked and disabled marks share a baseline. Field groups align switches, dropdowns and sliders."
  code={'<UIToggle bind:checked={on} label="Notifications" />'}
>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-8">
      <UIToggle
        bind:checked={notify}
        label="Notifications"
      />
      <UIToggle
        bind:checked={compact}
        density={EUiInputDensity.Compact}
        label="Compact"
      />
      <UIToggle
        checked={0}
        disabled={1}
        label="Locked"
      />
    </div>
    <ui-lab-group-label>Checkboxes — aligned in every state</ui-lab-group-label>
    <ui-check-lab>
      <UICheck
        bind:checked={agree}
        label="Unchecked"
      />
      <UICheck
        checked={1}
        label="Checked"
      />
      <UICheck
        checked={0}
        disabled={1}
        label="Disabled off"
      />
      <UICheck
        checked={1}
        disabled={1}
        label="Disabled on"
      />
    </ui-check-lab>
    <ui-lab-group-label>Aligned settings group — one shared control column</ui-lab-group-label>
    <UIFieldGroup
      label="Aligned settings example"
      uniform={1}
    >
      <UIField
        layout={EUiFieldLayout.Row}
        label="Quality"
        hint="Dropdowns and sliders share the same column edges."
      >
        {#snippet children(slot)}
          <UIDropdown
            id={slot.id}
            describedBy={slot.describedBy}
            options={[
              { value: 'high', label: 'High' },
              { value: 'low', label: 'Low' },
            ]}
            bind:value={quality}
          />
        {/snippet}
      </UIField>
      <UISlider
        labelFont={EUiSliderLabelFont.Ui}
        label="Render scale"
        bind:value={scale}
      />
      <UIField
        layout={EUiFieldLayout.Row}
        label="Contact shadows"
        hint="A switch starts beside its label, in the value column."
      >
        {#snippet children(slot)}
          <UIToggle
            id={slot.id}
            describedBy={slot.describedBy}
            bind:checked={notify}
          />
        {/snippet}
      </UIField>
    </UIFieldGroup>
    <UIBadge
      tone={notify === 1 ? EUiTone.Ok : EUiTone.Neutral}
      ornament={EUiBadgeOrnament.Dot}
    >
      {notify === 1 ? 'On' : 'Off'}
    </UIBadge>
  </div>
</ShowcaseSection>
