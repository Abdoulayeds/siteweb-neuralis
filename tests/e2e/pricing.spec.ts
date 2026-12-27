import { test, expect } from "@playwright/test";
import { priceGroups } from "../../src/lib/pricing";

const items = priceGroups.flatMap((group) => group.items);

test("during the offer, each price shows the normal price struck out and its half", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date("2027-01-15T10:00:00Z"));
  await page.goto("/tarifs");
  await expect(page.getByTestId("offre-nouvel-an")).toContainText("31 janvier 2027");
  await expect(page.locator("main s")).toHaveCount(items.filter((item) => item.amount).length);
  const site = page.locator("#creer li").filter({ hasText: "Site professionnel" });
  await expect(site.locator("s")).toHaveText("200 000 FCFA");
  await expect(site.locator("b")).toContainText("100 000 FCFA");
  await expect(page.locator("#organiser li").filter({ hasText: "Neuralis ERP" })).toContainText("2 500 FCFA");
  await expect(page.getByText("Comment profiter de la formule Nouvel An")).toBeVisible();
  expect(errors).toEqual([]);
});

test("after the offer, only the normal prices remain, without a new release", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-02-01T00:00:01Z"));
  await page.goto("/tarifs");
  await expect(page.getByTestId("offre-nouvel-an")).toHaveCount(0);
  await expect(page.locator("main s")).toHaveCount(0);
  await expect(page.locator("#creer li").filter({ hasText: "Site professionnel" }).locator("b")).toHaveText("200 000 FCFA");
  await expect(page.locator("main")).not.toContainText("Nouvel An");
  await page.getByRole("button", { name: "Poser une question" }).click();
  await page.getByRole("dialog", { name: "Assistant NEURALIS" }).getByRole("button", { name: "Combien coûte un site web ?" }).click();
  await expect(page.getByRole("log")).toContainText("200 000 FCFA");
  await expect(page.getByRole("log")).not.toContainText("Nouvel An");
});

test("the menu leads to the prices, which stay readable on any screen", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Ouvrir le menu" });
  const mobile = await toggle.isVisible();
  if (mobile) await toggle.click();
  await page.getByRole("navigation", { name: mobile ? "Navigation mobile" : "Navigation principale" }).getByRole("link", { name: "Tarifs" }).click();
  await expect(page).toHaveURL(/\/tarifs$/);
  await expect(page.locator('header [data-active="true"]:visible, header a[aria-current="page"]:visible').first()).toHaveText("Tarifs");
  await page.getByText("Peut-on payer en plusieurs fois").click();
  await expect(page.getByText("Oui, en trois tranches")).toBeVisible();
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width)).toBe(true);
    const header = await page.locator("header").first().evaluate((bar) => [...bar.querySelectorAll<HTMLElement>("nav:first-of-type > *, a")].filter((item) => item.offsetParent && item.getBoundingClientRect().height > 60).length);
    expect(header, String(width)).toBe(0);
  }
});
