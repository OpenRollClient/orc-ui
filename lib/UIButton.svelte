<script>
  import UIVisualRoot from "./UIVisualRoot.svelte";
  let {
    flags = 0,
    intent = 0,
    density = 0,
    disabled = false,
    loading = false,
    focusableWhenDisabled = false,
    label,
    describedBy,
    onclick,
    children,
    overlay,
    pressed,
    expanded,
    controls,
    ...attrs
  } = $props();
  function activate(e) {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    onclick?.(e);
  }
</script>

<button
  {...attrs}
  class="orc-button"
  type={flags & 2 ? "submit" : "button"}
  data-intent={intent}
  data-density={density}
  data-highlight={!!(flags & 4)}
  onclick={activate}
  disabled={loading || (disabled && !focusableWhenDisabled)}
  aria-disabled={(disabled && focusableWhenDisabled) || undefined}
  aria-busy={loading || undefined}
  aria-label={label || undefined}
  aria-describedby={describedBy}
  aria-pressed={pressed === undefined ? undefined : !!pressed}
  aria-expanded={expanded}
  aria-controls={controls}
>
  <UIVisualRoot kind="face" /><UIVisualRoot>
    {#if loading}<span aria-hidden="true">◌ </span>{/if}{@render children?.()}
  </UIVisualRoot>
  {#if overlay}<UIVisualRoot kind="overlay">
      {@render overlay()}
    </UIVisualRoot>{/if}
</button>
