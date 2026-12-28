import { test, expect } from "@playwright/test";
import { sectors } from "../../src/lib/sectors";

test("the sectors page shows every situation without opening a window", async ({ page }) => {
  await page.goto("/solutions");
  await expect(page.locator("main button")).toHaveCount(0);
  await expect(page.locator(".sector-rows a")).toHaveCount(sectors.length * 3);
  await expect(page.locator(".sector-demo")).toHaveCount(sectors.filter((sector) => sector.demo).length);
  await page.getByRole("link", { name: /Vos clients demandent les prix/ }).click();
  await expect(page).toHaveURL(/\/services\/sites-web#e-commerce$/);
  await expect(page.locator("#e-commerce")).toBeInViewport();
});

test("the summary leads to a sector and marks it as current", async ({ page }) => {
  await page.goto("/solutions");
  const link = page.getByRole("navigation", { name: "Sommaire de la page" }).getByRole("link", { name: "ONG" });
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(36);
  await link.click();
  await expect(page.locator("#ong h2")).toBeInViewport();
  await expect(link).toHaveAttribute("aria-current", "true");
});
