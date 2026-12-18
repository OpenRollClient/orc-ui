<script lang="ts">
  import Icon from '../icon/Icon.svelte'

  import './status.css'

  interface Props {
    label: string
    value: string
    icon?: number
  }

  let { label, value, icon = -1 }: Props = $props()
</script>

<ui-stat>
  <span>{label}</span>
  {#if icon >= 0}
    <strong
      ><Icon
        name={icon}
        size={12}
      />{value}</strong
    >
  {:else}
    <strong>{value}</strong>
  {/if}
</ui-stat>
