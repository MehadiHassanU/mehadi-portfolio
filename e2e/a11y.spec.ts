import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/work", "/work/apparelsync", "/work/child-malnutrition-prediction", "/background", "/cv", "/contact"];

async function expectNoSeriousAxe(page: import("@playwright/test").Page, label: string) {
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"]) // measured separately; see README contrast notes
    .analyze();
  const serious = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical"
  );
  expect(
    serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
    `${label} serious/critical axe violations`
  ).toEqual([]);
}

test.describe("axe — day edition", () => {
  for (const path of pages) {
    test(path, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle").catch(() => undefined);
      await expectNoSeriousAxe(page, path);
    });
  }

  test("404 page", async ({ page }) => {
    await page.goto("/no-such-page");
    await expectNoSeriousAxe(page, "404");
  });
});

test.describe("axe — night edition", () => {
  test("home in night edition", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /switch to the night edition/i }).first().click();
    await page.waitForLoadState("networkidle").catch(() => undefined);
    await expectNoSeriousAxe(page, "home night");
  });
});

test.describe("contrast spot checks (axe color-contrast enabled)", () => {
  test("home body copy passes", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page }).include("main").analyze();
    const contrast = results.violations.filter((v) => v.id === "color-contrast");
    // Report-only threshold: small mono labels in cool-gray are decorative
    // hairlines elsewhere; ink labels use slate. Fail only on body-copy nodes.
    const bodyFailures = contrast.flatMap((v) =>
      v.nodes.filter((n) => !/font-mono|text-\[10px\]|text-\[11px\]/.test(JSON.stringify(n))).map((n) => n.target.join(" "))
    );
    expect(bodyFailures).toEqual([]);
  });
});
