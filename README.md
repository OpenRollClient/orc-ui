# OpenRollClient UI

Portable Svelte 5 components. [Explore the interactive gallery](https://openrollclient.github.io/orc-ui/).

Install with `npm install @openrollclient/ui` in a Svelte 5 project using the Svelte Vite plugin.

```svelte
<script>
  import { UIButton, UIKbd, UILabel } from '@openrollclient/ui'
  import '@openrollclient/ui/theme.css'
  let count = $state(0)
</script>

<div data-orc-skin="night">
  <UILabel>Count {count}</UILabel>
  <UIButton onclick={() => count++}>Add</UIButton>
  <UIKbd keys="Ctrl+K" />
</div>
```

Use night, forest or paper on a container. Override --orc-action, --orc-ink, --orc-surface, --orc-stroke and --orc-bright locally. UIVisualRoot separates the button face, content and overlay. Set EUiButtonFlags.Submit to submit a form. For a focusable unavailable action, set disabled and focusableWhenDisabled and supply describedBy with a help element ID.

## Compatibility

0.1.0 is an initial standalone API. UIKbd and UILabel are extracted components and can also be imported directly from @openrollclient/ui/UIKbd.svelte and @openrollclient/ui/UILabel.svelte. Those two imports include their own styles. Other controls are portable implementations. They do not replace game-specific contracts. ORCard takes title, subtitle and child content. The host resolves entities, permissions, routing, translations and assets.

## Development

Run `npm ci`, `npm run build` and `npm test`. Tests use Chrome on Windows and Playwright Chromium elsewhere. Use `npm run dev` for the gallery. The public gallery icon is OpenRollClient branding and is excluded from the npm package.
