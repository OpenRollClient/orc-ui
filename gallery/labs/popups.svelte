<script lang="ts">
  import type { IUiMenuItem } from '@openrollclient/ui'

  import { EUiButtonDensity, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UIMenu } from '@openrollclient/ui'
  import { EUiVeilFlags } from '@openrollclient/ui'
  import { UIVeil } from '@openrollclient/ui'
  import { UIWindow } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const MENU: readonly IUiMenuItem[] = [
    { id: 'inspect', label: 'Inspect', disabled: 0 },
    { id: 'trade', label: 'Trade', disabled: 0 },
    { id: 'dismiss', label: 'Dismiss', disabled: 1 },
  ]

  let lastPick = $state('')
  let dialogOpen = $state(0)
  let confirmed = $state('')
</script>

<ShowcaseSection
  id="menu"
  title="Anchored menu"
  description="The popover popup — dismisses through the one stack, scrim included."
>
  <UIMenu
    items={MENU}
    onPick={id => (lastPick = id)}
  >
    {#snippet trigger()}
      <UIButton
        intent={EUiButtonIntent.Quiet}
        density={EUiButtonDensity.Compact}>Actions ▾</UIButton
      >
    {/snippet}
  </UIMenu>
  <p class="mt-3 text-xs opacity-70">last pick: {lastPick === '' ? '—' : lastPick}</p>
</ShowcaseSection>

<ShowcaseSection
  id="dialog"
  title="Dialog popup"
  description="A small decision window over the contained veil — the popup-window shape before the registry mounts it for real."
>
  <div class="relative min-h-64 overflow-hidden rounded-xl border border-white/10">
    {#if dialogOpen === 1}
      <UIVeil
        flags={EUiVeilFlags.Contained | EUiVeilFlags.Blocking}
        onDismiss={() => (dialogOpen = 0)}
      />
      <div class="pointer-events-none relative flex min-h-64 items-center justify-center p-6">
        <div class="pointer-events-auto">
          <UIWindow title="Drink the unlabeled potion?">
            {#snippet footer()}
              <div class="flex justify-end gap-2">
                <UIButton
                  intent={EUiButtonIntent.Quiet}
                  density={EUiButtonDensity.Compact}
                  onclick={() => {
                    confirmed = 'declined'
                    dialogOpen = 0
                  }}>Better not</UIButton
                >
                <UIButton
                  intent={EUiButtonIntent.Commit}
                  density={EUiButtonDensity.Compact}
                  onclick={() => {
                    confirmed = 'drank it'
                    dialogOpen = 0
                  }}>Bottoms up</UIButton
                >
              </div>
            {/snippet}
            <p class="max-w-sm text-sm leading-relaxed">It fizzes ominously.</p>
          </UIWindow>
        </div>
      </div>
    {:else}
      <div class="flex min-h-64 flex-col items-center justify-center gap-2">
        <UIButton
          intent={EUiButtonIntent.Commit}
          density={EUiButtonDensity.Compact}
          onclick={() => (dialogOpen = 1)}>Open the dialog</UIButton
        >
        <span class="text-xs opacity-70">{confirmed === '' ? '' : `last answer: ${confirmed}`}</span>
      </div>
    {/if}
  </div>
</ShowcaseSection>
