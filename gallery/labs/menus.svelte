<script lang="ts">
  import type { IUiMenuItem } from '@openrollclient/ui'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { UIContextMenu } from '@openrollclient/ui'
  import { UIMenu } from '@openrollclient/ui'
  import { EUiTooltipSide } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const loot: readonly IUiMenuItem[] = [
    { id: 'take', label: 'Take', disabled: 0 },
    { id: 'inspect', label: 'Inspect', disabled: 0 },
    { id: 'sell', label: 'Sell', disabled: 1 },
  ]

  let picked = $state('')
</script>

<ShowcaseSection
  id="menus"
  title="Menus"
  description="Anchored popover + context menu. Items are real buttons; a dismissed layer rides the one escape stack."
  code={'<UIMenu items={loot} onPick={(id) => (picked = id)}><UIButton>Open</UIButton></UIMenu>'}
>
  <ui-lab-group-label>Anchor sides</ui-lab-group-label>
  <div class="flex flex-wrap items-center gap-6">
    <UIMenu
      items={loot}
      side={EUiTooltipSide.Top}
      onPick={id => (picked = id)}
    >
      {#snippet trigger()}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}><UILabel>Top</UILabel></UIButton
        >
      {/snippet}
    </UIMenu>
    <UIMenu
      items={loot}
      side={EUiTooltipSide.Bottom}
      onPick={id => (picked = id)}
    >
      {#snippet trigger()}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}><UILabel>Bottom</UILabel></UIButton
        >
      {/snippet}
    </UIMenu>
    <UIMenu
      items={loot}
      side={EUiTooltipSide.Left}
      onPick={id => (picked = id)}
    >
      {#snippet trigger()}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}><UILabel>Left</UILabel></UIButton
        >
      {/snippet}
    </UIMenu>
    <UIMenu
      items={loot}
      side={EUiTooltipSide.Right}
      onPick={id => (picked = id)}
    >
      {#snippet trigger()}
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}><UILabel>Right</UILabel></UIButton
        >
      {/snippet}
    </UIMenu>
  </div>

  <ui-lab-group-label>Last pick</ui-lab-group-label>
  <ui-lab-readout>{picked === '' ? '—' : picked}</ui-lab-readout>

  <ui-lab-group-label>Context menu</ui-lab-group-label>
  <div class="flex justify-center">
    <UIContextMenu
      items={loot}
      onPick={id => (picked = id)}
    >
      <ui-lab-tile
        data-dashed="1"
        class="h-40 w-full max-w-md cursor-context-menu">right-click me</ui-lab-tile
      >
    </UIContextMenu>
  </div>
</ShowcaseSection>
