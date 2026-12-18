<script lang="ts">
  import { UIReadout } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'
</script>

<ShowcaseSection
  id="readouts"
  title="Readouts"
  description="A readout is a label at the head of the line and its value at the tail, in tabular figures so a column of them lines up. It is the inspector's answer to 'where is it' — not a field, nothing to type into."
  code="<UIReadout label=&quot;Cell&quot; value=&quot;6, 6&quot; /><UIReadout label=&quot;Grid&quot; value=&quot;ground&quot; />"
>
  <div class="flex max-w-xs flex-col gap-1">
    <UIReadout
      label="Cell"
      value="6, 6"
    />
    <UIReadout
      label="Grid"
      value="ground"
    />
    <UIReadout
      label="Level"
      value="2.2"
    />
    <UIReadout
      label="Footprint"
      value="4 cells"
    />
    <UIReadout
      label="Turn"
      value="90°"
    />
  </div>
</ShowcaseSection>
