// From the repo root with Edge installed, after npm ci:
// npm install --no-save --package-lock=false playwright-core@1.66.0
// node --test e2e/creator-lab.test.cjs
const { before, after, test } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");

const lab = "https://lab.prism-mlb.top/";
let server, browser;

before(async () => {
  const { createServer } = await import("vite");
  server = await createServer({ server: { host: "127.0.0.1", port: 0 } });
  await server.listen();
  browser = await chromium.launch({ channel: "msedge" });
});

after(async () => {
  await browser?.close();
  await server?.close();
});

async function openLab(page) {
  const link = page.locator(`main a[href^="${lab.slice(0, -1)}"]`);
  const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]);
  assert.equal(tab.url(), lab);
  assert.equal(await tab.evaluate(() => window.opener === null), true);
  await tab.close();
}

for (const [locale, name] of [["zh", "Creator Lab · 认知实验室"], ["en", "Creator Lab"]]) {
  for (const width of [1440, 390]) {
    test(`${locale} ${width}px Creator Lab`, async (t) => {
      const context = await browser.newContext({
        baseURL: server.resolvedUrls.local[0],
        viewport: { width, height: 844 },
        isMobile: width === 390,
        hasTouch: width === 390,
      });
      t.after(() => context.close());
      context.setDefaultTimeout(8000);
      // Exercise actual new-tab navigation without depending on the deployed lab.
      await context.route(lab, (route) => route.fulfill({ contentType: "text/html", body: "Lab" }));
      const page = await context.newPage();
      await page.addInitScript((locale) => {
        localStorage.setItem("panzerknacker-locale", JSON.stringify({ state: { locale }, version: 0 }));
      }, locale);
      const title = page.getByRole("heading", { name, exact: true, level: 3 });
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await title.click();
      await page.waitForURL("**/works/creator-lab", { waitUntil: "commit" });
      await page.goto("/works", { waitUntil: "domcontentloaded" });
      await title.waitFor();
      await page.getByRole("img", { name, exact: true }).evaluate((img) => img.decode());
      await openLab(page);
      await title.click();
      await page.waitForURL("**/works/creator-lab", { waitUntil: "commit" });
      await page.getByRole("heading", { name, exact: true, level: 1 }).waitFor();
      await openLab(page);
    });
  }
}
