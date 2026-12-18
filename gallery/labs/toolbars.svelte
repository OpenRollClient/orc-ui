<script lang="ts">
  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UIIconButton } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { UIInput } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import { EUiToolbarGroupFlags, EUiToolButtonVariant } from '@openrollclient/ui'
  import { UIToolbar } from '@openrollclient/ui'
  import { UIToolbarGroup } from '@openrollclient/ui'
  import { UIToolbarSeparator } from '@openrollclient/ui'
  import { UIToolButton } from '@openrollclient/ui'
  import { EUiTooltipSide } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  interface ILabTool {
    name: number
    label: string
  }

  const PICK: readonly ILabTool[] = [{ name: EUiIconName.EditorSelect, label: 'Select' }]
  const BODY: readonly ILabTool[] = [
    { name: EUiIconName.EditorPlace, label: 'Place' },
    { name: EUiIconName.EditorMove, label: 'Move' },
    { name: EUiIconName.EditorRotate, label: 'Rotate' },
    { name: EUiIconName.EditorErase, label: 'Erase' },
  ]
  const GROUND: readonly ILabTool[] = [
    { name: EUiIconName.EditorPaint, label: 'Paint' },
    { name: EUiIconName.EditorElevate, label: 'Raise' },
  ]
  const TURNS: readonly number[] = [0, 90, 180, 270]

  let armed = $state<number>(EUiIconName.EditorSelect)
  let asked = $state(0)
  let turn = $state(90)
  let name = $state('Old Mill')
</script>

<ShowcaseSection
  id="toolbars"
  title="Toolbars"
  description="A toolbar is a forged BAND sized to its content: a brand at the head, groups of tool buttons in the middle, the actions at the tail. A tool button is an icon button that knows two things a plain button does not — that it is ARMED (the Commit face plus a bar under it, so the choice reads even on a skin that dims the face) and that it is on ALERT (a danger ring: the next press is the one that lands). Its tip is built in. Groups also stand alone: Spread shares a line equally, Stretch lets fields take the slack while buttons keep their size."
  code={'<UIToolbar label="Editor">\n  {#snippet brand()}<Icon name={EUiIconName.Hammer} /><strong>Old Town</strong>{/snippet}\n  <UIToolbarGroup><UIToolButton name={EUiIconName.EditorSelect} label="Select" armed={1} /></UIToolbarGroup>\n  <UIToolbarSeparator />\n  {#snippet actions()}<UIToolButton name={EUiIconName.Leave} intent={EUiButtonIntent.Destroy} alert={asked} label="Leave" />{/snippet}\n</UIToolbar>'}
>
  <ui-lab-group-label>The band — pick a tool, then press Leave twice</ui-lab-group-label>
  <div class="flex justify-center">
    <UIToolbar label="Editor">
      {#snippet brand()}
        <Icon
          name={EUiIconName.Hammer}
          label="Editor"
        />
        <strong>Old Town</strong>
        <UIChip
          tone={EUiTone.Info}
          density={EUiInputDensity.Compact}
          label="Template"
        />
      {/snippet}
      {#each [PICK, BODY, GROUND] as group, index (index)}
        {#if index > 0}
          <UIToolbarSeparator />
        {/if}
        <UIToolbarGroup>
          {#each group as tool (tool.name)}
            <UIToolButton
              name={tool.name}
              label={tool.label}
              armed={armed === tool.name ? 1 : 0}
              disabled={tool.name === EUiIconName.EditorElevate ? 1 : 0}
              onclick={() => (armed = tool.name)}
            />
          {/each}
        </UIToolbarGroup>
      {/each}
      {#snippet actions()}
        <UIToolButton
          name={EUiIconName.Undo}
          intent={EUiButtonIntent.Quiet}
          disabled={1}
          label="Undo"
        />
        <UIToolButton
          name={EUiIconName.Redo}
          intent={EUiButtonIntent.Quiet}
          label="Redo"
        />
        <UIToolbarSeparator />
        <UIToolButton
          name={EUiIconName.Save}
          intent={EUiButtonIntent.Commit}
          label="Save"
          tip="Cannot save · Blocking 1"
          disabled={1}
        />
        <UIToolButton
          name={EUiIconName.Leave}
          intent={EUiButtonIntent.Destroy}
          alert={asked}
          label="Leave"
          tip={asked === 1 ? 'Unsaved changes — click again to discard them' : 'Leave'}
          onclick={() => (asked = asked === 1 ? 0 : 1)}
        />
      {/snippet}
    </UIToolbar>
  </div>

  <ui-lab-group-label>Rail — quiet plates, square selection edge and lit hover</ui-lab-group-label>
  <UIToolbar
    label="Vertical editor tools"
    vertical={1}
  >
    <UIToolbarGroup>
      {#each BODY as tool (tool.name)}
        <UIToolButton
          variant={EUiToolButtonVariant.Rail}
          name={tool.name}
          label={tool.label}
          side={EUiTooltipSide.Right}
          armed={armed === tool.name ? 1 : 0}
          onclick={() => (armed = tool.name)}
        />
      {/each}
    </UIToolbarGroup>
    <UIToolbarSeparator />
    {#snippet actions()}
      <UIToolButton
        variant={EUiToolButtonVariant.Rail}
        name={EUiIconName.Save}
        label="Save"
        side={EUiTooltipSide.Right}
      />
    {/snippet}
  </UIToolbar>

  <ui-lab-group-label>Spread — a line shared equally</ui-lab-group-label>
  <div class="max-w-xs">
    <UIToolbarGroup
      flags={EUiToolbarGroupFlags.Spread}
      label="Turn"
    >
      {#each TURNS as quarter (quarter)}
        <UIButton
          intent={turn === quarter ? EUiButtonIntent.Commit : EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}
          label="Turn {quarter}°"
          onclick={() => (turn = quarter)}>{quarter}°</UIButton
        >
      {/each}
    </UIToolbarGroup>
  </div>

  <ui-lab-group-label>Stretch — the field takes the slack</ui-lab-group-label>
  <div class="max-w-xs">
    <UIToolbarGroup
      flags={EUiToolbarGroupFlags.Stretch}
      label="Name"
    >
      <UIInput
        bind:value={name}
        density={EUiInputDensity.Compact}
        placeholder="Name"
      />
      <UIIconButton
        name={EUiIconName.Check}
        intent={EUiButtonIntent.Quiet}
        label="Apply"
      />
    </UIToolbarGroup>
  </div>
</ShowcaseSection>
