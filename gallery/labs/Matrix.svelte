<script>
 import {UIButton,UILabel,Icon,EUiIconName,EUiButtonAppearance,EUiButtonDensity,EUiButtonIntent,EUiButtonFlags,EUiButtonClip} from '@openrollclient/ui'
 let {pick}=$props()
</script>
<ui-lab-group-label>Production buttons · appearance × density × intent</ui-lab-group-label>
{#each Object.entries(EUiButtonAppearance) as [style,appearance]}
 <section class="comparison">
  <h3>{style}</h3>
  {#each Object.entries(EUiButtonDensity) as [size,density]}
   <div class="variants"><span>{size}</span>
   {#each Object.entries(EUiButtonIntent) as [action,intent]}
    <UIButton {density} {appearance} {intent} onclick={()=>pick({density,appearance,intent},action)}><UILabel>{action}</UILabel></UIButton>
   {/each}</div>
  {/each}
 </section>
{/each}
<ui-lab-group-label>Highlighted clips</ui-lab-group-label>
<div class="variants">{#each Object.entries(EUiButtonClip) as [name,clip]}<UIButton flags={EUiButtonFlags.Highlighted} {clip} onclick={()=>pick({flags:EUiButtonFlags.Highlighted,clip},name)}>{name}</UIButton>{/each}</div>
<ui-lab-group-label>Activation and focus</ui-lab-group-label>
<div class="variants">
 <UIButton flags={EUiButtonFlags.Icon} label="Search"><Icon name={EUiIconName.Search}/></UIButton>
 <UIButton pressed={1}>Pressed</UIButton>
 <UIButton disabled>Disabled</UIButton>
 <UIButton disabled focusableWhenDisabled label="Requires access">Focusable</UIButton>
 <UIButton loading>Saving</UIButton>
 <form onsubmit={event=>{event.preventDefault();pick({flags:EUiButtonFlags.Submit},'Submit')}}><UIButton flags={EUiButtonFlags.Submit}>Submit</UIButton></form>
</div>
<style>
 .comparison{margin:1em 0;padding:1em;border:1px solid var(--color-stroke);background:var(--color-surface)}
 .variants{display:flex;gap:1rem;align-items:center;flex-wrap:wrap;margin:.8rem 0}
 .variants>span{min-width:7em;color:var(--color-ink-muted)}
 h3{font:1.6em var(--font-display);letter-spacing:.04em}
</style>
