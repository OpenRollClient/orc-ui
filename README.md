# OpenRollClient UI

Svelte 5 components extracted from OpenRollClient. The package includes controls, composable windows, input prompts, card faces and layout primitives. See the [gallery](https://openrollclient.github.io/orc-ui/) and [migration evidence](COVERAGE.md).

## Install

Use a Svelte-aware bundler such as Vite with the Svelte plugin. The package ships Svelte and TypeScript source.

```sh
bun add --exact @openrollclient/ui@0.2.0
```

Set `data-theme="orc-dark"` on the document element. Set `data-ui-palette` to `orc-dark`, `crimson` or `lagoon`. The global theme includes Tailwind base styles. Import it once.

```svelte
<script>
  import { UIButton, UIKbd } from '@openrollclient/ui'
  import '@openrollclient/ui/theme.css'
  let saved = $state(false)
</script>

<UIButton onclick={() => saved = true} disabled={saved}>
  {saved ? 'Saved' : 'Save'}
</UIButton>
<UIKbd keys="Ctrl+S" />
```

## Host responsibilities

- Use `configureUI` during application startup for media, icon URLs, focus and dismissal. Use `configureInputAtlas` for device artwork. Without an atlas, input prompts display their text legend. Use `configureCardAssets` for marks, actions and dice. These configuration functions are process-wide. Keep user-specific data out of them.
- Import `@openrollclient/ui/window.css` for windows. Use `provideWindowHost` in a parent component for managed windows and `provideTabHost` for navigation, translated hints and key bindings. Unmanaged tabs accept `selected` and `onSelect`.
- Supply only authorized presentation data to cards. The host must remove withheld data before it reaches the UI. The `masked` option in `defineCard` changes presentation and provides no access control. Pass prepared entity, public profile or loading data to the hand slideshow. The host resolves content and owns permissions, rules and persistence.
- The host supplies art, paper textures, atlas files and custom fonts. See the CSS variables in `lib/themes/cards.css` and `lib/orcard/paper-surface.css`. Modesto, game illustrations and controller atlases are excluded. Outfit is installed from Fontsource. Lucide attribution is in lucide.txt.

## Verification

From the checkout root, install dependencies and check the components with Bun.

```sh
bun install
bun run check
bun run styles
bun pm pack
```

To test the archive in a separate Svelte project, run `bun add ./openrollclient-ui-0.2.0.tgz` from the folder containing the archive and use the example above.

For the published gallery, run the following from the checkout root.

```sh
bun install --cwd gallery
bun run --cwd gallery build
```

Run `bun test.mjs` to check gallery previews, clipboard examples and keyboard navigation. On Linux, prepare the browser first with `bun run --bun playwright install chromium --only-shell`. Windows uses the installed Chrome browser. Run `bun consumer.mjs` to exercise the published package in a clean Svelte project, or `bun consumer.mjs ./openrollclient-ui-0.2.0.tgz` for a local build.

For isolated comparisons against the game, set `ORC_FRONT_SRC` to the prepared reference source directory and run `bun parity.mjs`. The comparisons share a theme and cover individual components. The release check also uses `ORC_ROOT` to check registry integrity, installed sources, dependency pins, gallery inventory and a game import.
