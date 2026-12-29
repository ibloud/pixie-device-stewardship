import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { preview } from "vite";

const routes = [
  { path: "/", selector: ".page", padding: [20, 20, 28, 40] },
  { path: "/field-notes/", selector: "main.field-notes-page", padding: [20, 20, 40, 40] },
  { path: "/field-notes/we-already-have-the-infrastructure/", selector: ".field-note-content", padding: [20, 20, 40, 40] },
  { path: "/field-notes/an-artist-should-be-a-node-not-a-tenant/", selector: ".field-note-content", padding: [20, 20, 40, 40] },
];

test("published Atmosphere layout uses the shared stylesheet and reflows", async (t) => {
  const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
  t.after(() => server.httpServer.close());
  const { port } = server.httpServer.address();
  const origin = `http://127.0.0.1:${port}`;
  const executablePath = process.env.ATMOSPHERE_CHROMIUM_PATH || undefined;
  const browser = await chromium.launch({ executablePath });
  t.after(() => browser.close());

  for (const scale of [1, 2]) {
    for (const [index, width] of [320, 390, 820, 1440].entries()) {
      for (const { path, selector, padding } of routes) {
        await t.test(`${width}px ${scale * 100}% ${path}`, async () => {
          const page = await browser.newPage({ viewport: { width, height: 1000 } });
          try {
            await page.route("**/*", (route) => (
              new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
            ));
            const cssResponse = page.waitForResponse(r => new URL(r.url()).pathname === "/assets/atmosphere.css");
            const [response, css] = await Promise.all([page.goto(origin + path), cssResponse]);
            assert.equal(response?.status(), 200);
            assert.equal(css.status(), 200);
            await page.locator(selector).waitFor({ state: "visible" });
            if (scale === 2) {
              // Enlarge relative text without altering the viewport; 320px also exercises reflow.
              await page.evaluate(() => { document.documentElement.style.fontSize = "225%"; });
            }
            if (path.endsWith("an-artist-should-be-a-node-not-a-tenant/")) {
              assert.ok(await page.locator("#from-page-to-play").isVisible(), "author pilot heading is present");
              assert.equal(await page.locator('a[href="https://bsky.app/profile/did:plc:pgjkomf37an4czloay5zeth6"]').count(), 1);
              assert.equal(await page.locator('a[href="https://bsky.app/profile/did:plc:btxrwcaeyodrap5mnjw2fvmz"]').count(), 1);
            }
            if (path === "/field-notes/") {
              assert.equal(await page.locator('a[href="/field-notes/an-artist-should-be-a-node-not-a-tenant/#from-page-to-play"]').count(), 1);
            }
            const layout = await page.evaluate(({ selector, article, editorialIndex }) => {
              const container = document.querySelector(selector);
              const styles = getComputedStyle(container);
              const p = container.querySelector(":scope > p:not([class])");
              const list = container.querySelector(":scope > ul");
              const item = list?.querySelector(":scope > li");
              const reading = editorialIndex ? container.querySelector(".field-note-card p:not(.eyebrow)") : p;
              const contentWidth = el => {
                if (!el) return null;
                const s = getComputedStyle(el);
                return el.clientWidth - parseFloat(s.paddingInlineStart) - parseFloat(s.paddingInlineEnd);
              };
              return {
                heading: Boolean(document.querySelector("h1")?.textContent.trim()),
                type: article || editorialIndex ? {title:parseFloat(getComputedStyle(container.querySelector("h1")).fontSize), body:parseFloat(getComputedStyle(reading).fontSize), leading:parseFloat(getComputedStyle(reading).lineHeight)/parseFloat(getComputedStyle(reading).fontSize)} : null,
                client: document.documentElement.clientWidth,
                scroll: document.documentElement.scrollWidth,
                stylesheets: [...document.styleSheets].map(s => s.href && new URL(s.href).pathname),
                inlineStyles: document.querySelectorAll("style").length,
                gutters: [parseFloat(styles.paddingInlineStart), parseFloat(styles.paddingInlineEnd)],
                articleWidth: article ? container.getBoundingClientRect().width : null,
                articleText: article ? [
                  [p?.getBoundingClientRect().width, contentWidth(container)],
                  [item?.getBoundingClientRect().width, contentWidth(list)],
                ] : [],
              };
            }, { selector, article: selector === ".field-note-content", editorialIndex: path === "/field-notes/" });
            assert.ok(layout.heading, "expected the route’s heading");
            if(layout.type){assert.ok(layout.type.title>=31.99*scale && layout.type.title<=48.01*scale);assert.ok(Math.abs(layout.type.body-20*scale)<.01 && layout.type.leading>=1.65);}
            assert.ok(layout.scroll <= layout.client + 1, `horizontal overflow: ${layout.scroll}px in ${layout.client}px`);
            assert.deepEqual(layout.stylesheets, ["/assets/atmosphere.css"]);
            assert.equal(layout.inlineStyles, 0, "no page-specific style blocks");
            assert.deepEqual(layout.gutters, [padding[index], padding[index]]);
            if (layout.articleWidth !== null) assert.ok(layout.articleWidth <= 900, "article column stays bounded");
            for (const [actual, available] of layout.articleText) {
              assert.ok(Number.isFinite(actual) && Number.isFinite(available) && Math.abs(actual - available) <= 1,
                `text width ${actual}px should fill its ${available}px column`);
            }
          } finally {
            await page.close();
          }
        });
      }
    }
  }
});
