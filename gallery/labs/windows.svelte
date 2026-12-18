<script lang="ts">
  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UIField } from '@openrollclient/ui'
  import { UIInput } from '@openrollclient/ui'
  import { EUiVeilFlags } from '@openrollclient/ui'
  import { UIVeil } from '@openrollclient/ui'
  import { UIPresence } from '@openrollclient/ui'
  import { EUiWindowFlags, EUiWindowMotion } from '@openrollclient/ui'
  import { UIWindow } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let dismissed = $state(0)
  let modalOpen = $state(1)
  let ledgerOpen = $state(false)
</script>

<ShowcaseSection
  id="surface-motion"
  title="Surface motion"
  description="Type in the ledger, then close and reopen it to keep your draft. Toggle quickly to reverse the fade."
  code={'<UIPresence open={ledgerOpen}>\n  <UIWindow title="Field ledger" motion={EUiWindowMotion.None}>\n    <!-- Form fields -->\n  </UIWindow>\n</UIPresence>'}
>
  <ui-lab-surface-demo>
    <UIButton
      intent={EUiButtonIntent.Commit}
      density={EUiButtonDensity.Compact}
      onclick={() => (ledgerOpen = !ledgerOpen)}>{ledgerOpen ? 'Close ledger' : 'Open ledger'}</UIButton
    >
    <UIPresence open={ledgerOpen}>
      <UIWindow
        title="Field ledger"
        flags={EUiWindowFlags.Dense}
        motion={EUiWindowMotion.None}
      >
        <UIField label="Draft note">
          {#snippet children(field)}
            <UIInput
              id={field.id}
              describedBy={field.describedBy}
            />
          {/snippet}
        </UIField>
      </UIWindow>
    </UIPresence>
  </ui-lab-surface-demo>
</ShowcaseSection>

<ShowcaseSection
  id="titled"
  title="Titled + dismiss"
  description="The host draws frame, header, and the close affordance — the body only brings content."
>
  <UIWindow
    title="Expedition Ledger"
    subtitle="Day 14 — the pass is snowed in"
    onDismiss={() => (dismissed += 1)}
  >
    <p class="max-w-md text-sm leading-relaxed">Body content. Dismissed {dismissed} time{dismissed === 1 ? '' : 's'} — the window stays mounted in this lab so you can keep pressing.</p>
  </UIWindow>
</ShowcaseSection>

<ShowcaseSection
  id="footer"
  title="Footer"
  description="The optional footer part carries the actions row."
>
  <UIWindow title="Abandon quest?">
    {#snippet footer()}
      <div class="flex justify-end gap-2">
        <UIButton
          intent={EUiButtonIntent.Quiet}
          density={EUiButtonDensity.Compact}>Keep going</UIButton
        >
        <UIButton
          intent={EUiButtonIntent.Destroy}
          density={EUiButtonDensity.Compact}>Abandon</UIButton
        >
      </div>
    {/snippet}
    <p class="max-w-md text-sm leading-relaxed">Progress on this quest will be lost.</p>
  </UIWindow>
</ShowcaseSection>

<ShowcaseSection
  id="parchment"
  title="Parchment"
  description="A window flag, not a theme — books and sheets wear it inside Dark."
>
  <UIWindow
    title="Torn Page"
    flags={EUiWindowFlags.Parchment}
  >
    <p class="max-w-md text-sm leading-relaxed">The same host, wearing paper.</p>
  </UIWindow>
</ShowcaseSection>

<ShowcaseSection
  id="modal"
  title="Modal over the contained veil"
  description="What a registry modal looks like: the kit veil fills the positioned mount, the window floats above, veil-press dismisses."
>
  <div class="relative min-h-72 overflow-hidden rounded-xl border border-white/10">
    {#if modalOpen === 1}
      <UIVeil
        flags={EUiVeilFlags.Contained | EUiVeilFlags.Blocking}
        onDismiss={() => (modalOpen = 0)}
      />
      <!-- The centering wrapper must NOT swallow veil presses: inert frame, interactive window. -->
      <div class="pointer-events-none relative flex min-h-72 items-center justify-center p-6">
        <div class="pointer-events-auto">
          <UIWindow
            title="Session Settings"
            onDismiss={() => (modalOpen = 0)}
          >
            <p class="max-w-sm text-sm leading-relaxed">Press the veil or the × — both leave through the same dismiss.</p>
          </UIWindow>
        </div>
      </div>
    {:else}
      <div class="flex min-h-72 items-center justify-center">
        <UIButton
          intent={EUiButtonIntent.Commit}
          density={EUiButtonDensity.Compact}
          onclick={() => (modalOpen = 1)}>Reopen the modal</UIButton
        >
      </div>
    {/if}
  </div>
</ShowcaseSection>

<style>
  ui-lab-surface-demo {
    display: grid;
    justify-items: start;
    gap: 0.85rem;
  }
</style>
