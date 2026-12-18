<script lang="ts">
  let { label }: { label: string } = $props()
</script>

<div
  class="content-loading"
  role="status"
>
  <span
    class="loading-mark"
    aria-hidden="true"
  ></span>
  <span>{label}</span>
</div>

<style>
  .content-loading {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.65rem 0.85rem;
    border: 1px solid var(--ui-frame-line-soft);
    border-radius: var(--ui-radius);
    background: var(--ui-plate-veil);
    color: var(--color-ink-muted);
    font-size: 0.82rem;
  }

  .loading-mark {
    flex: none;
    inline-size: 1rem;
    block-size: 1rem;
    border: 2px solid var(--ui-frame-line);
    border-inline-start-color: var(--color-action-text);
    border-radius: 50%;
    animation: loading-turn 850ms linear infinite;
  }

  @keyframes loading-turn {
    to {
      transform: rotate(1turn);
    }
  }
</style>
