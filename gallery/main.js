import {configureOrcAssets} from '@openrollclient/ui/orc'
import '@openrollclient/ui/orc.css'
import '@openrollclient/ui/skins.css'
import '@openrollclient/ui/lab.css'
import './lab-utilities.css'
configureOrcAssets()
import metadata from '@openrollclient/ui/package.json'
document.documentElement.dataset.uiVersion = metadata.version
import { mount } from "svelte";
import Gallery from "./Gallery.svelte";
import "./gallery.css";
mount(Gallery, { target: document.querySelector("#app") });
import './labs/general-quick-menu.css'
