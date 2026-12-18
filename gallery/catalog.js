import {scenes,stardust} from './backgrounds.js'
import {ghoul} from './creature.js'
export const cardIcons=['Swords','Sparkles','Sun','Leaf','Skull','Dna','Wand2','Shield','Book','Eye','Circle']
export const catalog=[
  {
    "group": "Actions",
    "name": "UIButton",
    "props": {
      "intent": 0,
      "density": 0,
      "appearance": 0,
      "flags": 0,
      "clip": 0,
      "disabled": false,
      "loading": false,
      "focusableWhenDisabled": false
    },
    "body": "Start adventure",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UIIconButton",
    "props": {
      "name": 1,
      "iconAppearance": 0,
      "label": "Search",
      "disabled": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UIToolButton",
    "props": {
      "name": 1,
      "iconAppearance": 1,
      "label": "Search"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UITooltip",
    "props": {
      "text": "Save your changes",
      "side": 0,
      "delayMs": 120
    },
    "body": "{#snippet children({describedBy})}<UIButton {describedBy}>Save</UIButton>{/snippet}",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UIMenu",
    "props": {
      "items": [
        {
          "id": "save",
          "label": "Save",
          "disabled": 0
        },
        {
          "id": "edit",
          "label": "Edit",
          "disabled": 1
        }
      ]
    },
    "body": "{#snippet trigger()}<UIButton>Actions</UIButton>{/snippet}",
    "extra": "onPick={id=>picked=id}"
  },
  {
    "group": "Actions",
    "name": "UIContextMenu",
    "props": {
      "items": [
        {
          "id": "copy",
          "label": "Copy",
          "disabled": 0
        },
        {
          "id": "paste",
          "label": "Paste",
          "disabled": 1
        }
      ]
    },
    "body": "<UIButton onclick={event=>{const el=event.currentTarget;const rect=el.getBoundingClientRect();el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:rect.left,clientY:rect.bottom}))}}>Open context menu</UIButton>",
    "extra": "onPick={id=>picked=id}"
  },
  {
    "group": "Actions",
    "name": "Icon",
    "props": {
      "name": 1,
      "appearance": 0,
      "label": "Search",
      "size": 48,
      "rotate": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UIKbd",
    "props": {
      "keys": "Ctrl+K"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIWindow",
    "props": {
      "title": "Expedition",
      "subtitle": "Party journal",
      "flags": 4,
      "motion": 0
    },
    "body": "<p style=\"padding:1rem\">Three companions are ready.</p>{#snippet footer()}<UIButton onclick={()=>open=false}>Continue</UIButton>{/snippet}",
    "extra": "onDismiss={()=>open=false}"
  },
  {
    "group": "Windows",
    "name": "UIWindowHeader",
    "props": {
      "fitTabs": false
    },
    "body": "<h2>Expedition</h2>",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIWindowFooter",
    "props": {},
    "body": "<UIButton>Continue</UIButton>",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIWindowContent",
    "props": {},
    "body": "Three companions are ready.",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIWindowAction",
    "props": {
      "name": 2,
      "label": "Close",
      "disabled": false
    },
    "body": "",
    "extra": "onclick={() => alert(\"Close\")}"
  },
  {
    "group": "Windows",
    "name": "UIVeil",
    "props": {
      "flags": 1,
      "blur": 1,
      "label": "Backdrop"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIPanel",
    "props": {
      "title": "Expedition"
    },
    "body": "Travel notes",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIPanelSection",
    "props": {},
    "body": "Travel notes",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIInput",
    "props": {
      "value": "Rowan",
      "label": "Name",
      "placeholder": "Name",
      "kind": 0,
      "density": 0,
      "flags": 0
    },
    "body": "",
    "extra": "bind:value={props.value}"
  },
  {
    "group": "Inputs",
    "name": "UITextarea",
    "props": {
      "value": "Follow the river",
      "placeholder": "Notes"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UINumber",
    "props": {
      "value": 4,
      "min": 0,
      "max": 12,
      "step": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UISlider",
    "props": {
      "label": "Volume",
      "value": 64,
      "min": 0,
      "max": 100,
      "step": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIDropdown",
    "props": {
      "label": "Season",
      "value": "spring",
      "options": [
        {
          "label": "Spring",
          "value": "spring"
        },
        {
          "label": "Summer",
          "value": "summer"
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UICheck",
    "props": {
      "label": "Remember me",
      "checked": 0,
      "disabled": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIToggle",
    "props": {
      "label": "Ambient sound",
      "checked": 1,
      "disabled": 0,
      "density": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIField",
    "props": {
      "label": "Name",
      "hint": "Character name",
      "layout": 0
    },
    "body": "{#snippet children({id,describedBy})}<UIInput {id} {describedBy} />{/snippet}",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIFieldGroup",
    "props": {
      "label": "Party",
      "uniform": 0
    },
    "body": "<UICheck label=\"Leader\"/><UICheck label=\"Guide\"/>",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UISwatch",
    "props": {
      "label": "Amethyst",
      "tint": "#783fdd",
      "armed": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UISwatchGrid",
    "props": {
      "label": "Color"
    },
    "body": "<UISwatch label=\"Amethyst\" tint=\"#783fdd\"/><UISwatch label=\"Gold\" tint=\"#ffbb44\"/>",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIRadialInput",
    "props": {
      "label": "Weather",
      "axes": [
        {
          "id": "Rain",
          "label": "Rain",
          "min": 0,
          "max": 100,
          "step": 1,
          "unit": "%",
          "icon": -1
        },
        {
          "id": "Wind",
          "label": "Wind",
          "min": 0,
          "max": 100,
          "step": 1,
          "unit": "%",
          "icon": -1
        },
        {
          "id": "Fog",
          "label": "Fog",
          "min": 0,
          "max": 100,
          "step": 1,
          "unit": "%",
          "icon": -1
        }
      ],
      "series": [
        {
          "id": "base",
          "label": "Weather",
          "values": {
            "Rain": 72,
            "Wind": 44,
            "Fog": 20
          },
          "tone": 0
        }
      ],
      "readOnly": true
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIMeter",
    "props": {
      "label": "Progress",
      "value": 65,
      "max": 100,
      "segments": 10,
      "motion": 3,
      "motionMs": 350,
      "tone": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIProgressRing",
    "props": {
      "value": 7,
      "max": 10,
      "size": 88,
      "tone": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIBadge",
    "props": {
      "tone": 0,
      "density": 0,
      "ornament": 0,
      "cut": 0,
      "round": 0,
      "motion": 0,
      "obscured": 0,
      "rarity": 0,
      "flashKey": 0
    },
    "body": "Legendary",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UILockBadge",
    "props": {},
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIStatusBar",
    "props": {
      "label": "Party"
    },
    "body": "Online",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIStat",
    "props": {
      "label": "Distance",
      "value": "14 mi"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIReadout",
    "props": {
      "label": "Speed",
      "value": "30 ft"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIToast",
    "props": {
      "title": "Journal",
      "message": "Changes saved",
      "managed": true
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UINotice",
    "props": {
      "text": "Changes saved",
      "tone": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIContentLoading",
    "props": {
      "label": "Loading"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIStateMark",
    "props": {
      "state": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UINewMark",
    "props": {
      "label": "New",
      "flags": 3
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIBudgetMeter",
    "props": {
      "label": "Capacity",
      "used": 4,
      "limit": 8,
      "valueLabel": "4/8"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UILevelBanner",
    "props": {
      "title": "Level 3"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIHeading",
    "props": {
      "level": 2,
      "rank": 1
    },
    "body": "Field notes",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UILabel",
    "props": {},
    "body": "Destination",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIList",
    "props": {
      "label": "Routes",
      "semantic": false
    },
    "body": "<UIListRow title=\"Northern road\"/><UIListRow title=\"River path\"/>",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIListRow",
    "props": {
      "title": "Northern road",
      "meta": "14 miles",
      "armed": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIAccordion",
    "props": {},
    "body": "<UIDisclosure label=\"Travel\">Follow the river</UIDisclosure><UIDisclosure label=\"Rest\">Camp by the oak</UIDisclosure>",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIDisclosure",
    "props": {
      "label": "Travel",
      "open": 0
    },
    "body": "Follow the river",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIPresence",
    "props": {
      "open": true,
      "prepared": false
    },
    "body": "Field notes",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIVisualRoot",
    "props": {
      "kind": 1,
      "flags": 0
    },
    "body": "Content layer",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UINineSlice",
    "props": {
      "source": "url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cmVjdCB4PSIxNiIgeT0iMS41IiB3aWR0aD0iMTYiIGhlaWdodD0iMSIgZmlsbD0iIzZmNjc4NCIgZmlsbC1vcGFjaXR5PSIuNDIiLz48cmVjdCB4PSIxNiIgeT0iNDUuNSIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEiIGZpbGw9IiM2ZjY3ODQiIGZpbGwtb3BhY2l0eT0iLjQyIi8+PHJlY3QgeD0iMS41IiB5PSIxNiIgd2lkdGg9IjEiIGhlaWdodD0iMTYiIGZpbGw9IiM2ZjY3ODQiIGZpbGwtb3BhY2l0eT0iLjQyIi8+PHJlY3QgeD0iNDUuNSIgeT0iMTYiIHdpZHRoPSIxIiBoZWlnaHQ9IjE2IiBmaWxsPSIjNmY2Nzg0IiBmaWxsLW9wYWNpdHk9Ii40MiIvPjxnPjxwYXRoIGQ9Ik0xLjUgMTVWMS41SDE1IiBmaWxsPSJub25lIiBzdHJva2U9IiNiNmIxYzYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIvPjxjaXJjbGUgY3g9IjYiIGN5PSI2IiByPSIxLjUiIGZpbGw9IiNlNmUyZjAiLz48Y2lyY2xlIGN4PSI2IiBjeT0iNiIgcj0iLjYiIGZpbGw9IiMyYTI1NDAiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDggMCkgc2NhbGUoLTEgMSkiPjxwYXRoIGQ9Ik0xLjUgMTVWMS41SDE1IiBmaWxsPSJub25lIiBzdHJva2U9IiNiNmIxYzYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIvPjxjaXJjbGUgY3g9IjYiIGN5PSI2IiByPSIxLjUiIGZpbGw9IiNlNmUyZjAiLz48Y2lyY2xlIGN4PSI2IiBjeT0iNiIgcj0iLjYiIGZpbGw9IiMyYTI1NDAiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCA0OCkgc2NhbGUoMSAtMSkiPjxwYXRoIGQ9Ik0xLjUgMTVWMS41SDE1IiBmaWxsPSJub25lIiBzdHJva2U9IiNiNmIxYzYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIvPjxjaXJjbGUgY3g9IjYiIGN5PSI2IiByPSIxLjUiIGZpbGw9IiNlNmUyZjAiLz48Y2lyY2xlIGN4PSI2IiBjeT0iNiIgcj0iLjYiIGZpbGw9IiMyYTI1NDAiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDggNDgpIHNjYWxlKC0xIC0xKSI+PHBhdGggZD0iTTEuNSAxNVYxLjVIMTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2I2YjFjNiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIi8+PGNpcmNsZSBjeD0iNiIgY3k9IjYiIHI9IjEuNSIgZmlsbD0iI2U2ZTJmMCIvPjxjaXJjbGUgY3g9IjYiIGN5PSI2IiByPSIuNiIgZmlsbD0iIzJhMjU0MCIvPjwvZz48L3N2Zz4K)",
      "slice": 16,
      "width": "2em"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIToolbar",
    "props": {
      "label": "Tools",
      "vertical": 0
    },
    "body": "<UIButton>Save</UIButton><UIToolbarSeparator/><UIButton intent={1}>Cancel</UIButton>",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIToolbarGroup",
    "props": {
      "label": "Journal"
    },
    "body": "<UIButton>Read</UIButton><UIButton>Write</UIButton>",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIToolbarSeparator",
    "props": {},
    "body": "",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIMicroGroup",
    "props": {
      "label": "Settings"
    },
    "body": "<UIButton>Settings</UIButton>",
    "extra": ""
  },
  {
    "group": "Layout",
    "name": "UIPaletteBrowser",
    "props": {},
    "body": "{#snippet tools()}Tools{/snippet}{#snippet filters()}Filters{/snippet}{#snippet children()}Items{/snippet}",
    "extra": ""
  },
  {
    "group": "Navigation",
    "name": "UIBreadcrumb",
    "props": {
      "items": [
        {
          "label": "Library",
          "href": "#UIBreadcrumb"
        },
        {
          "label": "Journal",
          "href": "#UIBreadcrumb"
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Navigation",
    "name": "UITree",
    "props": {
      "nodes": [
        {
          "label": "Journal",
          "id": "root",
          "children": [
            {
              "label": "Day one",
              "id": "day",
              "children": []
            }
          ]
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Navigation",
    "name": "UIPagination",
    "props": {
      "page": 2,
      "pages": 8
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Navigation",
    "name": "UICarousel",
    "props": {},
    "body": "<UIButton>North</UIButton><UIButton>South</UIButton>",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardName",
    "props": {
      "name": "Moonlit crossing",
      "horizontal": true,
      "masked": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardBanner",
    "props": {
      "text": "Arcane",
      "border": "border-amber-500",
      "ink": "text-amber-300",
      "masked": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardDesc",
    "props": {
      "text": "A silver path reaches the far bank."
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardIcon",
    "props": {
      "name": "flame",
      "size": 42,
      "label": "Fire"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardPalette",
    "props": {
      "label": "Moonlit crossing",
      "armed": 1,
      "tint": "#6847a3"
    },
    "body": "",
    "extra": "onPick={() => alert(\"Picked\")}"
  },
  {
    "group": "Cards",
    "name": "ORCardWorldNameplate",
    "props": {
      "title": "Riverlands",
      "description": "A silver path"
    },
    "body": "{#snippet actions()}<UIButton>Visit</UIButton>{/snippet}",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardArtFrame",
    "props": {
      "variant": "small"
    },
    "body": "{#snippet artwork()}<img alt=\"ORC\" src=\"./orc.png\" />{/snippet}{#snippet children()}<ORCardName name=\"Riverlands\"/>{/snippet}",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardPaperSurface",
    "props": {
      "height": 60
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "CardTypeIcon",
    "props": {"name":"Swords","size":48},
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UIQuickMenuCards",
    "props": {
      "label": "Journal",
      "cards": [
        {
          "id": "north",
          "label": "North"
        }
      ]
    },
    "body": "{#snippet face(card)}{card.label}{/snippet}",
    "extra": "onpick={(id)=>alert(id)}"
  },
  {
    "group": "Cards",
    "name": "UISlotCard",
    "props": {
      "label": "Open",
      "selected": false
    },
    "body": "Expedition",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UISlot",
    "props": {
      "label": "Slot",
      "filled": 1
    },
    "body": "1",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UITile",
    "props": {
      "label": "Camp",
      "variant": 0,
      "armed": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UITileGrid",
    "props": {
      "label": "Travel",
      "variant": 0
    },
    "body": "<UITile label=\"Camp\"/><UITile label=\"Town\"/>",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UITileGroup",
    "props": {
      "title": "Travel"
    },
    "body": "<UITile label=\"Camp\"/>",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UIDeckRow",
    "props": {
      "name": "Trail",
      "kind": "Route"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UITalentNameplate",
    "props": {
      "label": "Scout",
      "tier": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UITalentBubble",
    "props": {
      "variant": 0,
      "tier": 1,
      "shape": 0,
      "state": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UIRequirementChain",
    "props": {
      "label": "Path",
      "requirements": [
        {
          "id": "one",
          "label": "Scout",
          "state": 1,
          "depth": 0,
          "stateLabel": "Held"
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UISecret",
    "props": {
      "script": 0,
      "text": "Hidden passage",
      "revealed": 0,
      "seed": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UIQuickMenu",
    "props": {
      "id": "orc-general-quick-menu",
      "label": "General menu",
      "closeLabel": "Close",
      "open": true,
      "title": "OpenRollClient",
      "width": "100%",
      "height": "100%",
      "outside": 1
    },
    "body": "<ui-nav-group><UIList semantic><li class=\"quick-menu-collection\"><UIListItem label=\"My characters\" onClick={()=>props.title=\"My characters\"}>{#snippet icon()}<Icon name={3} label=\"My characters\" />{/snippet}</UIListItem></li><li class=\"quick-menu-collection\"><UIListItem label=\"My campaigns\" onClick={()=>props.title=\"My campaigns\"}>{#snippet icon()}<Icon name={153} label=\"My campaigns\" />{/snippet}</UIListItem></li><li class=\"quick-menu-collection\"><UIListItem label=\"My scenarios\" onClick={()=>props.title=\"My scenarios\"}>{#snippet icon()}<Icon name={75} label=\"My scenarios\" />{/snippet}</UIListItem></li></UIList></ui-nav-group>",
    "extra": "onDismiss={()=>props.open=false}"
  },
  {
    "group": "Windows",
    "name": "UIItemShelf",
    "props": {
      "id": "shelf",
      "title": "Library",
      "open": true
    },
    "body": "<UIButton>Journal</UIButton>",
    "extra": "onDismiss={()=>props.open=false}"
  },
  {
    "group": "Inputs",
    "name": "UIStepper",
    "props": {
      "value": 4,
      "min": 0,
      "max": 10,
      "label": "Count"
    },
    "body": "",
    "extra": "bind:value={props.value}"
  },
  {
    "group": "Layout",
    "name": "UIListItem",
    "props": {
      "label": "Journal",
      "selected": false,
      "disabled": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Windows",
    "name": "UITabButton",
    "props": {
      "tab": {
        "id": 1,
        "label": "Overview",
        "href": "",
        "flags": 0,
        "icon": 1,
        "iconAppearance": 1
      },
      "selected": 1
    },
    "body": "",
    "extra": "onSelect={(id)=>props.selected=id}"
  },
  {
    "group": "Windows",
    "name": "UIItemTabButton",
    "props": {
      "tab": {
        "id": 1,
        "label": "Overview",
        "href": "",
        "flags": 0,
        "icon": 1,
        "iconAppearance": 1
      },
      "selected": 1
    },
    "body": "",
    "extra": "onSelect={(id)=>props.selected=id}"
  },
  {
    "group": "Cards",
    "name": "ORCardFooter",
    "props": {
      "artists": "OpenRollClient",
      "paper": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "UIDeckTile",
    "props": {
      "name": "Athletics",
      "kind": "Skill",
      "selected": 0,
      "state": 2,
      "stateLabel": "Available",
      "cost": "Cost 1",
      "reason": "Needs Fighter level 3",
      "isNew": 0,
      "newLabel": "New",
      "canAdd": 1,
      "addLabel": "Add to deck"
    },
    "body": "",
    "extra": "onSelect={()=>{props.selected=1;picked='Selected '+props.name}} onSecondary={()=>picked='Inspect '+props.name} onAdd={()=>{props.canAdd=0;props.state=0;props.stateLabel='Held';picked='Added '+props.name}}"
  },
  {
    "group": "Actions",
    "name": "UIIconHolder",
    "props": {
      "name": 1,
      "iconAppearance": 0,
      "holder": 1,
      "variant": 0,
      "size": 64,
      "label": "Search"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Indicators",
    "name": "UIChip",
    "props": {
      "label": "Forest",
      "tone": 1
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Actions",
    "name": "UIMicroSubmenu",
    "props": {
      "id": "menu",
      "title": "Journal",
      "triggerIcon": 1,
      "triggerAppearance": 1,
      "optionAppearance": 1,
      "options": [
        {
          "id": "search",
          "icon": 1,
          "label": "Search",
          "shortcut": "Ctrl+K"
        },
        {
          "id": "map",
          "icon": 75,
          "label": "Map",
          "lockedHint": "Requires a map"
        },
        {
          "id": "book",
          "icon": 121,
          "label": "Notes"
        }
      ],
      "open": false,
      "clickOnly": true,
      "vertical": false
    },
    "body": "",
    "extra": "onopen={()=>props.open=true} onclose={()=>props.open=false} onselect={id=>{picked=id;props.current=id;props.open=false}}"
  },
  {
    "group": "Media",
    "name": "MediaBackground",
    "props": {
      "eager": false,
      "image": {
        "url": "https://static.openrollclient.com/creatures/ghoul/portrait.png"
      },
      "alt": "OpenRollClient",
      "obscured": false
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Media",
    "name": "BlurUpImage",
    "props": {
      "class": "h-full w-full",
      "src": "https://static.openrollclient.com/creatures/ghoul/portrait.png",
      "alt": "OpenRollClient",
      "obscured": false,
      "thumb": "https://static.openrollclient.com/creatures/ghoul/portrait-thumb.png"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Inputs",
    "name": "UIDial",
    "props": {
      "label": "Volume",
      "icon": 1,
      "value": 44,
      "max": 100
    },
    "body": "",
    "extra": "onchange={v=>props.value=v}"
  },
  {
    "group": "Inputs",
    "name": "UIPolarInput",
    "props": {
      "label": "Sun",
      "markers": [
        {
          "azimuth": 60,
          "elevation": 30,
          "color": "#ffd287",
          "intensity": 1
        }
      ],
      "selected": 0
    },
    "body": "",
    "extra": "onselect={i=>props.selected=i} onposition={(i,azimuth,elevation)=>Object.assign(props.markers[i],{azimuth,elevation})}"
  },
  {
    "group": "Inputs",
    "name": "UITintWheel",
    "props": {
      "label": "Tint",
      "point": {
        "hue": 0.3,
        "strength": 0.6,
        "color": "#61e235"
      }
    },
    "body": "",
    "extra": "onchange={(hue,strength)=>props.point={hue,strength,color:\"hsl(\"+hue*360+\" \"+strength*100+\"% 50%)\"}}"
  },
  {
    "group": "Inputs",
    "name": "UIColorRail",
    "props": {
      "label": "Warmth",
      "startLabel": "Cool",
      "endLabel": "Warm",
      "spectrum": "linear-gradient(to right,#546eec,#ffd287)",
      "points": [
        {
          "label": "Tint",
          "color": "#ffd287",
          "icon": 1,
          "value": 0.75
        }
      ],
      "selected": 0
    },
    "body": "",
    "extra": "onselect={i=>props.selected=i} onchange={(i,v)=>props.points[i].value=v}"
  },
  {
    "group": "Navigation",
    "name": "UIBranchTree",
    "props": {
      "label": "Paths",
      "words": {
        "held": "Held",
        "granted": "Granted",
        "available": "Available",
        "locked": "Locked",
        "fresh": "New",
        "zoomIn": "Zoom in",
        "zoomOut": "Zoom out",
        "zoomFit": "Fit"
      },
      "nodes": [
        {
          "slug": "scout",
          "parents": [],
          "label": "Scout",
          "icon": 27,
          "state": 0,
          "badge": "1",
          "badgeTone": -1,
          "lockLabel": "",
          "dialog": {
            "id": "",
            "flags": 0
          },
          "group": "Skills",
          "isNew": 0
        },
        {
          "slug": "trail",
          "parents": [
            "scout"
          ],
          "label": "Trailcraft",
          "icon": 75,
          "state": 2,
          "badge": "",
          "badgeTone": -1,
          "lockLabel": "",
          "dialog": {
            "id": "",
            "flags": 0
          },
          "group": "Skills",
          "isNew": 1
        },
        {
          "slug": "ambush",
          "parents": [
            "trail"
          ],
          "label": "Ambush",
          "icon": 44,
          "state": 3,
          "badge": "",
          "badgeTone": -1,
          "lockLabel": "Needs Trailcraft",
          "dialog": {
            "id": "",
            "flags": 0
          },
          "group": "Skills",
          "isNew": 0
        },
        {
          "slug": "lore",
          "parents": [],
          "label": "Lore",
          "icon": 121,
          "state": 1,
          "badge": "",
          "badgeTone": -1,
          "lockLabel": "",
          "dialog": {
            "id": "",
            "flags": 0
          },
          "group": "Skills",
          "isNew": 0
        }
      ],
      "selected": "scout",
      "viewportGestures": true,
      "tint": 1
    },
    "body": "{#snippet hub()}Origins{/snippet}",
    "extra": "onSelect={slug=>props.selected=slug}"
  },
  {
    "group": "Navigation",
    "name": "UITreeNode",
    "props": {
      "node": {
        "slug": "scout",
        "parents": [],
        "label": "Scout",
        "icon": 1,
        "state": 2,
        "badge": "1",
        "badgeTone": -1,
        "lockLabel": "",
        "dialog": {
          "id": "",
          "flags": 0
        },
        "group": "Skills",
        "isNew": 0
      },
      "place": {
        "x": 50,
        "y": 50,
        "slug": "scout",
        "depth": 1,
        "branch": 0,
        "angle": 0,
        "side": 0
      },
      "selected": 0,
      "branchTone": 0,
      "words": {
        "held": "Held",
        "granted": "Granted",
        "available": "Available",
        "locked": "Locked",
        "fresh": "New",
        "zoomIn": "Zoom in",
        "zoomOut": "Zoom out",
        "zoomFit": "Fit"
      }
    },
    "body": "",
    "extra": "onPick={()=>props.selected=1-props.selected}"
  },
  {
    "group": "Media",
    "name": "Logo",
    "props": {
      "size": 80,
      "source": "https://static.openrollclient.com/logonat.webp"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Cards",
    "name": "ORCardBrand",
    "props": {
      "path": "",
      "source": "https://static.openrollclient.com/logonat.png"
    },
    "body": "",
    "extra": ""
  },
  {
    "name": "ORCard",
    "group": "Cards",
    "body": "",
    "extra": "{entity} variant={props.variant}",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardSmall",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={entity.kind} large={props.large}",
    "props": {
      "large": false,
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    },
    "width": 210
  },
  {
    "name": "ORCardHorizontal",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={entity.kind} compact={props.compact}",
    "props": {
      "compact": false,
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    },
    "width": 420
  },
  {
    "name": "ORCardTooltip",
    "width": 480,
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={entity.kind}",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    }
  },
  {
    "name": "ORCardContained",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={entity.kind}",
    "props": {
      "name": "Ember",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false
    },
    "card": {
      "kind": "scenario",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ]
    }
  },
  {
    "name": "ORCardGlossary",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "entries": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        },
        {
          "term": "Recovery",
          "value": "2d6",
          "meaning": "Roll twice and add the results",
          "icon": 1,
          "dice": [6,6],
          "flags": 0
        }
      ]
    }
  },
  {
    "name": "ORCardCorner",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "corner": {
        "bg": "from-red-500 to-red-900",
        "clip": "",
        "icon": "",
        "text": "2",
        "masked": false
      },
      "class": "h-[2.6em] w-[2.4em] shrink-0 shadow-md"
    }
  },
  {
    "name": "ORCardThumb",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "kind": "item",
      "horizontal": false
    },
    "width": 240
  },
  {
    "name": "ORCardFeel",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view}",
    "props": {
      "name": "Ember",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false
    },
    "card": {
      "kind": "feel",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardCreature",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} variant={props.variant}",
    "props": {
      "name": "Ghoul",
      "description": "A restless hunger drives it through the night.",
      "flavor": "It hunts by scent in the dark.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/creatures/ghoul/portrait.png"
    },
    "card": {
      "kind": "creature",
      "creature": ghoul,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardCreaturePaper",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view}",
    "props": {
      "name": "Ghoul",
      "description": "A restless hunger drives it through the night.",
      "flavor": "It hunts by scent in the dark.",
      "masked": false,
      "art": "https://static.openrollclient.com/creatures/ghoul/portrait.png"
    },
    "card": {
      "kind": "creature",
      "creature": ghoul,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "name": "ORCardCreatureBadges",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "card": ghoul
    }
  },
  {
    "name": "ORCardAbility",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={0} variant={props.variant}",
    "props": {
      "name": "Wizard",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/classes/wizard/portrait.png"
    },
    "card": {
      "kind": "class",
      "hitDie": 8,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardAbilityPaper",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={0} variant=\"horizontal\"",
    "props": {
      "name": "Wizard",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/classes/wizard/portrait.png"
    },
    "card": {
      "kind": "class",
      "hitDie": 8,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "name": "ORCardClass",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view}",
    "props": {
      "name": "Wizard",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/classes/wizard/portrait.png"
    },
    "card": {
      "kind": "class",
      "hitDie": 8,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardObject",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} kind={entity.kind} variant={props.variant}",
    "props": {
      "name": "Fireball",
      "description": "A bright streak blossoms into flame.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/spells/fireball/portrait.png"
    },
    "card": {
      "kind": "spell",
      "damage": [
        "2d6"
      ],
      "facts": {
        "notation": [
          {
            "text": "8d6",
            "sides": 0
          }
        ],
        "defense": "",
        "school": {
          "key": "evocation",
          "label": "Evocation"
        },
        "rarity": null,
        "effects": [],
        "equipment": null,
        "shape": null,
        "range": "150 ft",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 230
  },
  {
    "name": "ORCardSpell",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} variant={props.variant}",
    "props": {
      "name": "Fireball",
      "description": "A bright streak blossoms into flame.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/spells/fireball/portrait.png"
    },
    "card": {
      "kind": "spell",
      "damage": [
        "2d6"
      ],
      "facts": {
        "notation": [
          {
            "text": "8d6",
            "sides": 0
          }
        ],
        "defense": "",
        "school": {
          "key": "evocation",
          "label": "Evocation"
        },
        "rarity": null,
        "effects": [],
        "equipment": null,
        "shape": null,
        "range": "150 ft",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardItem",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} variant={props.variant}",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 230
  },
  {
    "name": "ORCardNotation",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "parts": [
        {
          "text": "2",
          "sides": 6
        }
      ]
    }
  },
  {
    "name": "ORCardIllustration",
    "group": "Cards",
    "body": "",
    "extra": "view={entity.view} kind={entity.kind} variant={props.variant}",
    "props": {
      "variant": "card",
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardTrait",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} domain={props.domain}",
    "props": {
      "domain": "trait",
      "prestige": false,
      "requirements": false,
      "name": "Ember",
      "description": "A light in the dark.",
      "flavor": "From the old watchtower.",
      "masked": false
    },
    "card": {
      "kind": "trait",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "name": "ORCardSpellDamage",
    "group": "Cards",
    "body": "",
    "extra": "{entity} view={entity.view} rangeLabel=\"30 ft\"",
    "props": {
      "name": "Fireball",
      "description": "A bright streak blossoms into flame.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/spells/fireball/portrait.png"
    },
    "card": {
      "kind": "spell",
      "damage": [
        "2d6"
      ],
      "facts": {
        "notation": [
          {
            "text": "8d6",
            "sides": 0
          }
        ],
        "defense": "",
        "school": {
          "key": "evocation",
          "label": "Evocation"
        },
        "rarity": null,
        "effects": [],
        "equipment": null,
        "shape": null,
        "range": "150 ft",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "name": "ORCGlossaryTip",
    "group": "Cards",
    "body": "",
    "extra": "",
    "props": {
      "term": "Guard",
      "meaning": "Protection against a strike"
    }
  },
  {
    "group": "Composition",
    "name": "UIInputButton",
    "props": {
      "device": 4,
      "input": "enter",
      "label": "Confirm",
      "iconFlags": 3,
      "size": 48,
      "disabled": false
    },
    "body": "",
    "extra": "",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UIInputIcon",
    "props": {
      "device": 4,
      "input": "enter",
      "label": "Confirm",
      "flags": 3,
      "size": 48
    },
    "body": "",
    "extra": "",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UICardActions",
    "props": {
      "actions": [
        {
          "id": "inspect",
          "label": "Inspect",
          "icon": {
            "name": 25
          },
          "showLabel": true
        },
        {
          "id": "pin",
          "label": "Pin",
          "icon": {
            "name": 21
          },
          "showLabel": true,
          "pressed": true
        },
        {
          "id": "move",
          "label": "Move",
          "icon": {
            "name": 55
          },
          "showLabel": true,
          "disabled": true,
          "tooltip": {
            "text": "Requires edit access"
          }
        }
      ],
      "label": "Actions",
      "appearance": 0,
      "shape": 0
    },
    "body": "",
    "extra": "onaction={id=>picked=props.actions.find(action=>action.id===id)?.label??id}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UICardActionPopover",
    "props": {
      "actions": [
        {
          "id": "inspect",
          "label": "Inspect",
          "icon": {
            "name": 25
          },
          "showLabel": true
        },
        {
          "id": "pin",
          "label": "Pin",
          "icon": {
            "name": 21
          },
          "showLabel": true,
          "pressed": true
        },
        {
          "id": "move",
          "label": "Move",
          "icon": {
            "name": 55
          },
          "showLabel": true,
          "disabled": true,
          "tooltip": {
            "text": "Requires edit access"
          }
        }
      ],
      "label": "Actions",
      "id": "journal",
      "cancel": "Cancel"
    },
    "body": "",
    "extra": "onaction={id=>picked=props.actions.find(action=>action.id===id)?.label??id}",
    "before": "<button type=\"button\" style:anchor-name={\"--card-actions-\"+props.id} popovertarget={props.id}>{props.label}</button>"
  },
  {
    "group": "Composition",
    "name": "ORCardBlend",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "art": "https://static.openrollclient.com/items/longsword/portrait.png",
      "paperId": "l-02"
    },
    "body": "{#snippet card()}<ORCard {entity} flags={EOrcCardDisplayFlags.IllustrationOnly | EOrcCardDisplayFlags.NoHoverVfx} />{/snippet}<p>{props.flavor || props.description}</p>",
    "extra": "paper={BLEND_PAPERS.find(p => p.id === props.paperId)}",
    "before": "",
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    },
    "width": 260
  },
  {
    "group": "Composition",
    "name": "BackgroundSlideshow",
    "props": {
      "videos": scenes,
      "overlayOpacity": 0.5,
      "texture": "url("+stardust+")"
    },
    "body": "",
    "extra": "",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UITabGroup",
    "props": {
      "data": [
        {
          "id": 1,
          "label": "Overview",
          "href": "",
          "flags": 0
        },
        {
          "id": 2,
          "label": "Details",
          "href": "",
          "flags": 0
        },
        {
          "id": 3,
          "label": "Archive",
          "href": "",
          "flags": 1
        }
      ],
      "selected": 1,
      "transitionTabs": true
    },
    "body": "",
    "extra": "onSelect={id=>props.selected=id}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UITabWindow",
    "props": {
      "data": [
        {
          "id": 1,
          "label": "Overview",
          "href": "",
          "flags": 0
        },
        {
          "id": 2,
          "label": "Details",
          "href": "",
          "flags": 0
        }
      ],
      "selected": 1,
      "title": "Journal",
      "transitionTabs": true,
      "flags": 5,
      "strip": 0,
      "motion": 0
    },
    "body": "<UILabel>{props.selected===1?\"Overview\":\"Details\"}</UILabel>",
    "extra": "onSelect={id=>props.selected=id}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UIWindowTabHints",
    "props": {
      "enabled": true,
      "bindings": {
        "previous": {
          "keys": [
            "arrowleft"
          ],
          "button": -1
        },
        "next": {
          "keys": [
            "arrowright"
          ],
          "button": -1
        }
      },
      "secondary": false
    },
    "body": "<output aria-live=\"polite\"><UILabel>{tabs[tabIndex]}</UILabel></output>",
    "extra": "onstep={direction=>tabIndex=(tabIndex+direction+tabs.length)%tabs.length}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UIThemeSelect",
    "props": {
      "options": [
        {
          "label": "Crimson",
          "value": 1
        },
        {
          "label": "Lagoon",
          "value": 2
        }
      ],
      "theme": 1
    },
    "body": "",
    "extra": "onchange={value=>props.theme=value}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UIPresetPicker",
    "props": {
      "choices": [
        {
          "id": "1",
          "label": "Overview",
          "source": 0,
          "description": "Journal"
        },
        {
          "id": "2",
          "label": "Details",
          "source": 1,
          "description": "Journal"
        }
      ],
      "words": {
        "filters": "Filter",
        "all": "All",
        "favorites": "Favorites",
        "custom": "Custom",
        "search": "Search",
        "empty": "No matches",
        "current": "Current"
      },
      "favorites": [
        "1"
      ],
      "selected": "1"
    },
    "body": "",
    "extra": "onpick={id=>props.selected=id}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UIHolder",
    "props": {
      "id": "tools",
      "locked": 1,
      "moveLabel": "Move tools",
      "view": {
        "dock": 0,
        "collapsed": 0
      }
    },
    "body": "<UILabel>Tools</UILabel>",
    "extra": "",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "UICardTalentTree",
    "props": {
      "branches": [
        {
          "id": "hunt",
          "label": "Hunt",
          "icon": 27
        },
        {
          "id": "strike",
          "label": "Strike",
          "icon": 44
        },
        {
          "id": "lore",
          "label": "Lore",
          "icon": 121
        },
        {
          "id": "magic",
          "label": "Magic",
          "icon": 48
        }
      ],
      "label": "Paths",
      "selected": "hunt"
    },
    "body": "{#snippet card()}<ORCardArtFrame variant=\"small\">{#snippet artwork()}<MediaBackground image={{url:\"https://static.openrollclient.com/creatures/ghoul/portrait.png\"}} alt=\"Ghoul\" kind={1} eager />{/snippet}{#snippet children()}<ORCardName name=\"Ghoul\" class=\"absolute bottom-0 left-0\" />{/snippet}</ORCardArtFrame>{/snippet}{#snippet controls()}<UILabel>Talents</UILabel>{/snippet}{#snippet footer()}<output aria-live=\"polite\">{props.branches.find(branch=>branch.id===props.selected)?.label}</output>{/snippet}",
    "extra": "bind:selected={props.selected}",
    "before": ""
  },
  {
    "group": "Composition",
    "name": "PublicCreatureEntryCard",
    "props": {
      "name": "Ghoul",
      "description": "A restless hunger drives it through the night.",
      "masked": false,
      "variant": "large",
      "art": "https://static.openrollclient.com/creatures/ghoul/portrait.png",
      "flavor": "It hunts by scent in the dark."
    },
    "body": "",
    "extra": "profile={entity} variant={props.variant}",
    "before": "",
    "card": {
      "kind": "creature",
      "creature": ghoul,
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "group": "Composition",
    "name": "PublicEntryCard",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "masked": false,
      "variant": "large",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "body": "",
    "extra": "profile={entity} variant={props.variant}",
    "before": "",
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    }
  },
  {
    "group": "Composition",
    "name": "EntryORCard",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "masked": false,
      "variant": "large",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "body": "",
    "extra": "{entity} variant={props.variant}",
    "before": "",
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    }
  },
  {
    "group": "Composition",
    "name": "UICardHandSlideshow",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "masked": false,
      "variant": "large",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "body": "",
    "extra": "items={[{id:\"one\",label:props.name,entity},{id:\"two\",label:\"Second\",entity:{...entity,view:{...entity.view,name:\"Second\"}}}]} variant={props.variant}",
    "before": "",
    "card": {
      "kind": "item",
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      },
      "glossary": [
        {
          "term": "Guard",
          "value": "12",
          "meaning": "Protection against a strike",
          "icon": 1,
          "dice": [],
          "flags": 0
        }
      ],
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      }
    }
  },
  {
    "name": "UIItem",
    "group": "Selection",
    "props": {
      "data": "Scout",
      "disabled": false,
      "selected": false
    },
    "extra": "onSelect={()=>props.selected=!props.selected}",
    "body": "{props.data}"
  },
  {
    "name": "UIItemGroup",
    "group": "Selection",
    "props": {
      "mode": 0,
      "value": 1,
      "orientation": 0,
      "variant": 0
    },
    "extra": "bind:value={props.value}",
    "body": "<UIItem data=\"a\" flag={1}>Scout</UIItem><UIItem data=\"b\" flag={2}>Guide</UIItem>"
  },
  {
    "group": "Composites",
    "name": "ORCComparisonTip",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "body": "{#snippet children({describedBy})}<UIButton {describedBy}>Inspect longsword</UIButton>{/snippet}",
    "extra": "{entity} against={defineCard({...entity,view:{...props,name:\"Dagger\",art:\"https://static.openrollclient.com/items/dagger/portrait.png\"}})}",
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "group": "Composites",
    "name": "ORCEntityTip",
    "props": {
      "name": "Longsword",
      "description": "A versatile blade with a straight, double-edged point.",
      "flavor": "From the old watchtower.",
      "masked": false,
      "variant": "card",
      "art": "https://static.openrollclient.com/items/longsword/portrait.png"
    },
    "body": "{#snippet children({describedBy})}<UIButton {describedBy}>Inspect longsword</UIButton>{/snippet}",
    "extra": "link=\"[[items/longsword|Longsword]]\" resolve={async () => entity}",
    "card": {
      "kind": "item",
      "facts": {
        "notation": [
          {
            "text": "1d8",
            "sides": 0
          }
        ],
        "defense": "",
        "school": null,
        "rarity": {
          "key": "common",
          "label": "Common"
        },
        "effects": [
          {
            "key": "slashing",
            "label": "Slashing"
          }
        ],
        "equipment": null,
        "shape": null,
        "range": "",
        "handling": [],
        "action": null,
        "category": "Weapon",
        "price": "15",
        "currency": "gp",
        "weight": "3",
        "weightUnit": "lb",
        "counter": null
      },
      "theme": {
        "corner": {
          "bg": "bg-amber-700",
          "clip": "",
          "icon": "",
          "text": "2",
          "masked": false
        },
        "outline": {
          "border": "border-amber-500",
          "text": "text-amber-500"
        },
        "banner": {
          "text": "Scout",
          "masked": false
        },
        "chips": []
      }
    }
  },
  {
    "group": "Composites",
    "name": "ORCInventory",
    "props": {
      "rows": [
        {
          "key": "sword",
          "label": "Longsword",
          "quantity": 1,
          "disabledReason": ""
        },
        {
          "key": "dagger",
          "label": "Dagger",
          "quantity": 2,
          "disabledReason": "Equipped"
        }
      ],
      "density": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCLootReveal",
    "props": {
      "rows": [
        {
          "key": "sword",
          "label": "Longsword",
          "quantity": 1,
          "disabledReason": ""
        },
        {
          "key": "dagger",
          "label": "Dagger",
          "quantity": 2,
          "disabledReason": "Equipped"
        }
      ],
      "open": 1
    },
    "body": "",
    "extra": "bind:open={props.open}"
  },
  {
    "group": "Composites",
    "name": "ORCLog",
    "props": {
      "rows": [
        {
          "key": "1",
          "kind": 0,
          "text": "A door opens",
          "at": 3600000
        },
        {
          "key": "2",
          "kind": 1,
          "text": "Roll for initiative",
          "at": 3610000
        }
      ],
      "maxHeight": "16rem"
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCMinimap",
    "props": {
      "radius": 10,
      "size": 180,
      "rows": [
        {
          "key": "a",
          "kind": 1,
          "x": 3,
          "z": 2
        },
        {
          "key": "b",
          "kind": 2,
          "x": -3,
          "z": 5
        },
        {
          "key": "c",
          "kind": 0,
          "x": 1,
          "z": -4
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCPortrait",
    "props": {
      "image": {
        "url": "https://static.openrollclient.com/classes/wizard/portrait-thumb.png"
      },
      "alt": "Wizard",
      "down": 0
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCRarityFrame",
    "props": {
      "rarity": 4096
    },
    "body": "<UIChip>Moonstone</UIChip>",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCResourceCounter",
    "props": {
      "rows": [
        {
          "key": "gold",
          "label": "Gold",
          "amount": 24,
          "tone": 0
        },
        {
          "key": "silver",
          "label": "Silver",
          "amount": 12,
          "tone": 1
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCRoster",
    "props": {
      "expanded": 1,
      "rows": [
        {
          "key": "a",
          "label": "Wizard",
          "sub": "Level 4",
          "selected": 1,
          "down": 0,
          "portrait": {
            "url": "https://static.openrollclient.com/classes/wizard/portrait-thumb.png"
          }
        },
        {
          "key": "b",
          "label": "Ghoul",
          "sub": "Enemy",
          "selected": 0,
          "down": 1,
          "portrait": {
            "url": "https://static.openrollclient.com/creatures/ghoul/portrait-thumb.png"
          }
        }
      ]
    },
    "body": "",
    "extra": "onPick={picked=>props.rows=props.rows.map(row=>({...row,selected:row.key===picked.key?1:0}))}"
  },
  {
    "group": "Composites",
    "name": "ORCStatusIcons",
    "props": {
      "rows": [
        {
          "key": "b",
          "label": "Blessed",
          "meaning": "A blessing protects you.",
          "tone": 1
        },
        {
          "key": "f",
          "label": "Frozen",
          "meaning": "Movement is restricted.",
          "tone": 2
        }
      ]
    },
    "body": "{#snippet icon(row)}\n  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus reveals the definition.) -->\n  <span role=\"img\" style=\"pointer-events:auto\" tabindex=\"0\" aria-label={row.label} aria-description={row.meaning}><Icon name={row.key==='b'?112:108} size={18} /></span>\n{/snippet}",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCTimer",
    "props": {
      "label": "Your turn"
    },
    "body": "",
    "extra": "deadline={Date.now()+30000}"
  },
  {
    "group": "Composites",
    "name": "ORCTurnOrder",
    "props": {
      "entries": [
        {
          "key": "1",
          "label": "Wizard",
          "current": 1
        },
        {
          "key": "2",
          "label": "Ghoul",
          "current": 0
        }
      ]
    },
    "body": "",
    "extra": ""
  },
  {
    "group": "Composites",
    "name": "ORCVitals",
    "props": {
      "hp": 13,
      "hpMax": 20,
      "resources": [
        {
          "resource": "mana",
          "label": "Mana",
          "value": 3,
          "maximum": 5,
          "suffix": ""
        }
      ]
    },
    "body": "",
    "extra": ""
  }
]

// A host supplies the resolved appearance. This example represents a main-hand weapon.
const longswordTheme={
  outline:{border:'border-amber-300/40',text:'text-amber-100'},
  corner:{bg:'from-red-400 to-red-800',clip:'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)',icon:'',text:'Weap',masked:false},
  banner:{text:'Main Hand',masked:false},
  chips:['Weapon','Main Hand','15g'].map(text=>({text,masked:false}))
}
for(const example of catalog){
  if(example.card?.kind==='item'&&example.props.name==='Longsword')example.card.theme=longswordTheme
}

export const outlines={
  class:{border:'border-amber-400/60',text:'text-amber-200'},
  race:{border:'border-emerald-400/60',text:'text-emerald-200'},
  background:{border:'border-sky-400/60',text:'text-sky-200'},
  trait:{border:'border-violet-400/60',text:'text-violet-200'}
}
export function presentation(item,props){
  if(item.name!=='ORCardTrait')return item.card
  return {...item.card,kind:props.domain,theme:{...item.card.theme,outline:outlines[props.domain]},
    prestige:props.prestige,requirements:props.requirements}
}
