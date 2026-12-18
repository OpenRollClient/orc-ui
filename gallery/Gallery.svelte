<script>
  import { catalog, presentation, cardIcons } from "./catalog.js";
  import {EUiWindowFlags,EUiWindowMotion,EUiTabStripFlags,BLEND_PAPERS,UIInput as InputSample, EUiInputKind, EUiInputDensity, EUiInputFlags, EUiButtonFlags} from '@openrollclient/ui'
  import {
    EUiTone, EUiIconName, EUiIconAppearance, EUiIconHolder, EUiIconHolderVariant,
    EUiTalentBubbleVariant, EUiTalentBubbleTier, EUiTalentBubbleShape, EUiTalentBubbleState,
    EUiItemVariant, EUiItemSelect, EUiItemOrientation, EUiBadgeCut, EUiBadgeOrnament,
    EUiBadgeMotionFlags, EUiMeterMotionFlags, EUiTileVariant, EUiFieldLayout, EOrcRarity, EOrcInventoryDensity
  } from '@openrollclient/ui'
  import {INPUT_DEVICES, loadInputBundle, EUiInputIconFlags} from '@openrollclient/ui'
  import './card-roles.css'
  import roleStyles from './card-roles.css?raw'
  import cardSetup from './card-assets.js?raw'
  const prompt=$derived(item.name==='UIInputIcon'||item.name==='UIInputButton')
  const bundle=$derived(prompt?loadInputBundle(props.device):null)
  function changeDevice(event){
    const device=Number(event.currentTarget.value)
    const slug=INPUT_DEVICES.find(d=>d.id===device).slug
    props.input=slug==='keyboard'?'enter':slug==='playstation'?'face-cross':'face-a'
    props.device=device
  }
  const binary={Off:0,On:1}
  const choices={
    CardTypeIcon:{name:Object.fromEntries(cardIcons.map(name=>[name,name]))},
    ORCRoster:{expanded:binary},ORCPortrait:{down:binary},
    UISecret:{script:{Runic:0,Elven:1,Draconic:2,Demonic:3},revealed:binary},
    ORCardTrait:{domain:{Trait:'trait',Race:'race',Background:'background'}},
    ORCardIllustration:{variant:{Card:'card',Tiny:'tiny',Horizontal:'horizontal',Tooltip:'tooltip'}},
    ORCardThumb:{kind:{Spell:'spell',Creature:'creature',Item:'item',Class:'class',Race:'race',Background:'background',Trait:'trait'}},
    UIBadge:{tone:EUiTone,density:EUiInputDensity,cut:EUiBadgeCut,ornament:EUiBadgeOrnament,
      round:binary,rarity:{None:0,...EOrcRarity},obscured:binary},
    UIChip:{tone:EUiTone},UINotice:{tone:EUiTone},UIMeter:{tone:EUiTone},UIProgressRing:{tone:EUiTone},
    UIField:{layout:EUiFieldLayout},UIItemGroup:{mode:EUiItemSelect,orientation:EUiItemOrientation,variant:EUiItemVariant},
    UITile:{variant:EUiTileVariant},UITileGrid:{variant:EUiTileVariant},
    UITalentBubble:{shape:EUiTalentBubbleShape,state:EUiTalentBubbleState,tier:EUiTalentBubbleTier,variant:EUiTalentBubbleVariant},
    Icon:{name:EUiIconName,appearance:EUiIconAppearance,rotate:{'0°':0,'90°':90,'180°':180,'270°':270}},
    UIIconHolder:{name:EUiIconName,iconAppearance:EUiIconAppearance,holder:EUiIconHolder,variant:EUiIconHolderVariant},
    ORCInventory:{density:EOrcInventoryDensity},ORCRarityFrame:{rarity:{None:0,...EOrcRarity}}
  }
  const motions={UIBadge:EUiBadgeMotionFlags,UIMeter:EUiMeterMotionFlags}
  const fields = [
    ['Text','Rowan'],['Search','Wizard'],['Email','rowan@example.org'],['Password','Moonstone'],
    ['Number','42'],['Code','1d20 + 3'],['Date','2026-12-18'],['Time','12:30'],['Color','#4b78aa']
  ]
  function inputKind(name){
    props.kind=EUiInputKind[name]
    props.value=fields.find(([key])=>key===name)[1]
    props.label=name
    props.placeholder=name
  }
  const layouts=Object.entries(EUiWindowFlags).filter(([name])=>!['Managed','None'].includes(name))
  const inputFlags=['Invalid','Disabled','Clearable','Autofocus','Required'].map(name=>[name,EUiInputFlags[name]])
  const buttonFlags=Object.entries(EUiButtonFlags).filter(([,bit])=>bit!==0)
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
  const cardWidth=$derived(props.horizontal || props.variant?.toString().startsWith('horizontal') ? 420 : item.width)
  function code() {
    const names = [
      ...new Set([
        item.name,
        ...Array.from((item.body ?? "").matchAll(/<([A-Z]\w*)/g), (m) => m[1]),
      ]),
    ];
    if(item.card)names.push("defineCard")
    if(item.name==='ORCardBlend')names.push('BLEND_PAPERS','EOrcCardDisplayFlags')
    const iconButton=item.name==='UIButton' && (props.flags & EUiButtonFlags.Icon)!==0
    if(iconButton)names.push('Icon','EUiIconName')
    const attrs = item.card?"": item.extra.includes("props.") ? " {...props}" : Object.entries(props)
      .map(
        ([k, v]) =>
          " " + k + "={" + JSON.stringify(v).replaceAll("<", "\\u003c") + "}",
      )
      .join("");
    const body=iconButton?'<Icon name={EUiIconName.Search}/>':/^[<{]/.test(item.body)?item.body:item.body?'{'+JSON.stringify(caption).replaceAll('<','\\u003c')+'}':''
    const extra=iconButton?' label={'+JSON.stringify(caption||'Search').replaceAll('<','\\u003c')+'}':item.extra?' '+item.extra:''
    let markup=(item.before??'')+'<'+item.name+attrs+extra+'>'+body+'</'+item.name+'>'
    const menu=['UICardActions','UICardActionPopover','UIMenu','UIContextMenu','UIMicroSubmenu'].includes(item.name)
    if(item.name==='UIDeckTile')markup='<div style="display:grid;width:min(100%,18rem);gap:1rem">'+markup+'<output aria-live="polite">{picked}</output></div>'
    if(item.name==='UIBranchTree')markup='<div style="width:min(100%,48rem);--tree-height:24rem">'+markup+'</div>'
    if(item.name==='UICardTalentTree')markup='<div style="width:min(100%,54rem);height:25rem;container-type:inline-size">'+markup+'</div>'
    if(item.name==='UIWindowTabHints')markup='<div style="display:flex;align-items:center;justify-content:center;gap:1rem">'+markup+'</div>'
    if(item.name==='UITabWindow')markup='<div style="width:min(100%,42rem);height:24rem">'+markup+'</div>'
    if(menu)markup='<div style="display:grid;justify-items:center;gap:1rem">'+markup+'<output aria-live="polite">{picked}</output></div>'
    if(item.name==='UIWindow')markup='{#if open}'+markup+'{:else}<UIButton onclick={()=>open=true}>Reopen window</UIButton>{/if}'
    if(item.width)markup='<div style="width:min(100%,'+cardWidth+'px)">'+markup+'</div>'
    if(['UIWindowContent','UIWindowHeader','UIWindowFooter'].includes(item.name))markup='<ui-window class="embedded">'+markup+'</ui-window>'
    if(item.name==='UIQuickMenu')markup='<ui-shell-rail style="position:relative;display:block;width:20rem;height:22rem">'+markup+'{#if !props.open}<button onclick={()=>props.open=true}>Open menu</button>{/if}</ui-shell-rail>'
    if(item.name==='UIVeil')markup='<div style="isolation:isolate;position:relative;padding:2rem">Expedition journal'+markup+'</div>'
    if(['BlurUpImage','MediaBackground'].includes(item.name))markup='<div style="position:relative;isolation:isolate;width:min(100%,240px);aspect-ratio:3/4;overflow:hidden">'+markup+'</div>'
    if(item.name==='ORCardCreatureBadges')names.push('MediaBackground','UINineSlice')
    if(item.name==='ORCardCreatureBadges')markup='<div style="width:min(100%,280px)"><orc-creature-card><orc-creature-face><orc-creature-art><MediaBackground image={{url:"https://static.openrollclient.com/creatures/ghoul/portrait.png"}} alt="Ghoul" kind={1}/></orc-creature-art><orc-creature-shade aria-hidden="true"></orc-creature-shade><orc-creature-vignette aria-hidden="true"><UINineSlice source="var(--orc-creature-material)" slice={128} width="1.55em"/></orc-creature-vignette>'+markup+'</orc-creature-face></orc-creature-card></div>'
    if(item.name==='ORCardBrand')markup='<div style="position:relative;width:min(100%,420px);height:5em;font-size:clamp(12px,3.5cqw,16px);background:var(--orc-ability-paper-texture) center/cover">'+markup+'</div>'
    if(item.name==='ORCardGlossary')markup='<div style="width:min(100%,600px);padding:1em;font-size:clamp(12px,3.5cqw,18px);background:var(--orc-ability-paper-texture) center/cover">'+markup+'</div>'
    if(item.name==='ORCardNotation')markup='<div style="font-size:1px;width:280px">'+markup+'</div>'
    if(item.name==='UIListItem'){
      names.push('UIList')
      markup='<UIList semantic><li>'+markup+'</li></UIList>'
    }
    if(item.name==='UITreeNode')markup='<ui-tree style="height:8rem;width:100%">'+markup+'</ui-tree>'
    const init=item.name==='UIWindowTabHints'?"const tabs=['Map','Journal','Party'];let tabIndex=$state(1)\n":item.name==='UIWindow'?'let open=$state(true)\n':item.card?'let props=$state('+JSON.stringify(props).replaceAll('<','\\u003c')+')\nconst entity=$derived(defineCard({...'+JSON.stringify(presentation(item,props))+',view:props}))\n':item.extra.includes('props.')?'let props=$state('+JSON.stringify(props).replaceAll('<','\\u003c')+')\n':''
    return '<script>\n import { '+names.join(', ')+" } from '@openrollclient/ui'\n import {configureOrcAssets} from '@openrollclient/ui/orc'\n configureOrcAssets()\n"+(item.group==='Cards'?cardSetup.replace('export function','function')+'\ninstallCardArt()\n':'')+" import '@openrollclient/ui/orc.css'\n import '@openrollclient/ui/skins.css'\n import '@openrollclient/ui/theme.css'\n import '@openrollclient/ui/window.css'\n import {onMount} from 'svelte'\n onMount(()=>{document.documentElement.dataset.theme='"+theme+"';document.documentElement.dataset.uiPalette='"+skin+"'})\n"+(item.name==='UITreeNode'?"import '@openrollclient/ui/UIBranchTree.svelte'\n":"")+(menu||item.name==='UIDeckTile'?"let picked=$state('')\n":'')+init+"<"+'/script>\n'+markup+(item.name==='ORCardTrait'?'\n<style>:global {'+roleStyles+'}</style>':'')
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
    <img src="https://static.openrollclient.com/logonat.webp" width="44" height="44" alt="" /><strong>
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
        {#key version}
          {#if item.width}
            <div style:width={'min(100%,'+cardWidth+'px)'}><Preview {item} bind:props {caption} /></div>
          {:else}
            <Preview {item} bind:props {caption} />
          {/if}
        {/key}
      </section>
      <section class="settings">
        <h2>Properties</h2>
        <div class="fields">
          {#each Object.keys(item.props) as k}
            {#if item.name==='UICardActions' && k==='appearance'}
              <label>Finish<select aria-label="Finish" bind:value={props.appearance}>
                {#each ['Default','Variant 1','Variant 2'] as title,index}<option value={index}>{title}</option>{/each}
              </select></label>
            {:else if item.name==='UICardActions' && k==='shape'}
              <label>Frame<select aria-label="Frame" bind:value={props.shape}>
                <option value={0}>Automatic</option><option value={6}>Hexagon</option><option value={8}>Octagon</option>
              </select></label>
            {:else if item.name==='UICardActionPopover' && k==='actions'}
              <label><input type="checkbox" checked={props.actions.length===1} onchange={event=>props.actions=event.currentTarget.checked?item.props.actions.slice(0,1):item.props.actions}/>Single action</label>
            {:else if item.name==='UIDeckTile' && k==='state'}
              <label>Tile state<select value={props.state} onchange={event=>{
                props.state=Number(event.currentTarget.value)
                props.stateLabel=event.currentTarget.selectedOptions[0].text
                props.canAdd=props.state===2?1:0
              }}>{#each ['Held','Granted','Available','Locked'] as label,index}<option value={index}>{label}</option>{/each}</select></label>
            {:else if item.name==='UIDeckTile' && ['selected','isNew','canAdd'].includes(k)}
              <label><input type="checkbox" checked={props[k]===1} disabled={k==='canAdd'&&props.state!==2} onchange={event=>props[k]=Number(event.currentTarget.checked)}/>{k}</label>
            {:else if item.name==='ORCardCreatureBadges' && k==='card'}
              <label>Badge<select value={props.card.showsThreat?'threat':'class'} onchange={event=>props.card=event.currentTarget.value==='threat'?item.props.card:{...item.props.card,showsThreat:false,classes:[{slug:'wizard',label:'Wizard',image:{url:'https://static.openrollclient.com/classes/wizard/portrait-thumb.png'}}]}}>
                <option value="threat">Threat</option>
                <option value="class">Class</option>
              </select></label>
            {:else if item.name==='ORCardNotation' && k==='parts'}
              <label>Die<select value={props.parts[0].sides} onchange={e=>props.parts=[{...props.parts[0],sides:Number(e.currentTarget.value)}]}>
                {#each [4,6,8,10,12,20] as sides}<option value={sides}>d{sides}</option>{/each}
              </select></label>
              <label>Count<input type="number" min="1" max="99" value={props.parts[0].text} onchange={e=>props.parts=[{...props.parts[0],text:String(Math.min(99,Math.max(1,Math.round(Number(e.currentTarget.value)))))}]}/></label>
              <label>Notation mode<select value={props.mode??'inline'} onchange={e=>props.mode=e.currentTarget.value}>
                {#each ['inline','description','cut','counter'] as mode}<option value={mode}>{mode}</option>{/each}
              </select></label>
            {:else if prompt && k==='device'}
              <label>Device<select value={props.device} onchange={changeDevice}>
                {#each INPUT_DEVICES as device}<option value={device.id}>{device.label}</option>{/each}
              </select></label>
            {:else if prompt && k==='input'}
              {#await bundle}
                <span>Loading inputs…</span>
              {:then atlas}
                <label>Input<select bind:value={props.input}>
                  {#each atlas.inputs as entry}<option value={entry.id}>{entry.id}</option>{/each}
                </select></label>
              {:catch}
                <span role="alert">Could not load device inputs.</span>
              {/await}
            {:else if prompt && (k==='flags'||k==='iconFlags')}
              {#each ['Container','Glyph','Monochrome','Pressed'] as name}
                {@const bit=EUiInputIconFlags[name]}
                <label><input type="checkbox" checked={!!(props[k]&bit)} onchange={()=>props[k]^=bit}/>{name}</label>
              {/each}
            {:else if choices[item.name]?.[k]}
              <label>{k}<select aria-label={k} bind:value={props[k]}>
                {#each Object.entries(choices[item.name][k]) as [name,value]}<option {value}>{name}</option>{/each}
              </select></label>
            {:else if k==='motion' && motions[item.name]}
              {#each Object.entries(motions[item.name]) as [name,bit]}
                {#if bit!==0}<label><input type="checkbox" checked={!!(props.motion&bit)} onchange={()=>props.motion^=bit}/>{name}</label>{/if}
              {/each}
            {:else if ['UIWindow','UITabWindow'].includes(item.name) && k==='flags'}
              {#each layouts as [name,bit]}
                {#if name!=='FitHeaderTabs'||item.name==='UITabWindow'}
                  <label><input type="checkbox" checked={!!(props.flags&bit)} onchange={()=>props.flags^=bit}/>{name}</label>
                {/if}
              {/each}
            {:else if ['UIWindow','UITabWindow'].includes(item.name) && k==='motion'}
              <label>Motion<select aria-label="Motion" bind:value={props.motion}>
                {#each Object.entries(EUiWindowMotion) as [name,value]}<option {value}>{name}</option>{/each}
              </select></label>
            {:else if item.name==='UITabWindow' && k==='strip'}
              <label>Tab placement<select aria-label="Tab placement" bind:value={props.strip}>
                <option value={EUiTabStripFlags.None}>Horizontal</option><option value={EUiTabStripFlags.Vertical}>Vertical</option>
              </select></label>
            {:else if item.name==='ORCardBlend' && k==='paperId'}
              <label>Paper<select aria-label="Paper" bind:value={props.paperId}>
                {#each BLEND_PAPERS as paper}<option value={paper.id}>{paper.label}</option>{/each}
              </select></label>
            {:else if item.name==='UIInput' && k==='kind'}
              <label>Kind<select aria-label="Kind" value={props.kind} onchange={event=>inputKind(fields[event.currentTarget.selectedIndex][0])}>
                {#each fields as [key]}<option value={EUiInputKind[key]}>{key}</option>{/each}
              </select></label>
            {:else if item.name==='UIInput' && k==='density'}
              <label>Density<select aria-label="Density" bind:value={props.density}>
                {#each Object.entries(EUiInputDensity) as [title,value]}<option {value}>{title}</option>{/each}
              </select></label>
            {:else if k==='flags' && (item.name==='UIInput'||item.name==='UIButton')}
              {#each item.name==='UIInput'?inputFlags:buttonFlags as [name,bit]}
                <label><input type="checkbox" checked={!!(props.flags&bit)} onchange={()=>{props.flags^=bit;if(name==='Autofocus')version++}}/>{name}</label>
              {/each}
            {:else if item.name==='ORCard'&&k==='variant'}<label>variant<select aria-label="variant" bind:value={props.variant}>{#each cardVariants as v}<option value={v}>{v}</option>{/each}</select></label>{:else if item.name==='UIButton' && roles[k]}<label>{k}<select aria-label={k} bind:value={props[k]}>{#each roles[k] as title,index}<option value={index}>{title}</option>{/each}</select></label>{:else if k==='intent'}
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
          {#if item.name==='UIButton'}
            <label>Pressed<select aria-label="Pressed" value={props.pressed??-1} onchange={event=>{
              const v=Number(event.currentTarget.value)
              if(v===-1)delete props.pressed
              else props.pressed=v
            }}><option value={-1}>Unset</option><option value={0}>Off</option><option value={1}>On</option></select></label>
          {/if}
          <button onclick={() => select(item)}>Reset</button>
        </div>
      </section>
      {#if item.name==='UIButton'}<section class="labspace"><Matrix {pick}/></section>{/if}
      {#if item.name==='UIInput'}
        <section class="labspace">
          <h2>Input variants</h2>
          <div class="input-kinds">
            {#each fields as [key,value]}
              <div>
                <button onclick={()=>{inputKind(key);window.scrollTo(0,0)}}>{key}</button>
                <InputSample label={key+' sample'} kind={EUiInputKind[key]} density={props.density} {value} />
              </div>
            {/each}
          </div>
        </section>
      {/if}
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
        <pre>npm install @openrollclient/ui@0.2.4</pre>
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

<style>
.input-kinds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:1.25rem}
.input-kinds>div{display:grid;min-width:0;gap:.6rem}
.input-kinds button{justify-self:start;padding:.3rem .7rem;cursor:pointer;color:var(--color-ink);border:1px solid var(--color-stroke);border-radius:.4rem}
</style>
