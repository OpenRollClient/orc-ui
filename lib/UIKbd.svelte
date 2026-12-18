<script lang="ts">
  import "./kbd.css";

  interface Props {
    /** Chord split on '+' — 'Ctrl+K' renders two key caps. */
    keys: string;
  }

  let { keys }: Props = $props();

  const parts = $derived(keys.split("+").filter((part) => part !== ""));
</script>

<ui-kbd>
  {#each parts as part, i (i)}
    {#if i > 0}<span>+</span>{/if}<kbd>{part}</kbd>
  {/each}
</ui-kbd>
