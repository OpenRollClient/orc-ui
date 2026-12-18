<script lang="ts">
  import type {ICardPresentation} from './projection'
  import { EOrcCardDisplayFlags } from './display'

  import PublicEntryCard from './PublicEntryCard.svelte'
  import ORCard from './ORCard.svelte'
  import ORCardThumb from './ORCardThumb.svelte'
  let {entity,profile,category='',variant='card',portraitVideo}:{entity?:ICardPresentation;profile?:ICardPresentation;category?:string;variant?:string;portraitVideo?:{url?:string|URL}}=$props()
</script>

{#if profile}
  <PublicEntryCard
    {profile}
    {variant}
  />
{:else if entity != null}
  <ORCard
    {entity}

    {variant}
    flags={EOrcCardDisplayFlags.NoHoverVfx}

    {portraitVideo}
  />
{:else}
  <ORCardThumb kind={category} />
{/if}
