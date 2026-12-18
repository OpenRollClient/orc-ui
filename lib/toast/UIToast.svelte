<script lang="ts">
  import type { Snippet } from 'svelte'

  import { EUiBadgeOrnament } from '../badge/types.js'
  import UIBadge from '../badge/UIBadge.svelte'
  import UIIconButton from '../button/UIIconButton.svelte'
  import { EUiIconName } from '../icon/types.js'
  import { EUiTone } from '../tone.js'

  import './toast.css'

  interface Props {
    tone?: number
    title?: string
    message?: string
    hold?: number
    durationMs?: number
    managed?: boolean
    dismissLabel?: string
    onDismiss?: () => void
    children?: Snippet
    actions?: Snippet
  }

  let { tone = EUiTone.Neutral, title = '', message = '', hold = 0, durationMs = 5000, managed = false, dismissLabel = 'Dismiss', onDismiss, children, actions }: Props = $props()

  let gone = $state(0)

  function dismiss(): void {
    if (!managed) gone = 1
    onDismiss?.()
  }
</script>

{#if gone === 0}
  <ui-toast
    data-tone={tone}
    data-hold={hold}
    data-orc-input="window"
    style="--ui-toast-ms:{durationMs}ms"
  >
    <ui-toast-lead>
      <UIBadge
        {tone}
        ornament={EUiBadgeOrnament.Dot}
      />
      {@render children?.()}
    </ui-toast-lead>
    <ui-toast-copy>
      {#if title !== ''}
        <strong>{title}</strong>
      {/if}
      {#if message !== ''}
        <p>{message}</p>
      {/if}
      {@render actions?.()}
    </ui-toast-copy>
    <UIIconButton
      name={EUiIconName.Close}
      label={dismissLabel}
      onclick={dismiss}
    />
    {#if hold === 0}
      <ui-toast-meter onanimationend={managed ? undefined : dismiss}></ui-toast-meter>
    {/if}
  </ui-toast>
{/if}
