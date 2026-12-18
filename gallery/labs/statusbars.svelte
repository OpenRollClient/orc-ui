<script lang="ts">
  import { EUiIconName } from '@openrollclient/ui'
  import { UIStat } from '@openrollclient/ui'
  import { UIStatusBar } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let brush = $state(3)
</script>

<ShowcaseSection
  id="statusbars"
  title="Status bars"
  description="A status bar is one row of readout CELLS a level editor keeps in the corner of the eye, and a hint line at the tail saying what the next click does. The bar is its own inline-size container, so the hint is the first thing to go on a narrow bar — the cells never wrap — wherever the bar is mounted."
  code={'<UIStatusBar label="Editor">\n  {#snippet hint()}Click a cell to stamp the armed piece{/snippet}\n  <UIStat label="Cell" value="12, 7" />\n  <UIStat label="Tool" value="Place" icon={EUiIconName.EditorPlace} />\n</UIStatusBar>'}
>
  <ui-lab-group-label>Wide — the hint shows</ui-lab-group-label>
  <UIStatusBar label="Editor">
    {#snippet hint()}Click a cell to stamp the armed piece{/snippet}
    <UIStat
      label="Cell"
      value="12, 7"
    />
    <UIStat
      label="Tool"
      value="Place"
      icon={EUiIconName.EditorPlace}
    />
    <UIStat
      label="Floor"
      value="ground"
    />
    <UIStat
      label="Brush"
      value={String(brush)}
    />
    <UIStat
      label="Selection"
      value="—"
    />
    <UIStat
      label="Zoom"
      value="140%"
      icon={EUiIconName.Zoom}
    />
  </UIStatusBar>

  <ui-lab-group-label>Narrow — the hint drops, the cells stay</ui-lab-group-label>
  <div class="max-w-md">
    <UIStatusBar label="Editor">
      {#snippet hint()}Click a cell to stamp the armed piece{/snippet}
      <UIStat
        label="Cell"
        value="12, 7"
      />
      <UIStat
        label="Tool"
        value="Paint"
        icon={EUiIconName.EditorPaint}
      />
      <UIStat
        label="Brush"
        value={String(brush)}
      />
    </UIStatusBar>
  </div>
  <div class="mt-3 flex items-center gap-3">
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (brush = Math.max(0, brush - 1))}>brush −</button
    >
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (brush = Math.min(8, brush + 1))}>brush +</button
    >
  </div>
</ShowcaseSection>
