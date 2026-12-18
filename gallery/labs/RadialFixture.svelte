<script lang="ts">
  import type { IUiTreeNode, IUiTreeWords } from '../node_modules/@openrollclient/ui/lib/tree/types.ts'

  import type { IUiRadialAxis, IUiRadialChange } from '../node_modules/@openrollclient/ui/lib/radial/types.ts'

  import { UIButton } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiTreePresentation, EUiTreeState, UI_TREE_NODE_DEFAULTS } from '../node_modules/@openrollclient/ui/lib/tree/types.ts'
  import { UIBranchTree as UITree } from '@openrollclient/ui'

  import { EUiRadialTone } from '../node_modules/@openrollclient/ui/lib/radial/types.ts'
  import { UIRadialInput } from '@openrollclient/ui'
  import './workbench.css'

  const categories = [
    { slug: 'light', label: 'Light', icon: EUiIconName.Lightning },
    { slug: 'weather', label: 'Weather', icon: EUiIconName.Water },
    { slug: 'sound', label: 'Sound', icon: EUiIconName.AudioMusic },
    { slug: 'vfx', label: 'VFX', icon: EUiIconName.Magic },
    { slug: 'motion', label: 'Motion', icon: EUiIconName.EditorRotate },
    { slug: 'look', label: 'Look & Sky', icon: EUiIconName.EditorPaint },
  ]
  const nodes: readonly IUiTreeNode[] = categories.map(item => ({ ...UI_TREE_NODE_DEFAULTS, ...item, parents: [], state: EUiTreeState.Plain, badge: '', group: '', isNew: 0 }))
  const positions = categories.map((item, index) => ({ slug: item.slug, x: 50 + 35 * Math.sin((index * Math.PI) / 3), y: 50 - 35 * Math.cos((index * Math.PI) / 3) }))
  const words: IUiTreeWords = { held: '', granted: '', available: '', locked: '', fresh: '', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomFit: 'Fit' }
  const weather: readonly IUiRadialAxis[] = ['Rain', 'Wind', 'Fog', 'Cloud', 'Snow', 'Thunder', 'Hail', 'Mist'].map(label => ({
    id: label.toLowerCase(),
    label,
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
    icon: -1,
  }))
  const light: readonly IUiRadialAxis[] = ['Sunlight', 'Indirect light', 'Ambient light'].map(label => ({ id: label, label, min: 0, max: 100, step: 1, unit: '%', icon: -1 }))
  const saved: Readonly<Record<string, number>> = { rain: 60, wind: 35, fog: 65, cloud: 80, snow: 0, thunder: 25, hail: 10, mist: 15, Sunlight: 65, 'Indirect light': 35, 'Ambient light': 20 }
  let selected = $state('weather')
  let count = $state(6)
  let readOnly = $state(false)
  let values = $state({ ...saved })
  let commits = $state(0)
  const axes = $derived(selected === 'light' ? light : weather.slice(0, count))
  const series = $derived([
    { id: 'saved', label: 'Saved', values: saved, tone: EUiRadialTone.Base },
    { id: 'editing', label: 'Editing', values, tone: EUiRadialTone.Preview },
  ])

  function resize(next: number): void {
    selected = 'weather'
    count = next
  }

  function change(detail: IUiRadialChange): void {
    values = { ...values, [detail.axisId]: detail.value }
  }
</script>

<ui-radial-workbench>
  <ui-radial-toolbar>
    <UIButton
      label="Three axes"
      onclick={() => resize(3)}>3 points</UIButton
    >
    <UIButton
      label="Six axes"
      onclick={() => resize(6)}>6 points</UIButton
    >
    <UIButton
      label="Eight axes"
      onclick={() => resize(8)}>8 points</UIButton
    >
    <UIButton
      label="Toggle read only"
      onclick={() => (readOnly = !readOnly)}>{readOnly ? 'Read only' : 'Editing'}</UIButton
    >
    <UIButton
      label="Reset values"
      onclick={() => (values = { ...saved })}>Reset</UIButton
    >
  </ui-radial-toolbar>
  <ui-radial-workspace>
    <UITree
      {nodes}
      bind:selected
      {words}
      label="Feeling categories"
      layout={{ positions, hub: 0.2 }}
      presentation={EUiTreePresentation.Categories}
    >
      {#snippet hub()}<Icon
          name={EUiIconName.Magic}
          size={42}
        />{/snippet}
    </UITree>
    <section aria-label="Radial parameter editor">
      <h2>{selected === 'light' ? 'Light balance' : selected === 'weather' ? 'Weather parameters' : categories.find(category => category.slug === selected)?.label}</h2>
      {#if selected === 'light' || selected === 'weather'}
        <UIRadialInput
          {axes}
          {series}
          {readOnly}
          editable="editing"
          label="Feeling parameters"
          onchange={change}
          oncommit={() => (commits += 1)}
        />
        <p>Drag a diamond or focus it and use the arrow keys.</p>
      {:else}
        <p>This lab demonstrates Light and Weather inputs. The other categories retain their places for the Feels Manager controls.</p>
      {/if}
      <output data-testid="rain-value">{values['rain']}</output>
      <output data-testid="commits">{commits}</output>
    </section>
  </ui-radial-workspace>
</ui-radial-workbench>
