<script lang="ts">
  import Icon from '../icon/Icon.svelte'
  import { EUiTooltipSide } from '../tooltip/types.js'
  import UITooltip from '../tooltip/UITooltip.svelte'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  interface Props {
    name: number
    label: string
    tip?: string | undefined
    rotate?: number
    disabled?: boolean
    expanded?: boolean | undefined
    onclick: () => void
  }

  let { name, label, tip, rotate = 0, disabled = false, expanded, onclick }: Props = $props()
</script>

<UITooltip
  text={tip ?? label}
  side={EUiTooltipSide.Bottom}
  delayMs={110}
  fadeMs={75}
>
  {#snippet children({ describedBy })}
    <button
      type="button"
      data-window-action
      aria-label={label}
      aria-describedby={describedBy}
      aria-expanded={expanded}
      {disabled}
      {onclick}
    >
      <UIVisualRoot>
        <Icon
          {name}
          {rotate}
        />
      </UIVisualRoot>
    </button>
  {/snippet}
</UITooltip>
