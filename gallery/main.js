import metadata from '@openrollclient/ui/package.json'
document.documentElement.dataset.uiVersion = metadata.version
import { mount } from "svelte";
import Gallery from "./Gallery.svelte";
import "./gallery.css";
mount(Gallery, { target: document.querySelector("#app") });
