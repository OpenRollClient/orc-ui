<script lang="ts">
  import type {ICardPresentation} from './projection'
  import { EOrcCardDisplayFlags, provideCardDisplay } from './display'
  import ORCardCreature from './ORCardCreature.svelte'
  let { profile, variant = 'large' }: { profile: ICardPresentation; variant?: string } = $props()
  provideCardDisplay(() => EOrcCardDisplayFlags.NoHoverVfx)
  const view=$derived(profile.view)
</script>

<ORCardCreature
  entity={profile}
  {view}
  {variant}
/>
