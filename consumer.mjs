import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const dir = mkdtempSync(join(tmpdir(), "orc-svelte-"));
const name = process.argv[2] || "@openrollclient/ui@0.2.4";
const spec = name.endsWith(".tgz")
  ? "file:" + resolve(name).replaceAll("\\", "/")
  : "0.2.4";
const write = (file, data) => writeFileSync(join(dir, file), data);
write(
  "package.json",
  JSON.stringify({
    private: true,
    type: "module",
    dependencies: {
      "@openrollclient/ui": spec,
      svelte: "5.57.3",
      vite: "^7.3.8",
      "@sveltejs/vite-plugin-svelte": "^6.2.4",
    },
  }),
);
copyFileSync("gallery/vite.config.js", join(dir, "vite.config.js"));
write(
  "index.html",
  '<html data-theme="orc-dark"><div id="app"></div><script type="module" src="./main.js"></script>',
);
write(
  "main.js",
  "import {mount} from 'svelte';import App from './App.svelte';mount(App,{target:document.querySelector('#app')})",
);
write(
  "App.svelte",
  `<script>
import UIKbd from '@openrollclient/ui/UIKbd.svelte'
import UILabel from '@openrollclient/ui/UILabel.svelte'
import {configureOrcAssets} from '@openrollclient/ui/orc'
configureOrcAssets()
import {UIInputIcon,UIButton,EUiButtonFlags} from '@openrollclient/ui'
import '@openrollclient/ui/theme.css'
let calls=$state(0), submits=$state(0)
</script>
<UIInputIcon device={4} input="enter" label="Confirm" />
<UIKbd keys="Ctrl+K"/><UILabel>Controls</UILabel>
<form onsubmit={e=>{e.preventDefault();submits++}}>
<UIButton flags={EUiButtonFlags.Submit} onclick={()=>calls++}>Go</UIButton>
<UIButton flags={EUiButtonFlags.Submit} disabled focusableWhenDisabled describedBy="why" onclick={()=>calls++}>Locked</UIButton>
<UIButton flags={EUiButtonFlags.Submit} loading onclick={()=>calls++}>Busy</UIButton>
<span id="why">Unavailable</span><output>{calls}/{submits}</output></form>`,
);
execFileSync(
  process.execPath,
  [
    process.env.npm_execpath,
    "install",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
  ],
  { cwd: dir, stdio: "inherit" },
);
const { build, preview } = await import(
  pathToFileURL(join(dir, "node_modules/vite/dist/node/index.js"))
);
await build({ root: dir });
const server = await preview({ root: dir, preview: { host: "127.0.0.1" } });
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "chrome" } : {},
);
try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0]);
  const glyph=page.locator('ui-input-icon[data-ready="1"] ui-input-glyph')
  await glyph.waitFor()
  const mask=await glyph.evaluate(el=>getComputedStyle(el).maskImage)
  assert.match(mask,/input-masks\/keyboard-[a-f0-9]{16}\.png/)
  assert.ok(await glyph.evaluate(async el=>{
    const url=getComputedStyle(el).maskImage.slice(5,-2)
    const image=new Image()
    image.crossOrigin='anonymous'
    image.src=url
    await image.decode()
    return image.naturalWidth>0
  }))
  await page.locator("ui-label").waitFor();
  assert.equal(await page.locator("ui-label").textContent(), "Controls");
  assert.deepEqual(await page.locator("kbd").allTextContents(), ["Ctrl", "K"]);
  const locked = page
    .getByText("Locked", { exact: true })
    .locator("xpath=ancestor::button");
  await locked.focus();
  assert.equal(
    await locked.evaluate((b) => b === document.activeElement),
    true,
  );
  await locked.evaluate((b) => b.click());
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  assert.ok(await page.getByRole("button", { name: "Busy" }).isDisabled());
  assert.equal(await page.locator("output").innerText(), "0/0");
  await page.getByRole("button", { name: "Go" }).click();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  assert.equal(await page.locator("output").innerText(), "3/3");
  console.log("Clean consumer passed", spec);
} finally {
  await browser.close();
  await server.close();
}
