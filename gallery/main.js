import '@openrollclient/ui/orc.css'
import '@openrollclient/ui/skins.css'
import '@openrollclient/ui/lab.css'
import './lab-utilities.css'
import metadata from '@openrollclient/ui/package.json'
document.documentElement.dataset.uiVersion = metadata.version
import { mount } from "svelte";
import Gallery from "./Gallery.svelte";
import "./gallery.css";
import './input-masks.js'
mount(Gallery, { target: document.querySelector("#app") });
import './labs/general-quick-menu.css'
