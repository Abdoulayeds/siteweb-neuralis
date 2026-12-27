import { test, expect } from "@playwright/test";

const searches: [string, string][] = [
  ["meilleure entreprise au Mali", "/services/consulting#choisir-un-prestataire"],
  ["mobile application", "/services/applications#application-mobile"],
  ["formation IA", "/services/formation#intelligence-artificielle"],
  ["université logiciel", "/neuralis-campus"],
];

test("the finder leads to the right page whatever the word order", async ({ page }) => {
  await page.goto("/");
  const finder = page.getByRole("search");
  const input = finder.getByRole("searchbox", { name: "Que recherchez-vous ?" });
  for (const [query, href] of searches) {
    await input.fill(query);
    await expect(page.locator("form[role=search] ~ ul a").first()).toHaveAttribute("href", href);
  }
  await input.press("Enter");
  await expect(page).toHaveURL(/\/neuralis-campus$/);
});

test("the finder offers a contact path when nothing matches", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Que recherchez-vous ?" }).fill("zzzz");
  await expect(page.getByRole("link", { name: "Expliquez-nous votre besoin" })).toHaveAttribute("href", "/contact");
});

test("Campus screens can be browsed with mouse and keyboard", async ({ page }) => {
  await page.goto("/neuralis-campus");
  const tabs = page.getByRole("tablist", { name: "Écrans de NEURALIS Campus" }).getByRole("tab");
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(2)).toBeFocused();
  await expect(page.getByRole("tabpanel").getByRole("img")).toBeVisible();
});

test("secondary hero buttons stay readable on the dark background", async ({ page }) => {
  for (const route of ["/", "/neuralis-campus", "/projets/neuralis-erp"]) {
    await page.goto(route);
    const button = page.locator("main .site-button-ghost").first();
    const alpha = await button.evaluate((element) => {
      const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d")!;
      context.fillStyle = getComputedStyle(element).backgroundColor;
      context.fillRect(0, 0, 1, 1);
      return { alpha: context.getImageData(0, 0, 1, 1).data[3], text: getComputedStyle(element).color };
    });
    expect(alpha.alpha, route).toBeLessThan(80);
    expect(alpha.text, route).toBe("rgb(255, 255, 255)");
  }
});

test("unknown addresses show a helpful page", async ({ page }) => {
  const response = await page.goto("/page-inexistante");
  expect(response?.status()).toBe(404);
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("main a").first()).toBeVisible();
});
