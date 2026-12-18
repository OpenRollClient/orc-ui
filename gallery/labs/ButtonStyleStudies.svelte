<script lang="ts">
  import { EUiButtonAppearance, EUiButtonClip, EUiButtonDensity, EUiButtonFlags, EUiButtonIntent } from '@openrollclient/ui'
  import { UIButton } from '@openrollclient/ui'
  import { UIIconButton } from '@openrollclient/ui'
  import { EUiFieldLayout } from '@openrollclient/ui'
  import { UIField } from '@openrollclient/ui'
  import { Icon } from '@openrollclient/ui'
  import { EUiIconName } from '@openrollclient/ui'
  import { EUiInputDensity } from '@openrollclient/ui'
  import { UIDropdown } from '@openrollclient/ui'
  import { UILabel } from '@openrollclient/ui'
  import { UIToggle } from '@openrollclient/ui'

  import './button-studies.css'

  const firstStyles = [
    { id: 1, name: 'Contour', detail: 'Fine border · square' },
    { id: 2, name: 'Soft fill', detail: 'Flat color · soft corners' },
    { id: 3, name: 'Capsule', detail: 'Rounded silhouette · quiet edge' },
    { id: 4, name: 'Glass', detail: 'Translucent surface · subtle light' },
    { id: 5, name: 'Accent rail', detail: 'Minimal plate · colored edge' },
    { id: 6, name: 'Cut corner', detail: 'Angled silhouette · fine frame' },
  ]
  const slicedStyles = [
    { id: 7, name: 'Hairline', detail: 'Thin continuous frame · quiet surface' },
    { id: 8, name: 'Soft bevel', detail: 'Primary · shallow light and shade' },
    { id: 9, name: 'Corner frame', detail: 'Secondary · quiet surface, fine brackets' },
    { id: 10, name: 'Inset rim', detail: 'Recessed frame · soft inner edge' },
    { id: 11, name: 'Filled bevel', detail: 'Primary · solid color, shallow light and shade' },
  ]
  const collections = [
    { value: 'sliced', label: 'Nine-slice refinements' },
    { value: 'first', label: 'First six studies' },
  ]
  let collection = $state('sliced')
  const styles = $derived(collection === 'sliced' ? slicedStyles : firstStyles)
  const clips = [
    { value: String(EUiButtonClip.None), label: 'None' },
    { value: String(EUiButtonClip.Glow), label: 'Glow' },
    { value: String(EUiButtonClip.Sheen), label: 'Sheen' },
    { value: String(EUiButtonClip.Halo), label: 'Halo' },
    { value: String(EUiButtonClip.Ember), label: 'Ember' },
    { value: String(EUiButtonClip.Tide), label: 'Tide' },
  ]
  let clip = $state<number>(EUiButtonClip.Sheen)
  let highlighted = $state(0)
  let badge = $state(0)
  let ornaments = $state(0)
</script>

<ui-button-studies
  data-badge={badge}
  data-ornaments={ornaments}
  data-collection={collection}
>
  <ui-button-study-tools>
    <UIField
      label="Collection"
      layout={EUiFieldLayout.Row}
    >
      {#snippet children(slot)}
        <UIDropdown
          id={slot.id}
          options={collections}
          bind:value={collection}
          density={EUiInputDensity.Compact}
        />
      {/snippet}
    </UIField>
    <UIField
      label="Effect"
      layout={EUiFieldLayout.Row}
    >
      {#snippet children(slot)}
        <UIDropdown
          id={slot.id}
          options={clips}
          value={String(clip)}
          density={EUiInputDensity.Compact}
          onchange={value => (clip = Number(value))}
        />
      {/snippet}
    </UIField>
    <ui-button-study-options>
      <UIToggle
        label="Highlight"
        bind:checked={highlighted}
      />
      <UIToggle
        label="Badge"
        bind:checked={badge}
      />
      {#if collection === 'sliced'}
        <UIToggle
          label="Ornaments"
          bind:checked={ornaments}
        />
      {/if}
      <small>Labs only</small>
    </ui-button-study-options>
  </ui-button-study-tools>
  <ui-button-study-grid>
    {#each styles as style (style.id)}
      {@const appearance = style.id === 8 ? EUiButtonAppearance.SoftBevel : style.id === 11 ? EUiButtonAppearance.FilledBevel : EUiButtonAppearance.Standard}
      <ui-button-study
        data-style={style.id}
        data-construction={collection}
        role="group"
        aria-label={style.name}
      >
        <ui-button-study-heading>
          <span>{String(style.id).padStart(2, '0')}</span>
          <h3>{style.name}</h3>
        </ui-button-study-heading>
        <p>{style.detail}</p>
        <ui-button-study-row class="featured">
          <UIButton
            {appearance}
            {clip}
            flags={highlighted === 1 ? EUiButtonFlags.Highlighted : EUiButtonFlags.None}
            {...badge === 1 ? { overlay: notification } : {}}
          >
            <Icon name={EUiIconName.Quests} />
            <UILabel>Continue</UILabel>
          </UIButton>
        </ui-button-study-row>
        <ui-button-study-row>
          <UIButton
            {appearance}
            intent={EUiButtonIntent.Quiet}><UILabel>Cancel</UILabel></UIButton
          >
          <UIButton
            {appearance}
            intent={EUiButtonIntent.Ghost}><UILabel>Details</UILabel></UIButton
          >
          <UIIconButton
            {appearance}
            name={EUiIconName.Search}
            label="Search"
            intent={EUiButtonIntent.Quiet}
          />
        </ui-button-study-row>
        <ui-button-study-row class="states">
          <UIButton
            {appearance}
            intent={EUiButtonIntent.Destroy}
            density={EUiButtonDensity.Compact}><UILabel>Remove</UILabel></UIButton
          >
          <UIButton
            {appearance}
            disabled
            density={EUiButtonDensity.Compact}><UILabel>Disabled</UILabel></UIButton
          >
        </ui-button-study-row>
      </ui-button-study>
    {/each}
  </ui-button-study-grid>
</ui-button-studies>

{#snippet notification()}
  <ui-button-ribbon>3</ui-button-ribbon>
{/snippet}
