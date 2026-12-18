<script lang="ts">
  import type {ICardPresentation} from './projection'
  import { EOrcCardDisplayFlags, provideCardDisplay } from './display'
  import {EAbilityCardKind} from './ability'
  import ORCardAbility from './ORCardAbility.svelte'
  import ORCardObject from './ORCardObject.svelte'
  import ORCardSmall from './ORCardSmall.svelte'
  import PublicCreatureEntryCard from './PublicCreatureEntryCard.svelte'
  let { profile, variant='large', school='' }: { profile:ICardPresentation; variant?:string; school?:string }=$props()
  provideCardDisplay(() => EOrcCardDisplayFlags.NoHoverVfx)
  const kind=$derived(profile.kind)
  const creature=$derived(kind==='creature')
  const abilityKind=$derived(kind==='class'?EAbilityCardKind.Class:kind==='trait'?EAbilityCardKind.Trait:kind==='race'?EAbilityCardKind.Race:kind==='background'?EAbilityCardKind.Background:undefined)
  const view=$derived(profile.view)
</script>

{#if creature}
  <PublicCreatureEntryCard
    {profile}
    {variant}
  />
{:else if kind === 'scenario' || kind === 'campaign'}
  <ORCardSmall
    entity={profile}
    {kind}
    {view}
    large={variant === 'large'}
  />
{:else if abilityKind !== undefined}
  <ORCardAbility
    entity={profile}
    kind={abilityKind}
    {view}
    {variant}
  />
{:else}
  <ORCardObject
    entity={profile}
    kind={kind === 'item' ? 'item' : 'ability'}
    {view}
    publishedSchool={school}
    {variant}
  />
{/if}
