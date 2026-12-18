<script lang="ts">
  import { ORCTimer } from '@openrollclient/ui'
  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let deadline = $state(0)
  let expiredAt = $state('')

  $effect(() => {
    if (deadline === 0) deadline = Date.now() + 30_000
  })

  function restart(): void {
    expiredAt = ''
    deadline = Date.now() + 30_000
  }
</script>

<ShowcaseSection
  id="sec-1"
  title="Turn clock"
  description="Counts down using the host clock; the last quarter turns danger-toned."
>
  {#if deadline > 0}
    <ORCTimer
      {deadline}
      onExpire={() => (expiredAt = new Intl.DateTimeFormat('en', { timeStyle: 'medium' }).format(Date.now()))}
    />
  {/if}
  <div class="mt-3 flex items-center gap-3">
    <UIButton
      intent={EUiButtonIntent.Ghost}
      density={EUiButtonDensity.Compact}
      onclick={restart}>Restart</UIButton
    >
    <span class="text-xs text-zinc-500">{expiredAt === '' ? 'running…' : `expired at ${expiredAt}`}</span>
  </div>
</ShowcaseSection>
