<script lang="ts">
  import type { IUiTreeNode, IUiTreeWords } from '../node_modules/@openrollclient/ui/lib/tree/types.ts'

  import { UICheck } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiTreeState, UI_TREE_NODE_DEFAULTS } from '../node_modules/@openrollclient/ui/lib/tree/types.ts'
  import { UIBranchTree as UITree } from '@openrollclient/ui'
  import ShowcaseSection from './ShowcaseSection.svelte'

  const WORDS: IUiTreeWords = {
    held: 'Held',
    granted: 'Granted',
    available: 'Available',
    locked: 'Locked',
    fresh: 'New',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomFit: 'Fit tree',
  }

  const NODES: readonly IUiTreeNode[] = [
    { ...UI_TREE_NODE_DEFAULTS, slug: 'fighter', parents: [], label: 'Fighter', icon: EUiIconName.Weapon, state: EUiTreeState.Held, badge: '2', group: 'Class', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'second-wind', parents: ['fighter'], label: 'Second Wind', icon: EUiIconName.Achievement, state: EUiTreeState.Granted, badge: '', group: 'Trait', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'action-surge', parents: ['fighter'], label: 'Action Surge', icon: EUiIconName.Dice, state: EUiTreeState.Granted, badge: '', group: 'Trait', isNew: 1 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'fighting-style', parents: ['fighter'], label: 'Fighting Style', icon: EUiIconName.Weapon, state: EUiTreeState.Available, badge: '', group: 'Feat', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'champion', parents: ['fighter'], label: 'Champion', icon: EUiIconName.Achievement, state: EUiTreeState.Locked, badge: '', group: 'Subclass', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'improved-critical', parents: ['champion'], label: 'Improved Critical', icon: EUiIconName.Dice, state: EUiTreeState.Locked, badge: '', group: 'Trait', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'wizard', parents: [], label: 'Wizard', icon: EUiIconName.Wand, state: EUiTreeState.Available, badge: '', group: 'Class', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'spellcasting', parents: ['wizard'], label: 'Spellcasting', icon: EUiIconName.Scroll, state: EUiTreeState.Locked, badge: '', group: 'Trait', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'barbarian', parents: [], label: 'Barbarian', icon: EUiIconName.Weapon, state: EUiTreeState.Available, badge: '', group: 'Class', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'rage', parents: ['barbarian'], label: 'Rage', icon: EUiIconName.Beast, state: EUiTreeState.Locked, badge: '', group: 'Trait', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'spells', parents: [], label: 'Spells', icon: -1, state: EUiTreeState.Group, badge: '2', group: '', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'shield', parents: ['spells'], label: 'Shield', icon: EUiIconName.Wand, state: EUiTreeState.Held, badge: '', group: 'Spell', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'sleep', parents: ['spells'], label: 'Sleep', icon: EUiIconName.Wand, state: EUiTreeState.Held, badge: '', group: 'Spell', isNew: 0 },
    { ...UI_TREE_NODE_DEFAULTS, slug: 'add-spell', parents: ['spells'], label: 'Add a spell', icon: -1, state: EUiTreeState.Open, badge: '', group: '', isNew: 0 },
  ]

  let selected = $state('fighter')
  let tinted = $state(0)
</script>

<ShowcaseSection
  id="sec-1"
  title="Tree"
  description="A character as a constellation: the figure in the hub, root cards around it, each card's requirements as links. Lit between cards held, faint toward a card that could be taken, dashed toward the card a locked one waits for. A ring with a number roots a branch of one kind; a dashed circle with a plus is a free place at the end of a branch. Select a node to light its path."
>
  <div class="h-[28rem] max-w-3xl">
    <UITree
      nodes={NODES}
      bind:selected
      label="Fighter tree"
      words={WORDS}
      tint={tinted}
    >
      {#snippet hub()}<Icon
          name={EUiIconName.Humanoid}
          size={40}
        />{/snippet}
    </UITree>
  </div>
  <p class="mt-2 text-xs text-zinc-500">selected: {selected === '' ? '—' : selected}</p>
</ShowcaseSection>

<ShowcaseSection
  id="sec-2"
  title="Branch tint"
  description="One hue per branch makes a wide tree readable. Held and locked still differ by state, never by hue alone."
>
  <UICheck
    bind:checked={tinted}
    label="Tint branches"
  />
</ShowcaseSection>
