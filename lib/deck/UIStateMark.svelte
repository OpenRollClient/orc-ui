<script lang="ts">
  import './state-mark.css'

  interface Props {
    /** `EUiTreeState`: a check for held, a link for granted, a plus for available, a lock for locked. Decorative; the state word belongs to the host's accessible name. */
    state: number
  }

  let { state }: Props = $props()
</script>

<ui-state-mark
  data-state={state}
  aria-hidden="true"
></ui-state-mark>
