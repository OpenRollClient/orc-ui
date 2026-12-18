<script lang="ts">
  import { EUiButtonIntent } from '@openrollclient/ui'
  import { UIIconButton } from '@openrollclient/ui'
  import { UIChip } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { UIPanel } from '@openrollclient/ui'
  import { UIPanelSection } from '@openrollclient/ui'
  import { UIReadout } from '@openrollclient/ui'
  import { UISlider } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import { EUiWindowFlags } from '@openrollclient/ui'
  import { UIWindow } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let height = $state(1.5)
</script>

<ShowcaseSection
  id="panels"
  title="Panels"
  description="A panel is a UIWindow. Entity cards live under ORCards. There is no second glass kit."
  code="<UIWindow title=&quot;Stats&quot;><UILabel>Strength 18</UILabel></UIWindow>"
>
  <div class="grid gap-4 md:grid-cols-3">
    <UIWindow title="Default">
      <UILabel>Raised plate over the board. Same host as Settings and the rail.</UILabel>
    </UIWindow>
    <UIWindow
      title="Parchment"
      flags={EUiWindowFlags.Parchment}
    >
      <UILabel>Parchment is a window flag, not a theme.</UILabel>
    </UIWindow>
    <UIWindow
      title="Fill"
      flags={EUiWindowFlags.Fill}
    >
      <UILabel>Fill occupies the cell it is mounted in.</UILabel>
    </UIWindow>
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="dense-panels"
  title="Dense panels"
  description="UIPanel is the same window at HUD scale — EUiWindowFlags.Dense — with a title ROW instead of a display title: a glyph, the name, a small kicker figure, and a trailing action cell. Its content is a stacked column; UIPanelSection titles a cluster inside it and carries a tone. A tab window wears Dense the same way, and its strip stays on one scrolling row."
  code={'<UIPanel title="Floors" icon={EUiIconName.Floors}>\n  {#snippet action()}<UIIconButton name={EUiIconName.FloorAdd} label="Add floor" />{/snippet}\n  <UIPanelSection title="Height" icon={EUiIconName.EditorElevate}><UISlider bind:value={height} min={0} max={6} step={0.5} /></UIPanelSection>\n</UIPanel>'}
>
  <div class="grid gap-4 md:grid-cols-2">
    <div class="h-64">
      <UIPanel
        title="Floors"
        icon={EUiIconName.Floors}
      >
        {#snippet action()}
          <UIIconButton
            name={EUiIconName.FloorAdd}
            intent={EUiButtonIntent.Quiet}
            label="Add floor"
          />
        {/snippet}
        <UILabel>A dense window: tight head, stacked content, the plate's own frame.</UILabel>
      </UIPanel>
    </div>
    <div class="h-64">
      <UIPanel
        title="Old Mill"
        icon={EUiIconName.Building}
        kicker="placed-3"
      >
        {#snippet action()}
          <UIChip
            tone={EUiTone.Info}
            density={EUiInputDensity.Compact}
            iconName={EUiIconName.District}
            label="District"
          />
        {/snippet}
        <UIReadout
          label="Cell"
          value="6, 6"
        />
        <UIReadout
          label="Grid"
          value="ground"
        />
        <UIPanelSection
          title="Height"
          icon={EUiIconName.EditorElevate}
        >
          <UISlider
            bind:value={height}
            min={0}
            max={6}
            step={0.5}
            label="Height"
          />
        </UIPanelSection>
        <UIPanelSection
          title="Problems"
          icon={EUiIconName.EditorTrap}
          tone={EUiTone.Danger}
        >
          <UILabel>A toned section title — the list under it is the notice kit's.</UILabel>
        </UIPanelSection>
      </UIPanel>
    </div>
  </div>
</ShowcaseSection>
