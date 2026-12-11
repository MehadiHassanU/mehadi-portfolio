import { test, expect } from "@playwright/test";

const routes = [
  { path: "/", title: /Mehadi Hassan/ },
  { path: "/work", title: /Archive/ },
  { path: "/work/apparelsync", title: /ApparelSync/ },
  { path: "/work/branch-predictor", title: /Branch Predictor/ },
  { path: "/work/child-malnutrition-prediction", title: /Child Malnutrition/ },
  { path: "/work/contact-management", title: /Contact Management/ },
  { path: "/work/diamond-price-predictor", title: /Diamond Price/ },
  { path: "/work/graph-analysis", title: /Graph Analysis/ },
  { path: "/work/hotel-management", title: /Hotel Management/ },
  { path: "/background", title: /Background/ },
  { path: "/cv", title: /CV/ },
  { path: "/contact", title: /Contact/ },
];

const widths = [320, 375, 390, 768, 1024, 1440, 1920];

test.describe("routes", () => {
  for (const route of routes) {
    test(`GET ${route.path} renders its heading`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.title);
      await expect(page.locator("h1").first()).toBeVisible();
    });
  }

  test("unknown route renders OUT OF PRINT", async ({ page }) => {
    await page.goto("/definitely-not-a-page");
    await expect(page.getByRole("heading", { name: /OUT OF PRINT/i })).toBeVisible();
  });
});

test.describe("no horizontal overflow", () => {
  for (const width of widths) {
    test(`home at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth - doc.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });

    test(`work at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/work");
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth - doc.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});

test("skip link appears on focus and targets main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to content/i });
  await expect(skip).toBeVisible();
  await expect(skip).toHaveAttribute("href", "#main-content");
});
