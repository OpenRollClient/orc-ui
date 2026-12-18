<script lang="ts">
  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { EUiTooltipSide } from '@openrollclient/ui'
  import { UITooltip } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
</script>

<ShowcaseSection
  id="tooltips"
  title="Tooltips"
  description="CSS hover and focus-within. No mouseenter, no delay timer. Side is a number, not a string; delayMs and fadeMs tune the wait and the fade per call site."
  code={'<UITooltip text="Appears above" side={EUiTooltipSide.Top}><UIButton>Top</UIButton></UITooltip>'}
>
  <div class="flex flex-wrap items-center gap-6">
    <UITooltip
      text="Appears above"
      side={EUiTooltipSide.Top}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Top</UILabel></UIButton
      >
    </UITooltip>
    <UITooltip
      text="Appears below"
      side={EUiTooltipSide.Bottom}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Bottom</UILabel></UIButton
      >
    </UITooltip>
    <UITooltip
      text="Appears left"
      side={EUiTooltipSide.Left}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Left</UILabel></UIButton
      >
    </UITooltip>
    <UITooltip
      text="Appears right"
      side={EUiTooltipSide.Right}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Right</UILabel></UIButton
      >
    </UITooltip>
    <UITooltip
      text="+5 to hit · 2d6+3 slashing"
      side={EUiTooltipSide.Top}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Longsword</UILabel></UIButton
      >
    </UITooltip>
    <UITooltip
      text="Micro-menu timing"
      side={EUiTooltipSide.Top}
      delayMs={30}
      fadeMs={120}
    >
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}><UILabel>Instant</UILabel></UIButton
      >
    </UITooltip>
  </div>
</ShowcaseSection>
