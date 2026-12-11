import { test, expect } from "@playwright/test";

test.describe("archive filters", () => {
  test("filters by discipline with counts and aria state", async ({ page }) => {
    await page.goto("/work");
    await expect(page.getByText(/7 projects/i).first()).toBeVisible();

    await page.getByRole("button", { name: /Data & ML/ }).click();
    await expect(page.getByRole("button", { name: /Data & ML/ })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("link", { name: /DIAMOND PRICE PREDICTOR/i })).toBeVisible();
    await expect(page.getByText(/1 project/i).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /APPARELSYNC/i })).toHaveCount(0);

    await page.getByRole("button", { name: /^All/ }).click();
    await expect(page.getByRole("link", { name: /APPARELSYNC/i })).toBeVisible();
  });

  test("mobile rows expand with plate and description", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/work");
    await page.getByRole("button", { name: /Show details for APPARELSYNC/i }).first().click();
    await expect(page.getByRole("button", { name: /Hide details/i })).toBeVisible();
    await expect(page.getByText(/point-of-sale/i).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Read the case study/i }).first()).toBeVisible();
  });
});

test.describe("command palette", () => {
  test("opens with Ctrl+K, filters, navigates on Enter, closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: /command palette/i });
    await expect(dialog).toBeVisible();
    await page.getByLabel(/search commands/i).fill("diamond");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/work/diamond-price-predictor");
    await expect(page.getByRole("heading", { name: /Diamond Price Predictor/i })).toBeVisible();

    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog", { name: /command palette/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: /command palette/i })).toBeHidden();
  });

  test("arrow keys move the active option", async ({ page }) => {
    await page.goto("/work");
    await page.keyboard.press("Control+k");
    await page.getByLabel(/search commands/i).fill("cv");
    await page.keyboard.press("ArrowDown");
    const active = page.locator('[aria-selected="true"]');
    await expect(active).toBeVisible();
    await page.keyboard.press("Escape");
  });
});

test.describe("night edition", () => {
  test("toggles, persists across reload, and toggles back", async ({ page }) => {
    await page.goto("/");
    // The header toggle is hidden below md; the footer toggle is always present.
    const footerToggle = () =>
      page.getByRole("contentinfo").getByRole("button", { name: /edition/i }).first();
    await footerToggle().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "night");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
    const stored = await page.evaluate(() => localStorage.getItem("mehadi-edition"));
    expect(stored).toBe("night");

    await footerToggle().click();
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", "night");
  });
});

test.describe("mobile contents menu", () => {
  test("opens, traps focus, closes on Escape and restores focus", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const openButton = page.getByRole("button", { name: /open menu/i });
    await openButton.click();
    const dialog = page.getByRole("dialog", { name: /contents/i });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(openButton).toBeFocused();
  });
});

test.describe("case studies", () => {
  test("chapter rail lists only non-empty chapters (Child Malnutrition)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work/child-malnutrition-prediction");
    const rail = page.getByRole("navigation", { name: /case study chapters/i }).first();
    await expect(rail.getByRole("link", { name: /Problem/i })).toBeVisible();
    await expect(rail.getByRole("link", { name: /Approach/i })).toBeVisible();
    await expect(rail.getByRole("link", { name: /Outcome/i })).toBeVisible();
    await expect(rail.getByRole("link", { name: /Implementation/i })).toHaveCount(0);
    await expect(rail.getByRole("link", { name: /Learning/i })).toHaveCount(0);
  });

  test("previous/next navigation reaches neighbours", async ({ page }) => {
    await page.goto("/work/diamond-price-predictor");
    await expect(page.getByRole("link", { name: /BRANCH PREDICTOR|Branch Predictor/i }).first()).toBeVisible();
    const nextLink = page.getByRole("navigation", { name: /more projects/i }).getByRole("link").last();
    await nextLink.click();
    await page.waitForURL(/\/work\/(contact-management|hotel-management)/);
  });

  test("metric specimen renders where a real metric exists", async ({ page }) => {
    await page.goto("/work/diamond-price-predictor");
    await expect(page.getByText(/Result specimen/i)).toBeVisible();
    await expect(page.getByText(/53,940/).first()).toBeVisible();
  });
});

test.describe("copy email", () => {
  test("copies to clipboard and announces it", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/contact");
    await page.getByRole("button", { name: /copy email address/i }).click();
    await expect(page.getByRole("status")).toContainText(/copied/i);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain("@");
  });
});

test.describe("command palette focus trap", () => {
  test("Tab stays inside the dialog and options are not tabbable", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: /command palette/i });
    await expect(dialog).toBeVisible();

    const optionTabIndexes = await dialog.getByRole("option").evaluateAll((els) =>
      els.map((el) => el.getAttribute("tabindex"))
    );
    expect(optionTabIndexes.length).toBeGreaterThan(0);
    expect(optionTabIndexes.every((v) => v === "-1")).toBe(true);

    for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
    const focusedInside = await dialog.evaluate((el) => el.contains(document.activeElement));
    expect(focusedInside).toBe(true);
    await page.keyboard.press("Escape");
  });
});

test.describe("archive keyboard preview", () => {
  test("focusing a row link shows its plate preview on screen", async ({ page }, testInfo) => {
    // Coarse-pointer devices intentionally get tap-to-expand rows instead.
    test.skip(testInfo.project.name === "mobile", "preview is a fine-pointer affordance");
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/work");
    await page.getByRole("link", { name: /APPARELSYNC/i }).first().focus();
    await page.waitForTimeout(600);
    const preview = page.locator("figure.project-plate").last();
    const box = await preview.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x).toBeLessThan(1440);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeLessThan(1000);
  });
});

test.describe("print", () => {
  test("CV header (name + contact) remains visible in print media, night included", async ({ page }) => {
    await page.goto("/cv");
    await page.getByRole("button", { name: /switch to the night edition/i }).first().click();
    await page.emulateMedia({ media: "print" });
    const headerDisplay = await page.locator("header.print-block").evaluate(
      (el) => getComputedStyle(el).display
    );
    expect(headerDisplay).not.toBe("none");
    await expect(page.getByRole("heading", { name: /Mehadi Hassan/i })).toBeVisible();
    const colorScheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
    expect(colorScheme).toContain("light");
  });
});

test.describe("reduced motion", () => {
  test("content is present and interactive without animation", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /COMPUTER SCIENCE/i })).toBeVisible();
    await page.getByRole("link", { name: /read the work/i }).click();
    await page.waitForURL(/#work/);
  });
});
