import { preview } from "vite";
import { chromium } from "playwright";
import { compile } from "svelte/compiler";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { catalog } from "./catalog.js";
assert.deepEqual(
  catalog.map((c) => c.name).sort(),
  readdirSync("lib")
    .filter((f) => f.endsWith(".svelte"))
    .map((f) => f.slice(0, -7))
    .sort(),
);
const server = process.env.GALLERY_URL
  ? null
  : await preview({ preview: { host: "127.0.0.1" } });
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "chrome" } : {},
);
try {
  const p = await browser.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  p.setDefaultTimeout(4500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.GALLERY_URL || server.resolvedUrls.local[0]);
  const stage = p.locator(".stage");
  const pick = async (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  for (const c of catalog) {
    await pick(c.name);
    await p.locator("h1").getByText(c.name, { exact: true }).waitFor();
    assert.ok(await stage.locator("*").count(), c.name);
    const code = await p.locator("code").innerText();
    compile(code, { filename: "Usage.svelte" });
    assert.ok(code.includes("<" + c.name));
  }
  await pick("UIKbd");
  assert.deepEqual(await stage.locator("kbd").allTextContents(), ["Ctrl", "K"]);
  await pick("UIDialog");
  await stage.getByRole("button").click();
  await p.getByRole("dialog").waitFor();
  await p.keyboard.press("Escape");
  assert.equal(await p.getByRole("dialog").count(), 0);
  await pick("UIButton");
  await p.getByLabel("Skin").selectOption("paper");
  await p.getByLabel("Content", { exact: true }).fill("Example");
  await p.getByRole("button", { name: "Copy code" }).click();
  const code = await p.evaluate(() => navigator.clipboard.readText());
  assert.ok(code.includes("Example") && code.includes("paper"));
  await p.getByLabel("disabled", { exact: true }).check();
  assert.ok(await stage.getByRole("button").isDisabled());
  await p.getByRole("searchbox").fill("Kbd");
  assert.equal(await p.locator("nav button").count(), 1);
  await p.setViewportSize({ width: 360, height: 780 });
  await p.getByRole("searchbox").fill("");
  for (const c of catalog) {
    await pick(c.name);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      c.name,
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    catalog.length,
    "previews, compiled examples, mobile width, search, copy, skin, keyboard chord, disabled and dialog passed",
  );
} finally {
  await browser.close();
  await server?.close();
}
