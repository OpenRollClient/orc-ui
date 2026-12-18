import assert from "node:assert/strict";
import { PNG } from "pngjs";

const WIDTHS = [360, 880];
const PALETTES = ["orc-dark", "crimson", "lagoon"];

const samePixels = (a, b) =>
  a.width === b.width && a.height === b.height && a.data.equals(b.data);

async function waitSettled(page) {
  await page.waitForFunction(
    () => {
      const icons = [...document.querySelectorAll("ui-icon[data-atlas]")];
      return icons.length > 0 && icons.every((icon) => icon.dataset.atlasReady === "1");
    },
    undefined,
    { timeout: 15000 },
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
}

async function stableScreenshot(page, key) {
  let previous;
  for (let attempt = 0; attempt < 6; attempt++) {
    const image = PNG.sync.read(await page.screenshot());
    if (previous && samePixels(previous, image)) return image;
    previous = image;
  }
  assert.fail(`Unstable screenshot for ${key}`);
}

export async function captureWheels(browser, url, css, count) {
  return captureCases(browser,url,css,count,'wheel',288,async page=>{
      const button = name => page.getByRole("button", { name, exact: true });
      assert.ok(await button("Move").isDisabled());
      assert.equal(await button("Pin").getAttribute("aria-pressed"), "true");
      await button("Inspect").press("Enter");
      assert.equal(await page.evaluate(() => window.lastCardAction), "inspect");
  });
}

export async function captureCases(browser,url,css,count,route,height,verify){
  const captured = new Map();

  for (let index = 0; index < count; index++) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error));

    try {
      await page.setViewportSize({ width: WIDTHS[0], height });
      await page.goto(`${url}?${route}=${index}`);
      await page.addStyleTag({ content: css });
      await page.mouse.move(1, 1);
      assert.equal(
        await page.locator("section[data-case]").count(),
        1,
        `Expected exactly one section[data-case] for ${route} ${index}`,
      );
      assert.ok(
        (await page.locator('section[data-case] :is(button, [role="button"])').count()) > 0,
        `Expected real buttons for ${route} ${index}`,
      );

      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height });
        for (const palette of PALETTES) {
          await page.evaluate((value) => {
            document.documentElement.dataset.uiPalette = value;
          }, palette);
          await waitSettled(page);
          const key = [width, palette, index].join();
          captured.set(key, await stableScreenshot(page, key));
        }
      }
      await verify(page,index);
    } finally {
      await page.close();
      assert.equal(
        pageErrors.length,
        0,
        `Page errors for ${route} ${index}: ${pageErrors.map(String).join("; ")}`,
      );
    }
  }

  return captured;
}
