<script lang="ts">
  import type { Snippet } from 'svelte'

  import Icon from '../icon/Icon.svelte'
  import { EUiTone } from '../tone.js'

  import './panel.css'

  interface Props {
    title?: string
    icon?: number
    tone?: number
    children: Snippet
  }

  let { title = '', icon = -1, tone = EUiTone.Neutral, children }: Props = $props()
</script>

<ui-panel-section>
  {#if title !== '' || icon >= 0}
    <ui-panel-section-title data-tone={tone}>
      {#if icon >= 0}<Icon name={icon} />{/if}
      <span>{title}</span>
    </ui-panel-section-title>
  {/if}
  {@render children()}
</ui-panel-section>
