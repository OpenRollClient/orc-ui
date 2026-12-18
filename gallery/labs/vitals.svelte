<script lang="ts">
  import { ORCVitals } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  let hp = $state(9)
</script>

<ShowcaseSection
  id="sec-1"
  title="The holder pair"
  description="HP bar + category resources — the possessed holder's vitals, extracted onto UIMeter."
>
  <ORCVitals
    {hp}
    hpMax={12}
    resources={[{ resource: 'primary-actions', label: 'Primary', value: 2, maximum: 3, suffix: '' }]}
  />
  <div class="mt-3 flex gap-2">
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (hp = Math.max(0, hp - 3))}>hit −3</button
    >
    <button
      type="button"
      class="rounded border border-white/10 px-2 py-0.5 text-xs"
      onclick={() => (hp = Math.min(12, hp + 3))}>heal +3</button
    >
  </div>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="States"
  description="Zero HP, full pools, and a creature with no finite action track."
>
  <div class="flex flex-col gap-4">
    <ORCVitals
      hp={0}
      hpMax={12}
      resources={[{ resource: 'primary-actions', label: 'Primary', value: 0, maximum: 3, suffix: '' }]}
    />
    <ORCVitals
      hp={20}
      hpMax={20}
      resources={[{ resource: 'primary-actions', label: 'Primary', value: 5, maximum: 5, suffix: '' }]}
    />
    <ORCVitals
      hp={7}
      hpMax={10}
      resources={[{ resource: 'primary-actions', label: 'Primary', value: 0, maximum: 0, suffix: '' }]}
    />
  </div>
</ShowcaseSection>
