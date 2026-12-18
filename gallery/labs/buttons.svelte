<script lang="ts">
  import { EUiButtonClip, EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UIIconButton } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import ButtonStyleStudies from './ButtonStyleStudies.svelte'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const invite = EUiButtonFlags.Highlighted
</script>

<ShowcaseSection
  id="buttons"
  title="Buttons"
  description="Five nine-slice refinements. Compare frames, ornaments and effects, or revisit the first six studies."
  code={'<UIButton clip={EUiButtonClip.Sheen} flags={EUiButtonFlags.Highlighted}><UILabel>Accept</UILabel></UIButton>'}
>
  <ButtonStyleStudies />

  <ui-lab-group-label>Current buttons · Intent</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-4">
    <UIButton intent={EUiButtonIntent.Commit}><UILabel>Commit</UILabel></UIButton>
    <UIButton intent={EUiButtonIntent.Quiet}><UILabel>Quiet</UILabel></UIButton>
    <UIButton intent={EUiButtonIntent.Ghost}><UILabel>Ghost</UILabel></UIButton>
    <UIButton intent={EUiButtonIntent.Destroy}><UILabel>Destroy</UILabel></UIButton>
  </div>

  <ui-lab-group-label>Hover · hold · click</ui-lab-group-label>
  <ui-lab-blurb class="mb-3 max-w-xl">Hover brightens the plate a little. Hold settles it. The label does not move.</ui-lab-blurb>
  <div class="flex flex-wrap items-center gap-4">
    <UIButton intent={EUiButtonIntent.Commit}><UILabel>Hover then press</UILabel></UIButton>
    <UIButton intent={EUiButtonIntent.Quiet}><UILabel>Hold me</UILabel></UIButton>
    <UIButton intent={EUiButtonIntent.Destroy}><UILabel>Click</UILabel></UIButton>
  </div>

  <ui-lab-group-label>Highlighted — invitation</ui-lab-group-label>
  <ui-lab-blurb class="mb-3 max-w-xl"> Stays on until the caller drops it. Invite is the knight pointer, smaller than the live cursor and rotated, tapping with the click frame. </ui-lab-blurb>
  <div class="flex flex-wrap items-center gap-8 pt-6">
    <UIButton flags={invite}><UILabel>Accept quest</UILabel></UIButton>
    <UIButton
      intent={EUiButtonIntent.Quiet}
      flags={invite}><UILabel>Continue</UILabel></UIButton
    >
    <UIButton
      intent={EUiButtonIntent.Destroy}
      flags={invite}><UILabel>Flee</UILabel></UIButton
    >
    <UIIconButton
      name={EUiIconName.Search}
      label="Search"
      intent={EUiButtonIntent.Commit}
      flags={invite}
    />
  </div>

  <ui-lab-group-label>Face clips</ui-lab-group-label>
  <ui-lab-blurb class="mb-3 max-w-xl">Five plate-only loops. If the words swim, the roots are wrong.</ui-lab-blurb>
  <div class="flex flex-wrap items-center gap-4">
    <UIButton clip={EUiButtonClip.Glow}><UILabel>Glow</UILabel></UIButton>
    <UIButton clip={EUiButtonClip.Sheen}><UILabel>Sheen</UILabel></UIButton>
    <UIButton clip={EUiButtonClip.Halo}><UILabel>Halo</UILabel></UIButton>
    <UIButton clip={EUiButtonClip.Ember}><UILabel>Ember</UILabel></UIButton>
    <UIButton clip={EUiButtonClip.Tide}><UILabel>Tide</UILabel></UIButton>
    <UIButton
      clip={EUiButtonClip.Sheen}
      flags={invite}><UILabel>Sheen + invite</UILabel></UIButton
    >
  </div>

  <ui-lab-group-label>Overlay — pennant and seal</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-10 pt-6">
    <UIButton overlay={inboxRibbon}><UILabel>Inbox</UILabel></UIButton>
    <UIButton
      intent={EUiButtonIntent.Quiet}
      overlay={newRibbon}><UILabel>Journal</UILabel></UIButton
    >
    <UIButton overlay={searchSeal}><UILabel>Find</UILabel></UIButton>
    <UIButton
      intent={EUiButtonIntent.Quiet}
      overlay={heroSeal}><UILabel>Party</UILabel></UIButton
    >
    <UIIconButton
      name={EUiIconName.Menu}
      label="Alerts"
      intent={EUiButtonIntent.Quiet}
      overlay={dotRibbon}
    />
    <UIButton
      flags={invite}
      overlay={inboxRibbon}><UILabel>Invite + ribbon</UILabel></UIButton
    >
  </div>

  <ui-lab-group-label>Icon variant</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIIconButton
      name={EUiIconName.Search}
      label="Search"
      intent={EUiButtonIntent.Commit}
    />
    <UIIconButton
      name={EUiIconName.Menu}
      label="Menu"
      intent={EUiButtonIntent.Quiet}
    />
    <UIIconButton
      name={EUiIconName.Close}
      label="Close"
    />
    <UIButton
      intent={EUiButtonIntent.Quiet}
      density={EUiButtonDensity.Compact}
    >
      <Icon name={EUiIconName.Search} />
      <UILabel>Search</UILabel>
    </UIButton>
  </div>

  <ui-lab-group-label>States</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-3">
    <UIButton loading><UILabel>Loading</UILabel></UIButton>
    <UIButton disabled><UILabel>Disabled</UILabel></UIButton>
    <UIButton density={EUiButtonDensity.Compact}><UILabel>Compact</UILabel></UIButton>
  </div>
</ShowcaseSection>

{#snippet inboxRibbon()}
  <ui-button-ribbon>3</ui-button-ribbon>
{/snippet}

{#snippet newRibbon()}
  <ui-button-ribbon>new</ui-button-ribbon>
{/snippet}

{#snippet dotRibbon()}
  <ui-button-ribbon>9</ui-button-ribbon>
{/snippet}

{#snippet searchSeal()}
  <ui-button-seal>
    <Icon
      name={EUiIconName.Search}
      label="Search"
    />
  </ui-button-seal>
{/snippet}

{#snippet heroSeal()}
  <ui-button-seal>
    <Icon
      name={EUiIconName.Characters}
      label="Party"
    />
  </ui-button-seal>
{/snippet}
