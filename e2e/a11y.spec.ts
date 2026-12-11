import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/work", "/work/apparelsync", "/work/child-malnutrition-prediction", "/background", "/cv", "/contact"];

async function expectNoSeriousAxe(page: import("@playwright/test").Page, label: string) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical"
  );
  expect(
    serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
    `${label} serious/critical axe violations`
  ).toEqual([]);
}

test.describe("axe — day edition (colour contrast enabled)", () => {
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

test.describe("axe — night edition (all routes)", () => {
  for (const path of pages) {
    test(`night ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole("button", { name: /switch to the night edition/i }).first().click();
      await page.waitForLoadState("networkidle").catch(() => undefined);
      // Let entrance animations settle — axe samples computed colours,
      // and mid-fade text legitimately reads lower-contrast.
      await page.waitForTimeout(1200);
      await expectNoSeriousAxe(page, `night ${path}`);
    });
  }
});
