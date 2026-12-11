import { test, expect } from "@playwright/test";

const shots: Array<{ name: string; path: string; width: number; height: number }> = [
  { name: "home-desktop", path: "/", width: 1440, height: 1000 },
  { name: "home-mobile", path: "/", width: 390, height: 844 },
  { name: "work-desktop", path: "/work", width: 1440, height: 1000 },
  { name: "work-mobile", path: "/work", width: 390, height: 844 },
  { name: "case-desktop", path: "/work/apparelsync", width: 1440, height: 1200 },
  { name: "case-mobile", path: "/work/child-malnutrition-prediction", width: 390, height: 844 },
  { name: "background-desktop", path: "/background", width: 1440, height: 1200 },
  { name: "cv-desktop", path: "/cv", width: 1440, height: 1200 },
  { name: "contact-desktop", path: "/contact", width: 1440, height: 1000 },
  { name: "404-desktop", path: "/no-such-page", width: 1440, height: 1000 },
];

/**
 * Scroll the whole page once so every whileInView reveal has fired,
 * freeze the live Dhaka clock out of view, then capture. Baselines are
 * desktop-project only — each test sets its own viewport explicitly.
 */
async function prepareForScreenshot(page: import("@playwright/test").Page) {
  await page.addStyleTag({
    content: 'span[aria-label^="Local time"] { visibility: hidden !important; }',
  });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, 0);
  });
  // Let springs/entrances settle fully — captures mid-transition are the
  // classic source of flaky baselines.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1800);
}

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "visual baselines run once (desktop project)");
});

test.describe("visual snapshots", () => {
  for (const shot of shots) {
    test(shot.name, async ({ page }) => {
      await page.setViewportSize({ width: shot.width, height: shot.height });
      await page.goto(shot.path);
      await page.waitForLoadState("networkidle").catch(() => undefined);
      await prepareForScreenshot(page);
      await expect(page).toHaveScreenshot(`${shot.name}.png`, {
        animations: "disabled",
        caret: "hide",
        fullPage: true,
        threshold: 0.15,
        maxDiffPixels: 1000,
      });
    });
  }

  test("home-night-desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");
    await page.getByRole("button", { name: /switch to the night edition/i }).first().click();
    await page.waitForTimeout(400);
    await prepareForScreenshot(page);
    await expect(page).toHaveScreenshot("home-night-desktop.png", {
      animations: "disabled",
      caret: "hide",
      fullPage: true,
      threshold: 0.15,
      maxDiffPixels: 1000,
    });
  });
});
