<script>
import {presentation} from './catalog.js'
import {BLEND_PAPERS,EOrcCardDisplayFlags,EUiButtonFlags,EUiIconName} from '@openrollclient/ui'
import {ORCComparisonTip,ORCEntityTip,ORCInventory,ORCLootReveal,ORCLog,ORCMinimap,ORCPortrait,ORCRarityFrame,ORCResourceCounter,ORCRoster,ORCStatusIcons,ORCTimer,ORCTurnOrder,ORCVitals} from '@openrollclient/ui'
import {UIItemGroup,UIItem,UICardHandSlideshow,EntryORCard,PublicEntryCard,PublicCreatureEntryCard,UICardTalentTree,UIHolder,UIPresetPicker,UIThemeSelect,UIWindowTabHints,UITabWindow,UITabGroup,BackgroundSlideshow,ORCardBlend,UICardActionPopover,UICardActions,UIInputIcon,UIInputButton,defineCard,ORCard,ORCardSmall,ORCardHorizontal,ORCardTooltip,ORCardContained,ORCardGlossary,ORCardCorner,ORCardThumb,ORCardFeel,ORCardCreature,ORCardCreaturePaper,ORCardCreatureBadges,ORCardAbility,ORCardAbilityPaper,ORCardClass,ORCardObject,ORCardSpell,ORCardItem,ORCardNotation,ORCardIllustration,ORCardTrait,ORCardSpellDamage,ORCGlossaryTip,UIDial,UIPolarInput,UITintWheel,UIColorRail,UIBranchTree,UITreeNode,Logo,ORCardBrand,UISecret,UIQuickMenu,UIItemShelf,UIStepper,UIListItem,UITabButton,UIItemTabButton,ORCardFooter,UIDeckTile,UIIconHolder,UIChip,UIMicroSubmenu,MediaBackground,BlurUpImage,UIButton,UIIconButton,UIToolButton,UITooltip,UIMenu,UIContextMenu,Icon,UIKbd,UIWindow,UIWindowHeader,UIWindowFooter,UIWindowContent,UIWindowAction,UIVeil,UIPanel,UIPanelSection,UIInput,UITextarea,UINumber,UISlider,UIDropdown,UICheck,UIToggle,UIField,UIFieldGroup,UISwatch,UISwatchGrid,UIRadialInput,UIMeter,UIProgressRing,UIBadge,UILockBadge,UIStatusBar,UIStat,UIReadout,UIToast,UINotice,UIContentLoading,UIStateMark,UINewMark,UIBudgetMeter,UILevelBanner,UIHeading,UILabel,UIList,UIListRow,UIAccordion,UIDisclosure,UIPresence,UIVisualRoot,UINineSlice,UIToolbar,UIToolbarGroup,UIToolbarSeparator,UIMicroGroup,UIPaletteBrowser,UIBreadcrumb,UITree,UIPagination,UICarousel,ORCardName,ORCardBanner,ORCardDesc,ORCardIcon,ORCardPalette,ORCardWorldNameplate,ORCardArtFrame,ORCardPaperSurface,CardTypeIcon,UIQuickMenuCards,UISlotCard,UISlot,UITile,UITileGrid,UITileGroup,UIDeckRow,UITalentNameplate,UITalentBubble,UIRequirementChain} from '@openrollclient/ui'
const tabs=['Map','Journal','Party'];let tabIndex=$state(1)
let picked=$state('')
let open=$state(true)
let {item,props=$bindable(),caption}=$props()
const entity=$derived(item.card?defineCard({...presentation(item,props),view:props}):null)
</script>
{#if item.name==='UIButton'}{#if props.flags & EUiButtonFlags.Icon}
  <UIButton {...props} label={caption || 'Search'}><Icon name={EUiIconName.Search}/></UIButton>
{:else}
  <UIButton {...props}>{caption}</UIButton>
{/if}{/if}
{#if item.name==='UIIconButton'}<UIIconButton {...props}  ></UIIconButton>{/if}
{#if item.name==='UIToolButton'}<UIToolButton {...props}  ></UIToolButton>{/if}
{#if item.name==='UITooltip'}<UITooltip {...props}  >{#snippet children({describedBy})}<UIButton {describedBy}>Save</UIButton>{/snippet}</UITooltip>{/if}
{#if item.name==='UIMenu'}<div style="display:grid;justify-items:center;gap:1rem"><UIMenu {...props} onPick={id=>picked=id}>{#snippet trigger()}<UIButton>Actions</UIButton>{/snippet}</UIMenu><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='UIContextMenu'}<div style="display:grid;justify-items:center;gap:1rem"><UIContextMenu {...props} onPick={id=>picked=id}><UIButton onclick={event=>{const el=event.currentTarget;const rect=el.getBoundingClientRect();el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:rect.left,clientY:rect.bottom}))}}>Open context menu</UIButton></UIContextMenu><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='Icon'}<Icon {...props}  ></Icon>{/if}
{#if item.name==='UIKbd'}<UIKbd {...props}  ></UIKbd>{/if}
{#if item.name==='UIWindow'}
  {#if open}
    <UIWindow {...props} onDismiss={()=>open=false}><p style="padding:1rem">Three companions are ready.</p>{#snippet footer()}<UIButton onclick={()=>open=false}>Continue</UIButton>{/snippet}</UIWindow>
  {:else}
    <UIButton onclick={()=>open=true}>Reopen window</UIButton>
  {/if}
{/if}
{#if item.name==='UIWindowHeader'}<ui-window class="embedded"><UIWindowHeader {...props}  ><h2>Expedition</h2></UIWindowHeader></ui-window>{/if}
{#if item.name==='UIWindowFooter'}<ui-window class="embedded"><UIWindowFooter {...props}  ><UIButton>Continue</UIButton></UIWindowFooter></ui-window>{/if}
{#if item.name==='UIWindowContent'}<ui-window class="embedded"><UIWindowContent {...props}  >{caption}</UIWindowContent></ui-window>{/if}
{#if item.name==='UIWindowAction'}<UIWindowAction {...props} onclick={() => alert("Close")} ></UIWindowAction>{/if}
{#if item.name==='UIVeil'}<span>Expedition journal</span><UIVeil {...props}  ></UIVeil>{/if}
{#if item.name==='UIPanel'}<UIPanel {...props}  >{caption}</UIPanel>{/if}
{#if item.name==='UIPanelSection'}<UIPanelSection {...props}  >{caption}</UIPanelSection>{/if}
{#if item.name==='UIInput'}<UIInput {...props}  bind:value={props.value}></UIInput>{/if}
{#if item.name==='UITextarea'}<UITextarea {...props}  ></UITextarea>{/if}
{#if item.name==='UINumber'}<UINumber {...props}  bind:value={props.value}></UINumber>{/if}
{#if item.name==='UISlider'}<UISlider {...props}  bind:value={props.value}></UISlider>{/if}
{#if item.name==='UIDropdown'}<UIDropdown {...props}  bind:value={props.value}></UIDropdown>{/if}
{#if item.name==='UICheck'}<UICheck {...props}  bind:checked={props.checked}></UICheck>{/if}
{#if item.name==='UIToggle'}<UIToggle {...props}  bind:checked={props.checked}></UIToggle>{/if}
{#if item.name==='UIField'}<UIField {...props}  >{#snippet children({id,describedBy})}<UIInput {id} {describedBy} />{/snippet}</UIField>{/if}
{#if item.name==='UIFieldGroup'}<UIFieldGroup {...props}  ><UICheck label="Leader"/><UICheck label="Guide"/></UIFieldGroup>{/if}
{#if item.name==='UISwatch'}<UISwatch {...props}  ></UISwatch>{/if}
{#if item.name==='UISwatchGrid'}<UISwatchGrid {...props}  ><UISwatch label="Amethyst" tint="#783fdd"/><UISwatch label="Gold" tint="#ffbb44"/></UISwatchGrid>{/if}
{#if item.name==='UIRadialInput'}<UIRadialInput {...props}  ></UIRadialInput>{/if}
{#if item.name==='UIMeter'}<UIMeter {...props}  ></UIMeter>{/if}
{#if item.name==='UIProgressRing'}<UIProgressRing {...props}  ></UIProgressRing>{/if}
{#if item.name==='UIBadge'}<UIBadge {...props}  >{caption}</UIBadge>{/if}
{#if item.name==='UILockBadge'}<UILockBadge {...props}  ></UILockBadge>{/if}
{#if item.name==='UIStatusBar'}<UIStatusBar {...props}  >{caption}</UIStatusBar>{/if}
{#if item.name==='UIStat'}<UIStat {...props}  ></UIStat>{/if}
{#if item.name==='UIReadout'}<UIReadout {...props}  ></UIReadout>{/if}
{#if item.name==='UIToast'}<UIToast {...props}  ></UIToast>{/if}
{#if item.name==='UINotice'}<UINotice {...props}  ></UINotice>{/if}
{#if item.name==='UIContentLoading'}<UIContentLoading {...props}  ></UIContentLoading>{/if}
{#if item.name==='UIStateMark'}<UIStateMark {...props}  ></UIStateMark>{/if}
{#if item.name==='UINewMark'}<UINewMark {...props}  ></UINewMark>{/if}
{#if item.name==='UIBudgetMeter'}<UIBudgetMeter {...props}  ></UIBudgetMeter>{/if}
{#if item.name==='UILevelBanner'}<UILevelBanner {...props}  ></UILevelBanner>{/if}
{#if item.name==='UIHeading'}<UIHeading {...props}  >{caption}</UIHeading>{/if}
{#if item.name==='UILabel'}<UILabel {...props}  >{caption}</UILabel>{/if}
{#if item.name==='UIList'}<UIList {...props}  ><UIListRow title="Northern road"/><UIListRow title="River path"/></UIList>{/if}
{#if item.name==='UIListRow'}<UIListRow {...props}  ></UIListRow>{/if}
{#if item.name==='UIAccordion'}<UIAccordion {...props}  ><UIDisclosure label="Travel">Follow the river</UIDisclosure><UIDisclosure label="Rest">Camp by the oak</UIDisclosure></UIAccordion>{/if}
{#if item.name==='UIDisclosure'}<UIDisclosure {...props}  bind:open={props.open}>{caption}</UIDisclosure>{/if}
{#if item.name==='UIPresence'}<UIPresence {...props}  >{caption}</UIPresence>{/if}
{#if item.name==='UIVisualRoot'}<UIVisualRoot {...props}  >{caption}</UIVisualRoot>{/if}
{#if item.name==='UINineSlice'}<UINineSlice {...props}  ></UINineSlice>{/if}
{#if item.name==='UIToolbar'}<UIToolbar {...props}  ><UIButton>Save</UIButton><UIToolbarSeparator/><UIButton intent={1}>Cancel</UIButton></UIToolbar>{/if}
{#if item.name==='UIToolbarGroup'}<UIToolbarGroup {...props}  ><UIButton>Read</UIButton><UIButton>Write</UIButton></UIToolbarGroup>{/if}
{#if item.name==='UIToolbarSeparator'}<UIToolbarSeparator {...props}  ></UIToolbarSeparator>{/if}
{#if item.name==='UIMicroGroup'}<UIMicroGroup {...props}  ><UIButton>Settings</UIButton></UIMicroGroup>{/if}
{#if item.name==='UIPaletteBrowser'}<UIPaletteBrowser {...props}  >{#snippet tools()}Tools{/snippet}{#snippet filters()}Filters{/snippet}{#snippet children()}Items{/snippet}</UIPaletteBrowser>{/if}
{#if item.name==='UIBreadcrumb'}<UIBreadcrumb {...props}  ></UIBreadcrumb>{/if}
{#if item.name==='UITree'}<UITree {...props}  ></UITree>{/if}
{#if item.name==='UIPagination'}<UIPagination {...props}  bind:page={props.page}></UIPagination>{/if}
{#if item.name==='UICarousel'}<UICarousel {...props}  ><UIButton>North</UIButton><UIButton>South</UIButton></UICarousel>{/if}
{#if item.name==='ORCardName'}<ORCardName {...props}  ></ORCardName>{/if}
{#if item.name==='ORCardBanner'}<ORCardBanner {...props}  ></ORCardBanner>{/if}
{#if item.name==='ORCardDesc'}<ORCardDesc {...props}  ></ORCardDesc>{/if}
{#if item.name==='ORCardIcon'}<ORCardIcon {...props}  ></ORCardIcon>{/if}
{#if item.name==='ORCardPalette'}<ORCardPalette {...props} onPick={() => alert("Picked")} ></ORCardPalette>{/if}
{#if item.name==='ORCardWorldNameplate'}<ORCardWorldNameplate {...props}  >{#snippet actions()}<UIButton>Visit</UIButton>{/snippet}</ORCardWorldNameplate>{/if}
{#if item.name==='ORCardArtFrame'}<ORCardArtFrame {...props}  >{#snippet artwork()}<img alt="ORC" src="./orc.png" />{/snippet}{#snippet children()}<ORCardName name="Riverlands"/>{/snippet}</ORCardArtFrame>{/if}
{#if item.name==='ORCardPaperSurface'}<ORCardPaperSurface {...props}  ></ORCardPaperSurface>{/if}
{#if item.name==='CardTypeIcon'}<CardTypeIcon {...props}  ></CardTypeIcon>{/if}
{#if item.name==='UIQuickMenuCards'}<UIQuickMenuCards {...props} onpick={(id)=>alert(id)} >{#snippet face(card)}{card.label}{/snippet}</UIQuickMenuCards>{/if}
{#if item.name==='UISlotCard'}<UISlotCard {...props}  >{caption}</UISlotCard>{/if}
{#if item.name==='UISlot'}<UISlot {...props}  >{caption}</UISlot>{/if}
{#if item.name==='UITile'}<UITile {...props}  ></UITile>{/if}
{#if item.name==='UITileGrid'}<UITileGrid {...props}  ><UITile label="Camp"/><UITile label="Town"/></UITileGrid>{/if}
{#if item.name==='UITileGroup'}<UITileGroup {...props}  ><UITile label="Camp"/></UITileGroup>{/if}
{#if item.name==='UIDeckRow'}<UIDeckRow {...props}  ></UIDeckRow>{/if}
{#if item.name==='UITalentNameplate'}<UITalentNameplate {...props}  ></UITalentNameplate>{/if}
{#if item.name==='UITalentBubble'}<UITalentBubble {...props}  ></UITalentBubble>{/if}
{#if item.name==='UIRequirementChain'}<UIRequirementChain {...props}  ></UIRequirementChain>{/if}

{#if item.name==='UISecret'}<UISecret {...props} ></UISecret>{/if}
{#if item.name==='UIQuickMenu'}<ui-shell-rail><UIQuickMenu {...props} onDismiss={()=>props.open=false}><ui-nav-group><UIList semantic><li class="quick-menu-collection"><UIListItem label="My characters" onClick={()=>props.title="My characters"}>{#snippet icon()}<Icon name={3} label="My characters" />{/snippet}</UIListItem></li><li class="quick-menu-collection"><UIListItem label="My campaigns" onClick={()=>props.title="My campaigns"}>{#snippet icon()}<Icon name={153} label="My campaigns" />{/snippet}</UIListItem></li><li class="quick-menu-collection"><UIListItem label="My scenarios" onClick={()=>props.title="My scenarios"}>{#snippet icon()}<Icon name={75} label="My scenarios" />{/snippet}</UIListItem></li></UIList></ui-nav-group></UIQuickMenu>{#if !props.open}<button onclick={()=>props.open=true}>Open menu</button>{/if}</ui-shell-rail>{/if}
{#if item.name==='UIItemShelf'}<UIItemShelf {...props} onDismiss={()=>props.open=false}><UIButton>Journal</UIButton></UIItemShelf>{/if}
{#if item.name==='UIStepper'}<UIStepper {...props}  bind:value={props.value}></UIStepper>{/if}
{#if item.name==='UIListItem'}<UIList semantic><li><UIListItem {...props} /></li></UIList>{/if}
{#if item.name==='UITabButton'}<UITabButton {...props} onSelect={(id)=>props.selected=id}></UITabButton>{/if}
{#if item.name==='UIItemTabButton'}<UIItemTabButton {...props} onSelect={(id)=>props.selected=id}></UIItemTabButton>{/if}
{#if item.name==='ORCardFooter'}<ORCardFooter {...props} ></ORCardFooter>{/if}
{#if item.name==='UIDeckTile'}<div style="display:grid;width:min(100%,18rem);gap:1rem"><UIDeckTile {...props} onSelect={()=>{props.selected=1;picked='Selected '+props.name}} onSecondary={()=>picked='Inspect '+props.name} onAdd={()=>{props.canAdd=0;props.state=0;props.stateLabel='Held';picked='Added '+props.name}}/><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='UIIconHolder'}<UIIconHolder {...props} ></UIIconHolder>{/if}
{#if item.name==='UIChip'}<UIChip {...props} ></UIChip>{/if}
{#if item.name==='UIMicroSubmenu'}<div style="display:grid;justify-items:center;gap:1rem"><UIMicroSubmenu {...props} onopen={()=>props.open=true} onclose={()=>props.open=false} onselect={id=>{picked=id;props.current=id;props.open=false}}></UIMicroSubmenu><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='MediaBackground'}<div style="position:relative;isolation:isolate;width:min(100%,240px);aspect-ratio:3/4;overflow:hidden"><MediaBackground {...props} /></div>{/if}
{#if item.name==='BlurUpImage'}<div style="position:relative;isolation:isolate;width:min(100%,240px);aspect-ratio:3/4;overflow:hidden"><BlurUpImage {...props} /></div>{/if}
{#if item.name==='UIDial'}<UIDial {...props} onchange={v=>props.value=v}></UIDial>{/if}
{#if item.name==='UIPolarInput'}<UIPolarInput {...props} onselect={i=>props.selected=i} onposition={(i,azimuth,elevation)=>Object.assign(props.markers[i],{azimuth,elevation})}></UIPolarInput>{/if}
{#if item.name==='UITintWheel'}<UITintWheel {...props} onchange={(hue,strength)=>props.point={hue,strength,color:"hsl("+hue*360+" "+strength*100+"% 50%)"}}></UITintWheel>{/if}
{#if item.name==='UIColorRail'}<UIColorRail {...props} onselect={i=>props.selected=i} onchange={(i,v)=>props.points[i].value=v}></UIColorRail>{/if}
{#if item.name==='UIBranchTree'}<div style="width:min(100%,48rem);--tree-height:24rem"><UIBranchTree {...props} onSelect={slug=>props.selected=slug}>{#snippet hub()}Origins{/snippet}</UIBranchTree></div>{/if}
{#if item.name==='UITreeNode'}<ui-tree style="height:8rem;width:100%"><UITreeNode {...props} onPick={()=>props.selected=1-props.selected}/></ui-tree>{/if}
{#if item.name==='Logo'}<Logo {...props} ></Logo>{/if}
{#if item.name==='ORCardBrand'}<div style="position:relative;width:min(100%,420px);height:5em;font-size:clamp(12px,3.5cqw,16px);background:var(--orc-ability-paper-texture) center/cover"><ORCardBrand {...props} /></div>{/if}
{#if item.name==='ORCard'}<ORCard {entity} variant={props.variant} />{/if}
{#if item.name==='ORCardSmall'}<ORCardSmall {entity} view={entity.view} kind={entity.kind} large={props.large} />{/if}
{#if item.name==='ORCardHorizontal'}<ORCardHorizontal {entity} view={entity.view} kind={entity.kind} compact={props.compact} />{/if}
{#if item.name==='ORCardTooltip'}<ORCardTooltip {entity} view={entity.view} kind={entity.kind} />{/if}
{#if item.name==='ORCardContained'}<ORCardContained {entity} view={entity.view} kind={entity.kind} />{/if}
{#if item.name==='ORCardGlossary'}<div style="width:min(100%,600px);padding:1em;font-size:clamp(12px,3.5cqw,18px);background:var(--orc-ability-paper-texture) center/cover"><ORCardGlossary {...props} /></div>{/if}
{#if item.name==='ORCardCorner'}<ORCardCorner {...props} />{/if}
{#if item.name==='ORCardThumb'}<ORCardThumb {...props} />{/if}
{#if item.name==='ORCardFeel'}<ORCardFeel {entity} view={entity.view} />{/if}
{#if item.name==='ORCardCreature'}<ORCardCreature {entity} view={entity.view} variant={props.variant} />{/if}
{#if item.name==='ORCardCreaturePaper'}<ORCardCreaturePaper {entity} view={entity.view} />{/if}
{#if item.name==='ORCardCreatureBadges'}<div style="width:min(100%,280px)"><orc-creature-card><orc-creature-face><orc-creature-art><MediaBackground image={{url:"https://static.openrollclient.com/creatures/ghoul/portrait.png"}} alt="Ghoul" kind={1}/></orc-creature-art><orc-creature-shade aria-hidden="true"></orc-creature-shade><orc-creature-vignette aria-hidden="true"><UINineSlice source="var(--orc-creature-material)" slice={128} width="1.55em"/></orc-creature-vignette><ORCardCreatureBadges {...props} /></orc-creature-face></orc-creature-card></div>{/if}
{#if item.name==='ORCardAbility'}<ORCardAbility {entity} view={entity.view} kind={0} variant={props.variant} />{/if}
{#if item.name==='ORCardAbilityPaper'}<ORCardAbilityPaper {entity} view={entity.view} kind={0} variant="horizontal" />{/if}
{#if item.name==='ORCardClass'}<ORCardClass {entity} view={entity.view} />{/if}
{#if item.name==='ORCardObject'}<ORCardObject {entity} view={entity.view} kind={entity.kind} variant={props.variant} />{/if}
{#if item.name==='ORCardSpell'}<ORCardSpell {entity} view={entity.view} variant={props.variant} />{/if}
{#if item.name==='ORCardItem'}<ORCardItem {entity} view={entity.view} variant={props.variant} />{/if}
{#if item.name==='ORCardNotation'}<div style="font-size:1px;width:280px"><ORCardNotation {...props} /></div>{/if}
{#if item.name==='ORCardIllustration'}<ORCardIllustration view={entity.view} kind={entity.kind} variant={props.variant} />{/if}
{#if item.name==='ORCardTrait'}<ORCardTrait {entity} view={entity.view} domain={props.domain} />{/if}
{#if item.name==='ORCardSpellDamage'}<ORCardSpellDamage {entity} view={entity.view} rangeLabel="30 ft" />{/if}
{#if item.name==='ORCGlossaryTip'}<ORCGlossaryTip {...props} />{/if}
{#if item.name==='UIInputButton'}<UIInputButton {...props} ></UIInputButton>{/if}
{#if item.name==='UIInputIcon'}<UIInputIcon {...props} ></UIInputIcon>{/if}
{#if item.name==='UICardActions'}<div style="display:grid;justify-items:center;gap:1rem"><UICardActions {...props} onaction={id=>picked=props.actions.find(action=>action.id===id)?.label??id}/><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='UICardActionPopover'}<div style="display:grid;justify-items:center;gap:1rem"><button type="button" style:anchor-name={"--card-actions-"+props.id} popovertarget={props.id}>{props.label}</button><UICardActionPopover {...props} onaction={id=>picked=props.actions.find(action=>action.id===id)?.label??id}/><output aria-live="polite">{picked}</output></div>{/if}
{#if item.name==='ORCardBlend'}<ORCardBlend paper={BLEND_PAPERS.find(p => p.id === props.paperId)}>{#snippet card()}<ORCard {entity} flags={EOrcCardDisplayFlags.IllustrationOnly | EOrcCardDisplayFlags.NoHoverVfx} />{/snippet}<p>{props.flavor || props.description}</p></ORCardBlend>{/if}
{#if item.name==='BackgroundSlideshow'}<BackgroundSlideshow {...props} ></BackgroundSlideshow>{/if}
{#if item.name==='UITabGroup'}<UITabGroup {...props} onSelect={id=>props.selected=id}></UITabGroup>{/if}
{#if item.name==='UITabWindow'}<div style="width:min(100%,42rem);height:24rem"><UITabWindow {...props} onSelect={id=>props.selected=id}><UILabel>{props.selected===1?"Overview":"Details"}</UILabel></UITabWindow></div>{/if}
{#if item.name==='UIWindowTabHints'}<div style="display:flex;align-items:center;justify-content:center;gap:1rem"><UIWindowTabHints {...props} onstep={direction=>tabIndex=(tabIndex+direction+tabs.length)%tabs.length}><output aria-live="polite"><UILabel>{tabs[tabIndex]}</UILabel></output></UIWindowTabHints></div>{/if}
{#if item.name==='UIThemeSelect'}<UIThemeSelect {...props} onchange={value=>props.theme=value}></UIThemeSelect>{/if}
{#if item.name==='UIPresetPicker'}<UIPresetPicker {...props} onpick={id=>props.selected=id}></UIPresetPicker>{/if}
{#if item.name==='UIHolder'}<UIHolder {...props} ><UILabel>Tools</UILabel></UIHolder>{/if}
{#if item.name==='UICardTalentTree'}<div style="width:min(100%,54rem);height:25rem;container-type:inline-size"><UICardTalentTree {...props} bind:selected={props.selected}>{#snippet card()}<ORCardArtFrame variant="small">{#snippet artwork()}<MediaBackground image={{url:"https://static.openrollclient.com/creatures/ghoul/portrait.png"}} alt="Ghoul" kind={1} eager />{/snippet}{#snippet children()}<ORCardName name="Ghoul" class="absolute bottom-0 left-0" />{/snippet}</ORCardArtFrame>{/snippet}{#snippet controls()}<UILabel>Talents</UILabel>{/snippet}{#snippet footer()}<output aria-live="polite">{props.branches.find(branch=>branch.id===props.selected)?.label}</output>{/snippet}</UICardTalentTree></div>{/if}
{#if item.name==='PublicCreatureEntryCard'}<PublicCreatureEntryCard profile={entity} variant={props.variant}></PublicCreatureEntryCard>{/if}
{#if item.name==='PublicEntryCard'}<PublicEntryCard profile={entity} variant={props.variant}></PublicEntryCard>{/if}
{#if item.name==='EntryORCard'}<EntryORCard {entity} variant={props.variant}></EntryORCard>{/if}
{#if item.name==='UICardHandSlideshow'}<UICardHandSlideshow items={[{id:"one",label:props.name,entity},{id:"two",label:"Second",entity:{...entity,view:{...entity.view,name:"Second"}}}]} variant={props.variant}></UICardHandSlideshow>{/if}
{#if item.name==='UIItem'}<UIItem {...props} onSelect={()=>props.selected=!props.selected}>{props.data}</UIItem>{/if}
{#if item.name==='UIItemGroup'}<UIItemGroup {...props} bind:value={props.value}><UIItem data="a" flag={1}>Scout</UIItem><UIItem data="b" flag={2}>Guide</UIItem></UIItemGroup>{/if}
{#if item.name==='ORCComparisonTip'}<ORCComparisonTip  {entity} against={defineCard({...entity,view:{...props,name:"Dagger",art:"https://static.openrollclient.com/items/dagger/portrait.png"}})}>{#snippet children({describedBy})}<UIButton {describedBy}>Inspect longsword</UIButton>{/snippet}</ORCComparisonTip>{/if}
{#if item.name==='ORCEntityTip'}<ORCEntityTip  link="[[items/longsword|Longsword]]" resolve={async () => entity}>{#snippet children({describedBy})}<UIButton {describedBy}>Inspect longsword</UIButton>{/snippet}</ORCEntityTip>{/if}
{#if item.name==='ORCInventory'}<ORCInventory {...props} ></ORCInventory>{/if}
{#if item.name==='ORCLootReveal'}<ORCLootReveal {...props} bind:open={props.open}></ORCLootReveal>{/if}
{#if item.name==='ORCLog'}<ORCLog {...props} ></ORCLog>{/if}
{#if item.name==='ORCMinimap'}<ORCMinimap {...props} ></ORCMinimap>{/if}
{#if item.name==='ORCPortrait'}<ORCPortrait {...props} ></ORCPortrait>{/if}
{#if item.name==='ORCRarityFrame'}<ORCRarityFrame {...props} ><UIChip>Moonstone</UIChip></ORCRarityFrame>{/if}
{#if item.name==='ORCResourceCounter'}<ORCResourceCounter {...props} ></ORCResourceCounter>{/if}
{#if item.name==='ORCRoster'}<ORCRoster {...props} onPick={picked=>props.rows=props.rows.map(row=>({...row,selected:row.key===picked.key?1:0}))} />{/if}
{#if item.name==='ORCStatusIcons'}<ORCStatusIcons {...props} >{#snippet icon(row)}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus reveals the definition.) -->
  <span role="img" style="pointer-events:auto" tabindex="0" aria-label={row.label} aria-description={row.meaning}><Icon name={row.key==='b'?112:108} size={18} /></span>
{/snippet}</ORCStatusIcons>{/if}
{#if item.name==='ORCTimer'}<ORCTimer {...props} deadline={Date.now()+30000}></ORCTimer>{/if}
{#if item.name==='ORCTurnOrder'}<ORCTurnOrder {...props} ></ORCTurnOrder>{/if}
{#if item.name==='ORCVitals'}<ORCVitals {...props} ></ORCVitals>{/if}
