<script>
  import { catalog } from "./catalog.js";
  import Preview from "./Preview.svelte";
  import "@openrollclient/ui/theme.css";
  const initial =
    catalog.find((c) => c.name === location.hash.slice(1)) ?? catalog[0];
  let skin = $state("night"),
    query = $state(""),
    copied = $state(""),
    item = $state(initial),
    props = $state({ ...initial.props }),
    caption = $state(initial.body ?? ""),
    version = $state(0);
  let filtered = $derived(
    catalog.filter((c) =>
      (c.name + " " + c.group)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );
  function select(c) {
    item = c;
    props = { ...c.props };
    caption = c.body ?? "";
    copied = "";
    version++;
    history.replaceState(null, "", "#" + c.name);
  }
  function code() {
    const names = [
      ...new Set([
        item.name,
        ...Array.from((item.body ?? "").matchAll(/<([A-Z]\w*)/g), (m) => m[1]),
      ]),
    ];
    const attrs = Object.entries(props)
      .map(
        ([k, v]) =>
          " " + k + "={" + JSON.stringify(v).replaceAll("<", "\\u003c") + "}",
      )
      .join("");
    const body =
      item.name === "UITooltip"
        ? "{#snippet children(id)}" + item.body + "{/snippet}"
        : item.body?.startsWith("<")
          ? item.body
          : item.body
            ? "{" + JSON.stringify(caption).replaceAll("<", "\\u003c") + "}"
            : "";
    let markup = "<" + item.name + attrs + ">" + body + "</" + item.name + ">";
    if (item.name === "UIListItem") markup = "<ul>" + markup + "</ul>";
    return (
      "<script>\n  import { " +
      names.join(", ") +
      " } from '@openrollclient/ui'\n  import '@openrollclient/ui/theme.css'\n<" +
      '/script>\n\n<div data-orc-skin="' +
      skin +
      '">\n  ' +
      markup +
      "\n</div>"
    );
  }
  async function copy(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      copied = key;
      setTimeout(() => (copied = ""), 1600);
    } catch {
      copied = "manual";
    }
  }
</script>

<div class="gallery" data-orc-skin={skin}>
  <header class="bar">
    <img src="./orc.png" width="44" height="44" alt="" /><strong>
      OpenRollClient <b>UI</b>
    </strong><a href="https://github.com/OpenRollClient/orc-ui">
      GitHub ↗
    </a><label>
      Skin <select bind:value={skin}>
        <option value="night">ORC Dark</option><option value="forest">
          Evergreen
        </option><option value="paper">Parchment</option>
      </select>
    </label>
  </header>
  <div class="shell">
    <aside class="library">
      <input
        type="search"
        placeholder="Find a component"
        aria-label="Find a component"
        bind:value={query}
      />
      <nav aria-label="Components">
        {#each filtered as c, i}{#if filtered[i - 1]?.group !== c.group}<h2>
              {c.group}
            </h2>{/if}<button
            aria-current={item.name === c.name ? "page" : undefined}
            onclick={() => select(c)}
          >
            {c.name}
          </button>{:else}<p>No matching components</p>{/each}
      </nav>
    </aside>
    <main>
      <div class="crumb">Component library / {item.group}</div>
      <h1>{item.name}</h1>
      <section class="stage" aria-label="Preview">
        {#key version}<Preview {item} bind:props {caption} />{/key}
      </section>
      <section class="settings">
        <h2>Properties</h2>
        <div class="fields">
          {#each Object.keys(item.props) as k}
            {#if k === "intent" || k === "flags" || k === "kind" || (item.name === "UIDropdown" && k === "value")}
              <label>
                {k}<select bind:value={props[k]}>
                  {#each k === "intent" ? ["Commit", "Quiet", "Ghost", "Destroy"] : k === "flags" ? ["Default", "Highlighted"] : k === "kind" ? ["content", "overlay"] : props.options as opt, i}<option
                      value={k === "intent" ? i : k === "flags" ? i * 4 : opt}
                    >
                      {opt}
                    </option>{/each}
                </select>
              </label>
            {:else if typeof item.props[k] === "boolean"}<label>
                <input type="checkbox" bind:checked={props[k]} />{k}
              </label>
            {:else if typeof item.props[k] === "number"}<label>
                {k}<input type="number" bind:value={props[k]} />
              </label>
            {:else if typeof item.props[k] === "string"}<label>
                {k}<input bind:value={props[k]} />
              </label>{/if}
          {/each}
          {#if item.body && !item.body.startsWith("<")}<label>
              Content<input bind:value={caption} />
            </label>{/if}
          <button onclick={() => select(item)}>Reset</button>
        </div>
      </section>
      <section class="example">
        <div>
          <h2>Svelte example</h2>
          <button onclick={() => copy(code(), "code")}>
            {copied === "code" ? "Copied" : "Copy code"}
          </button>
        </div>
        <pre><code>{code()}</code></pre>
      </section>
      <details class="setup">
        <summary>Install and setup</summary>
        <p>
          Use Svelte 5 with Vite and the Svelte plugin. Install the package,
          then paste the example into a .svelte file.
        </p>
        <pre>npm install @openrollclient/ui</pre>
        <a href="https://www.npmjs.com/package/@openrollclient/ui">
          View on npm ↗
        </a>
      </details>
      {#if copied === "manual"}<p role="status">
          Clipboard unavailable. Select the example and copy manually.
        </p>{/if}
    </main>
  </div>
</div>
