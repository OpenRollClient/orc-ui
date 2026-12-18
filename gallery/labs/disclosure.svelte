<script lang="ts">
  import { UIAccordion } from '@openrollclient/ui'
  import { UIDisclosure } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let open = $state(1)
</script>

<ShowcaseSection
  id="disclosure"
  title="Disclosure"
  description="A lone section toggles freely against its bindable open flag. Hosted by a UIAccordion, opening one section closes the others — exclusive by context."
  code="<UIDisclosure label=&quot;Lore&quot; bind:open>…</UIDisclosure>"
>
  <UIDisclosure
    label="Lone section"
    bind:open
  >
    <div class="flex flex-col gap-1 pb-3">
      <span>Toggled through bind:open — the page owns the flag.</span>
      <ui-lab-note>open = {open}</ui-lab-note>
    </div>
  </UIDisclosure>

  <ui-lab-group-label>Accordion — exclusive open</ui-lab-group-label>
  <UIAccordion>
    <UIDisclosure label="First">
      <div class="pb-3">Opening this closed its siblings.</div>
    </UIDisclosure>
    <UIDisclosure label="Second">
      <div class="pb-3">Exactly one section may be out at a time.</div>
    </UIDisclosure>
    <UIDisclosure label="Third">
      <div class="pb-3">Claiming null lets every section rest closed.</div>
    </UIDisclosure>
  </UIAccordion>
</ShowcaseSection>
