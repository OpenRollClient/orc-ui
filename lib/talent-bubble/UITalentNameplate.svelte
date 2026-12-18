<script lang="ts">
  import type { Snippet } from 'svelte'

  import type { UiTalentBubbleState, UiTalentBubbleTier, UiTalentNameplateTone } from './types'

  import { EUiVisualRoot } from '../visual-root/types.js'
  import UIVisualRoot from '../visual-root/UIVisualRoot.svelte'

  import { EUiTalentBubbleState, EUiTalentBubbleTier, EUiTalentNameplateTone } from './types'
  import './talent-nameplate.css'

  interface Props {
    label: string
    tag?: string
    tier?: UiTalentBubbleTier
    tone?: UiTalentNameplateTone
    state?: UiTalentBubbleState
    collar?: 0 | 1
    children?: Snippet
  }

  let { label, tag = '', tier = EUiTalentBubbleTier.Major, tone = EUiTalentNameplateTone.Neutral, state = EUiTalentBubbleState.Default, collar = 1, children }: Props = $props()
</script>

<ui-talent-nameplate
  data-tier={tier}
  data-tone={tone}
  data-state={state}
  data-collar={collar}
  data-has-tag={tag !== '' ? 1 : 0}
>
  {#if collar === 1}
    <ui-talent-nameplate-collar aria-hidden="true"></ui-talent-nameplate-collar>
  {/if}
  <UIVisualRoot kind={EUiVisualRoot.Face} />
  <UIVisualRoot kind={EUiVisualRoot.Content}>
    <ui-talent-nameplate-label>{label}</ui-talent-nameplate-label>
    {#if tag !== ''}
      <ui-talent-nameplate-tag>{tag}</ui-talent-nameplate-tag>
    {/if}
    {#if children}
      {@render children()}
    {/if}
  </UIVisualRoot>
  <UIVisualRoot kind={EUiVisualRoot.Overlay} />
</ui-talent-nameplate>
