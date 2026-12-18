<script lang="ts">
  import { UIButton } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { EUiHeadingFlags, EUiHeadingLevel, EUiHeadingRank, EUiVeilBlur, EUiVeilFlags } from '@openrollclient/ui'
  import { UIHeading } from '@openrollclient/ui'
  import { UIVeil } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let shown = $state(0)
</script>

<ShowcaseSection
  id="veil"
  title="Parts"
  description="One blur backdrop, where the app had seventy hand-rolled ones. The scrim is the veil theme role, so a skin restyles every overlay at once. Blur is a tier; blocking pointer events and containment are flags."
  code={'<UIVeil blur={EUiVeilBlur.Medium} flags={EUiVeilFlags.Contained | EUiVeilFlags.Blocking} onDismiss={close} />'}
>
  <ui-lab-group-label>Tiers, contained</ui-lab-group-label>
  <div class="flex flex-wrap gap-4">
    {#each [{ b: EUiVeilBlur.Soft, n: 'Soft 2px' }, { b: EUiVeilBlur.Medium, n: 'Medium 4px' }, { b: EUiVeilBlur.Strong, n: 'Strong 12px' }] as tier (tier.n)}
      <div class="relative h-28 w-44 overflow-hidden border">
        <p class="p-2 text-xs leading-tight">Text behind the veil, so the blur has something to act on.</p>
        <UIVeil
          blur={tier.b}
          flags={EUiVeilFlags.Contained}
        />
        <span class="absolute bottom-1 left-2 text-[10px] tracking-widest uppercase">{tier.n}</span>
      </div>
    {/each}
  </div>

  <ui-lab-group-label>Dismissable — the veil is a real button</ui-lab-group-label>
  <UIButton onclick={() => (shown = 1)}>
    <UILabel>Cover the page</UILabel>
  </UIButton>

  {#if shown === 1}
    <UIVeil
      blur={EUiVeilBlur.Strong}
      flags={EUiVeilFlags.Blocking}
      label="Close the veil"
      onDismiss={() => (shown = 0)}
    />
  {/if}

  <ui-lab-group-label>Heading — display type as a Part</ui-lab-group-label>
  <div class="flex max-w-md flex-col gap-4">
    <UIHeading
      level={EUiHeadingLevel.H1}
      rank={EUiHeadingRank.Page}
      flags={EUiHeadingFlags.Ornament}>The Grimoire</UIHeading
    >
    <UIHeading rank={EUiHeadingRank.Section}>Spells of the third circle</UIHeading>
    <UIHeading
      level={EUiHeadingLevel.H3}
      rank={EUiHeadingRank.Eyebrow}>Components</UIHeading
    >
  </div>
  <p class="mt-3 max-w-prose text-xs opacity-70">
    Tag and size are separate props: the first is an <code>h1</code> at page rank, the last an <code>h3</code> at eyebrow rank. A screen that already has an <code>h1</code> can still show a page-sized title
    without lying about its outline.
  </p>
</ShowcaseSection>
