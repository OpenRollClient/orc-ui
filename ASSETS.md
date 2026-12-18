# UI asset delivery

The UI runtime reads sprite metadata and references shared media. The npm archive excludes the WebP atlases, controller PNGs, illustrations and Modesto files. The opt-in ORC adapter configures remote hosts. Other hosts can supply their own resolvers.

## Production inputs

Run the following from the game checkout with the project's installed OGT. These generation targets write to that checkout. Use a clean build workspace with approved art.

```sh
tools/bin/ogt build game-icon-atlases --root .
tools/bin/ogt build input-atlases --root .
make build:static:thumbnails
make build:static:thumbnails:write
make validate:static:thumbnails
make validate:static:integrity
```

The game build owns the generated game icon and controller atlas files. The content publisher owns approved entry media releases and thumbnail uploads. The discovery catalog does not serve asset bytes. A release must pair each atlas page with the frame map that generated it. Preserve the source credits and controller license.

## Consumer import

From this repository run `ORC_FRONT=/path/to/game/front node assets.mjs --sync` after production of the assets. Review changes before publishing. This refreshes frame metadata from the generator and verifies hosted bytes against its output. Missing, hash-named game icon pages are staged under gallery/public/game-icons only when the app origin returns 404. The UI Pages deployment serves these missing immutable pages once. Every other failure stops the check. The UI package and the gallery point at the same files. Retain immutable pages referenced by older releases.

The generated gallery/public/ui-assets.json records exact URLs, hashes, sizes, MIME types and atlas dimensions. The controller textures use the app host, and card grids use portrait-thumb.png. Detail views use portrait.png. Avoid fetching detail art in grids. Missing art must be corrected by the producer. Use an approved versioned content pointer only for assets actually declared in its manifest. Desktop game hosts retain their own offline resolver.

Run `npm run assets:check` before release. Use `node assets.mjs --live` against the deployed public hosts. Run `npm run test:labs` for Chrome or Chromium rendering, keyboard and world-space checks. GitHub Actions validates on release tags. No production game deploy or independent content release is triggered by these tests.
