<script>
  import { catalog } from "./catalog.js";
  import Preview from "./Preview.svelte";
  import "@openrollclient/ui/theme.css";
  import {labs} from './labs/routes.js'
  import {onMount} from 'svelte'
  import Matrix from './labs/Matrix.svelte'
  const labId=location.hash.slice(5)
  let lab=$state(location.hash.startsWith('#lab/')&&labs[labId]?labId:'')
  let loadingLab=$derived(lab?labs[lab].load():null)
  let theme=$state('orc-dark')
  const cardVariants=['card','large','tiny','small','horizontal','horizontal-compact','tooltip','contained','thumb']
  const roles={appearance:['Standard','Soft bevel','Filled bevel'],density:['Comfortable','Compact','Roomy'],intent:['Commit','Quiet','Ghost','Destroy'],clip:['None','Glow','Sheen','Halo','Ember','Tide']}
  onMount(()=>{const change=()=>{const key=location.hash.slice(1);if(key.startsWith('lab/')&&labs[key.slice(4)])lab=key.slice(4);else{const c=catalog.find(row=>row.name===key);if(c)select(c)}};window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)})
  const groups=[...new Set(catalog.map(c=>c.group))]
  function showLab(id){lab=id;query='';history.replaceState(null,'','#lab/'+id);window.scrollTo(0,0)}
  function pick(values,label){select(catalog.find(c=>c.name==='UIButton'));Object.assign(props,values);caption=label;window.scrollTo(0,0)}
  const initial =
    catalog.find((c) => c.name === location.hash.slice(1)) ?? catalog[0];
  let skin = $state("orc-dark"),
    query = $state(""),
    copied = $state(""),
    item = $state(initial),
    props = $state({ ...initial.props }),
    caption = $state(initial.body ?? ""),
    version = $state(0);
  let filtered = $derived(
    [...catalog].sort((a,b)=>groups.indexOf(a.group)-groups.indexOf(b.group)).filter((c) =>
      (c.name + " " + c.group)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );
  function select(c) {
    lab="";item = c;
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
    if(item.card)names.push("defineCard")
    const attrs = item.card?"": item.extra.includes("props.") ? " {...props}" : Object.entries(props)
      .map(
        ([k, v]) =>
          " " + k + "={" + JSON.stringify(v).replaceAll("<", "\\u003c") + "}",
      )
      .join("");
    const body=/^[<{]/.test(item.body)?item.body:item.body?'{'+JSON.stringify(caption).replaceAll('<','\\u003c')+'}':''
    const extra=item.extra?' '+item.extra:''
    let markup=(item.before??'')+'<'+item.name+attrs+extra+'>'+body+'</'+item.name+'>'
    if(['UIWindowContent','UIWindowHeader','UIWindowFooter'].includes(item.name))markup='<ui-window class="embedded">'+markup+'</ui-window>'
    if(item.name==='UIQuickMenu')markup='<ui-shell-rail style="position:relative;display:block;width:20rem;height:22rem">'+markup+'</ui-shell-rail>'
    if(item.name==='UIVeil')markup='<div style="isolation:isolate;position:relative;padding:2rem">Expedition journal'+markup+'</div>'
    const init=item.card?'let props=$state('+JSON.stringify(props).replaceAll('<','\\u003c')+')\nconst entity=$derived(defineCard({...'+JSON.stringify(item.card)+',view:props}))\n':item.extra.includes('props.')?'let props=$state('+JSON.stringify(props).replaceAll('<','\\u003c')+')\n':''
    return '<script>\n import { '+names.join(', ')+" } from '@openrollclient/ui'\n import {configureOrcAssets} from '@openrollclient/ui/orc'\n import '@openrollclient/ui/orc.css'\n import '@openrollclient/ui/skins.css'\n configureOrcAssets()\n import '@openrollclient/ui/theme.css'\n import '@openrollclient/ui/window.css'\n import {onMount} from 'svelte'\n onMount(()=>{document.documentElement.dataset.theme='"+theme+"';document.documentElement.dataset.uiPalette='"+skin+"'})\n"+init+"<"+'/script>\n'+markup
  }
  $effect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.dataset.uiPalette=skin})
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
    <img src="./logonat.webp" width="44" height="44" alt="" /><strong>
      OpenRollClient <b>UI</b>
    </strong><a href="https://github.com/OpenRollClient/orc-ui">
      GitHub ↗
    </a><label>
      Skin <select bind:value={skin}>
        <option value="orc-dark">ORC Dark</option><option value="lagoon">
          Lagoon
        </option><option value="crimson">Crimson</option>
      </select>
    </label>
    <label>Theme <select bind:value={theme}>{#each ['orc-dark','orc-gilt','orc-moon','orc-vellum','orc-ember','orc-contrast','orc-iron','orc-grove','orc-book','orc-astral','orc-cinder','orc-brass','orc-dark-backup','slop'] as key}<option value={key}>{key.replace('orc-','')}</option>{/each}</select></label>
  </header>
  <div class="shell">
    <aside class="library">
      <input
        type="search"
        placeholder="Find a component"
        aria-label="Find a component"
        bind:value={query}
      />
      <details class="lab-list" open={!!lab}>
        <summary>UI Labs · {Object.keys(labs).length}</summary>
        {#each Object.entries(labs) as [id,entry]}{#if entry.title.toLowerCase().includes(query.toLowerCase())}<button aria-current={id===lab?'page':undefined} onclick={()=>showLab(id)}>{entry.title}</button>{/if}{/each}
      </details>
      <nav aria-label="Components">
        {#each filtered as c, i}{#if filtered[i - 1]?.group !== c.group}<h2>
              {c.group}
            </h2>{/if}<button
            aria-current={!lab && item.name === c.name ? "page" : undefined}
            onclick={() => select(c)}
          >
            {c.name}
          </button>{:else}<p>No matching components</p>{/each}
      </nav>
    </aside>
    <main class:labview={!!lab}>
      <div class="lablinks"><button onclick={()=>showLab('buttons')}>Button lab</button><button onclick={()=>showLab('world')}>3D card world</button><button onclick={()=>showLab('cards')}>Card sizes</button>{#if lab}<button onclick={()=>select(item)}>Back to component</button>{/if}</div>
      {#if lab}
        <div class="crumb">UI Labs / {labs[lab].title}</div>
        {#key lab}<section class="labspace" aria-label="UI Lab" data-lab={lab}>
          {#await loadingLab}<p>Loading lab…</p>{:then mod}
            {@const Lab=mod.default}
            <ui-lab-page><Lab/>{#if lab==='buttons'}<Matrix {pick}/>{/if}</ui-lab-page>
          {:catch error}<p role="alert">{error.message}</p>{/await}
        </section>{/key}
      {:else}
      <div class="crumb">Component library / {item.group}</div>
      <h1>{item.name}</h1>
      <section class="stage" data-component={item.name} aria-label="Preview">
        {#key version}<Preview {item} bind:props {caption} />{/key}
      </section>
      <section class="settings">
        <h2>Properties</h2>
        <div class="fields">
          {#each Object.keys(item.props) as k}
            {#if item.name==='ORCard'&&k==='variant'}<label>variant<select aria-label="variant" bind:value={props.variant}>{#each cardVariants as v}<option value={v}>{v}</option>{/each}</select></label>{:else if item.name==='UIButton' && roles[k]}<label>{k}<select aria-label={k} bind:value={props[k]}>{#each roles[k] as title,index}<option value={index}>{title}</option>{/each}</select></label>{:else if k==='intent'}
<label>{k}<select aria-label={k} bind:value={props[k]}>{#each ['Commit','Quiet','Ghost','Destroy'] as label,i}<option value={i}>{label}</option>{/each}</select></label>
{:else if k==='value' && item.name==='UIDropdown'}
<label>{k}<select aria-label={k} bind:value={props[k]}>{#each props.options as opt}<option value={opt.value}>{opt.label}</option>{/each}</select></label>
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
          {#if item.body && !/^[<{]/.test(item.body)}<label>
              Content<input bind:value={caption} />
            </label>{/if}
          <button onclick={() => select(item)}>Reset</button>
        </div>
      </section>
      {#if item.name==='UIButton'}<section class="labspace"><Matrix {pick}/></section>{/if}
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
        <pre>npm install @openrollclient/ui@0.2.1</pre>
        <a href="./CREDITS.md">Input art credits</a> · <a href="./LICENSE.txt">License</a> · <a href="https://www.npmjs.com/package/@openrollclient/ui">
          View on npm ↗
        </a>
      </details>
      {#if copied === "manual"}<p role="status">
          Clipboard unavailable. Select the example and copy manually.
        </p>{/if}
      {/if}
    </main>
  </div>
</div>
