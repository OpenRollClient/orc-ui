<script lang="ts">
  import { EUiButtonDensity } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { UIToast } from '@openrollclient/ui'
  import { EUiTone } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let run = $state(0)

  let show = $state(0)
</script>

<ShowcaseSection
  id="toasts"
  title="Toasts"
  description="A notice plate: Badge + copy + IconButton dismiss. Same tone roles as Badge."
  code={'<UIToast tone={EUiTone.Ok} title="Quest complete" message="You earned 200 XP" hold={1} />'}
>
  <UIButton
    density={EUiButtonDensity.Compact}
    onclick={() => (show = show === 1 ? 0 : 1)}
  >
    <UILabel>{show === 1 ? 'Hide' : 'Show notices'}</UILabel>
  </UIButton>

  {#if show === 1}
    <div class="mt-4 flex flex-col gap-3">
      <UIToast
        tone={EUiTone.Info}
        title="Watch"
        message="Your session will expire soon."
        hold={1}
      />
      <UIToast
        tone={EUiTone.Ok}
        title="Quest complete"
        message="The dragon is down. 500 XP."
        hold={1}
      />
      <UIToast
        tone={EUiTone.Warn}
        title="Low health"
        message="Below a fifth. Rest if you can."
        hold={1}
      />
      <UIToast
        tone={EUiTone.Danger}
        title="Connection lost"
        message="Retrying the table…"
        hold={1}
      />
      <UIToast
        tone={EUiTone.Rare}
        title="Level up"
        message="New abilities unlocked."
        hold={1}
      />
    </div>

    <ui-lab-group-label>Auto-dismiss — the meter IS the timer</ui-lab-group-label>
    <p class="mb-3 max-w-prose text-xs opacity-70">
      With <code>hold={0}</code> the drain bar's <code>animationend</code> dismisses the toast.
    </p>
    <div class="flex flex-wrap items-center gap-3">
      <button
        class="border px-3 py-1 text-xs"
        onclick={() => (run += 1)}>Send a 4s toast</button
      >
      {#key run}
        <UIToast
          tone={EUiTone.Info}
          title="Saving…"
          message="This one dismisses itself."
          durationMs={4000}
        />
      {/key}
    </div>
  {/if}
</ShowcaseSection>
